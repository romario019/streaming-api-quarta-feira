require("dotenv").config();
const express = require("express");
const connectDB = require("./config/db");

const videoRoutes = require("./routes/videoRoutes");
const historyRoutes = require("./routes/historyRoutes");

const app = express();

// Middleware para entender JSON no corpo das requisições
app.use(express.json());

// Conecta ao banco de dados
connectDB();

// Configuração das Rotas
app.use("/api/videos", videoRoutes);
app.use("/api/history", historyRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando na porta ${PORT}`);
});
