const express = require("express");
const { summarizeMaterial } = require("../controllers/summarizeController");
const { generateQuestions } = require("../controllers/questionController");
const { generateLearningPath } = require("../controllers/learningPathController");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// Apply auth middleware to all AI routes
router.use(authMiddleware);

// Routes
router.post("/summarize", summarizeMaterial);
router.post("/generate-questions", generateQuestions);
router.post("/learning-path", generateLearningPath);

module.exports = router;
