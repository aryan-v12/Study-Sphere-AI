const express = require("express");
const { getOverview, getChartData, getRecentActivity } = require("../controllers/progressController");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.use(authMiddleware);

router.get("/overview", getOverview);
router.get("/chart-data", getChartData);
router.get("/recent", getRecentActivity);

module.exports = router;
