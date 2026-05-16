const ProgressLog = require("../models/ProgressLog");
const User = require("../models/User");
const QuizSession = require("../models/QuizSession");

// Helper to get start of current day
const getStartOfDay = () => {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
};

// ─── GET /api/progress/overview ───────────────────────────────────────────────
const getOverview = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("studyStats name createdAt");
    
    // Calculate study streak (basic implementation: if lastStudyDate is within 48h, streak continues)
    let currentStreak = user.studyStats.streak || 0;
    if (user.studyStats.lastStudyDate) {
      const msSinceLastStudy = Date.now() - new Date(user.studyStats.lastStudyDate).getTime();
      const hoursSinceLastStudy = msSinceLastStudy / (1000 * 60 * 60);
      if (hoursSinceLastStudy > 48) {
        currentStreak = 0; // Reset streak if missed a day
        // Update user in background
        User.findByIdAndUpdate(user._id, { $set: { "studyStats.streak": 0 } }).exec();
      }
    }

    res.status(200).json({
      success: true,
      stats: {
        ...user.studyStats,
        streak: currentStreak,
        memberSince: user.createdAt
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to fetch overview." });
  }
};

// ─── GET /api/progress/chart-data ─────────────────────────────────────────────
// Returns data formatted specifically for Recharts on the frontend
const getChartData = async (req, res) => {
  try {
    // Get last 7 days of progress logs
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    sevenDaysAgo.setHours(0, 0, 0, 0);

    const logs = await ProgressLog.find({
      userId: req.user._id,
      date: { $gte: sevenDaysAgo }
    }).sort({ date: 1 });

    // Format for Recharts: Fill in missing days with 0s
    const chartData = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      d.setHours(0, 0, 0, 0);
      
      const logForDay = logs.find(l => new Date(l.date).getTime() === d.getTime());
      
      chartData.push({
        day: d.toLocaleDateString("en-US", { weekday: "short" }),
        minutes: logForDay ? logForDay.minutesStudied : 0,
        score: logForDay ? logForDay.avgScore : 0
      });
    }

    res.status(200).json({ success: true, chartData });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to fetch chart data." });
  }
};

// ─── GET /api/progress/recent ─────────────────────────────────────────────────
const getRecentActivity = async (req, res) => {
  try {
    const recentQuizzes = await QuizSession.find({ userId: req.user._id, isCompleted: true })
      .sort({ completedAt: -1 })
      .limit(5)
      .populate("materialId", "originalName");

    const activity = recentQuizzes.map(q => ({
      id: q._id,
      type: "quiz",
      title: q.materialId ? `Completed quiz on ${q.materialId.originalName}` : "Completed a custom quiz",
      score: q.score,
      date: q.completedAt
    }));

    res.status(200).json({ success: true, activity });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to fetch recent activity." });
  }
};

module.exports = { getOverview, getChartData, getRecentActivity };
