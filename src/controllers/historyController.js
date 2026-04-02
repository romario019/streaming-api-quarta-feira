const History = require("../models/History");
const Video = require("../models/Video");
const mongoose = require("mongoose");

// Registra visualização, usa $inc e recalcula nota com $group
exports.registerView = async (req, res) => {
  try {
    const { userId, videoId, progress, rating } = req.body;

    // 1. Salva o histórico
    const history = new History({ userId, videoId, progress, rating });
    await history.save();

    // 2. Incrementa views usando $inc (Requisito)
    await Video.findByIdAndUpdate(videoId, { $inc: { views: 1 } });

    // 3. Se avaliou, recalcula a média com $group (Requisito)
    if (rating) {
      const stats = await History.aggregate([
        {
          $match: {
            videoId: new mongoose.Types.ObjectId(videoId),
            rating: { $exists: true },
          },
        },
        { $group: { _id: "$videoId", avgRating: { $avg: "$rating" } } },
      ]);

      if (stats.length > 0) {
        await Video.findByIdAndUpdate(videoId, {
          averageRating: stats[0].avgRating,
        });
      }
    }

    res
      .status(201)
      .json({ message: "Visualização registrada com sucesso!", history });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Busca histórico com $lookup e $sort (Requisito) e paginação
exports.getUserHistory = async (req, res) => {
  try {
    const { userId } = req.params;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const history = await History.aggregate([
      { $match: { userId: new mongoose.Types.ObjectId(userId) } },
      { $sort: { watchedAt: -1 } },
      { $skip: skip },
      { $limit: limit },
      {
        $lookup: {
          from: "videos",
          localField: "videoId",
          foreignField: "_id",
          as: "videoDetails",
        },
      },
      { $unwind: "$videoDetails" },
    ]);

    res.json({ page, limit, data: history });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Desafio Extra: Recomendação baseada na categoria mais assistida
exports.getRecommendations = async (req, res) => {
  try {
    const { userId } = req.params;

    const topCategoryAgg = await History.aggregate([
      { $match: { userId: new mongoose.Types.ObjectId(userId) } },
      {
        $lookup: {
          from: "videos",
          localField: "videoId",
          foreignField: "_id",
          as: "videoDetails",
        },
      },
      { $unwind: "$videoDetails" },
      { $group: { _id: "$videoDetails.category", count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 1 },
    ]);

    if (topCategoryAgg.length === 0) {
      return res.json({
        message: "Sem histórico suficiente para recomendações.",
      });
    }

    const favoriteCategory = topCategoryAgg[0]._id;

    const recommendations = await Video.find({ category: favoriteCategory })
      .sort({ averageRating: -1, views: -1 })
      .limit(5);

    res.json({ favoriteCategory, recommendations });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
