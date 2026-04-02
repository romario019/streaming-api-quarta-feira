const mongoose = require("mongoose");

const VideoSchema = new mongoose.Schema({
  title: { type: String, required: true },
  category: { type: String, required: true },
  duration: { type: Number, required: true }, // em minutos
  views: { type: Number, default: 0 },
  averageRating: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now },
});

// Requisito: 2 Índices manuais definidos
VideoSchema.index({ category: 1 }); // Otimiza busca por categoria
VideoSchema.index({ views: -1 }); // Otimiza a listagem dos mais assistidos

module.exports = mongoose.model("Video", VideoSchema);
