const express = require("express");
const router = express.Router();
const summaryController = require("../controllers/summaryController");

router.post("/generate", summaryController.generateSummary);

router.get("/history/:userId", summaryController.getUserHistory);

module.exports = router;
