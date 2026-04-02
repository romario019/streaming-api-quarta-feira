const express = require("express");
const router = express.Router();
const historyController = require("../controllers/historyController");

router.post("/view", historyController.registerView);
router.get("/user/:userId", historyController.getUserHistory);
router.get("/recommendations/:userId", historyController.getRecommendations);

module.exports = router;
