const Video = require("../models/Video");

// Lista os 10 mais assistidos usando o índice
exports.getTopVideos = async (req, res) => {
  try {
    const topVideos = await Video.find().sort({ views: -1 }).limit(10);
    res.json(topVideos);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Lista por categoria com paginação (Desafio Extra)
exports.getVideosByCategory = async (req, res) => {
  try {
    const { category } = req.params;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const videos = await Video.find({ category }).skip(skip).limit(limit);

    res.json({ page, limit, data: videos });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
