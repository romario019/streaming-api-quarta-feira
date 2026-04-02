const express = require("express");
const router = express.Router();
const videoController = require("../controllers/videoController");

router.get("/top10", videoController.getTopVideos);
router.get("/category/:category", videoController.getVideosByCategory);

module.exports = router;
