const mongoose = require("mongoose");

const HistorySchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  videoId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Video",
    required: true,
  },
  watchedAt: { type: Date, default: Date.now },
  progress: { type: Number, required: true }, // em %
  rating: { type: Number, min: 1, max: 5 }, // Opcional
});

// Desafio Extra: TTL Index para apagar históricos com mais de 1 ano (31536000 segundos)
HistorySchema.index({ watchedAt: 1 }, { expireAfterSeconds: 31536000 });

module.exports = mongoose.model("History", HistorySchema);
