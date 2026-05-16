const express = require("express");
const { startQuiz, getQuizSession, answerQuestion, submitQuiz, getQuizHistory } = require("../controllers/quizController");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.use(authMiddleware);

router.post("/start", startQuiz);
router.get("/history", getQuizHistory);
router.get("/:id", getQuizSession);
router.post("/:id/answer", answerQuestion);
router.post("/:id/submit", submitQuiz);

module.exports = router;
