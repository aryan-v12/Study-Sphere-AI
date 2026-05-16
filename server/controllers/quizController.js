const QuestionSet = require("../models/QuestionSet");
const QuizSession = require("../models/QuizSession");
const User = require("../models/User");
const ProgressLog = require("../models/ProgressLog");

// ─── POST /api/quiz/start ─────────────────────────────────────────────────────
const startQuiz = async (req, res) => {
  try {
    const { questionSetId } = req.body;

    const questionSet = await QuestionSet.findOne({ _id: questionSetId, userId: req.user._id });
    if (!questionSet) {
      return res.status(404).json({ success: false, message: "Question set not found." });
    }

    // Create a new session, copying the questions so we can track user answers
    const sessionQuestions = questionSet.questions.map(q => ({
      questionText: q.questionText,
      options: q.options,
      correctAnswer: q.correctAnswer,
      explanation: q.explanation,
    }));

    const session = await QuizSession.create({
      userId: req.user._id,
      questionSetId: questionSet._id,
      materialId: questionSet.materialId,
      questions: sessionQuestions,
    });

    res.status(201).json({ success: true, sessionId: session._id });
  } catch (error) {
    console.error("Start Quiz Error:", error);
    res.status(500).json({ success: false, message: "Failed to start quiz." });
  }
};

// ─── GET /api/quiz/:id ────────────────────────────────────────────────────────
const getQuizSession = async (req, res) => {
  try {
    // We send back questions without correctAnswers if not completed, but for simplicity
    // we'll send the full object and let frontend hide it.
    const session = await QuizSession.findOne({ _id: req.params.id, userId: req.user._id });
    if (!session) return res.status(404).json({ success: false, message: "Session not found." });

    res.status(200).json({ success: true, session });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to fetch quiz." });
  }
};

// ─── POST /api/quiz/:id/answer ────────────────────────────────────────────────
const answerQuestion = async (req, res) => {
  try {
    const { questionIndex, answer } = req.body;
    const session = await QuizSession.findOne({ _id: req.params.id, userId: req.user._id });

    if (!session || session.isCompleted) {
      return res.status(400).json({ success: false, message: "Invalid or completed session." });
    }

    const question = session.questions[questionIndex];
    if (!question) return res.status(400).json({ success: false, message: "Invalid question index." });

    // Exact match evaluation
    const isCorrect = answer.trim().toLowerCase() === question.correctAnswer.trim().toLowerCase();

    question.userAnswer = answer;
    question.isCorrect = isCorrect;
    
    await session.save();

    res.status(200).json({ success: true, isCorrect, explanation: question.explanation });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to record answer." });
  }
};

// ─── POST /api/quiz/:id/submit ────────────────────────────────────────────────
const submitQuiz = async (req, res) => {
  try {
    const session = await QuizSession.findOne({ _id: req.params.id, userId: req.user._id });
    if (!session || session.isCompleted) {
      return res.status(400).json({ success: false, message: "Invalid or already completed session." });
    }

    let correctCount = 0;
    session.questions.forEach(q => {
      if (q.isCorrect) correctCount++;
    });

    const finalScore = Math.round((correctCount / session.questions.length) * 100);

    session.score = finalScore;
    session.isCompleted = true;
    session.completedAt = Date.now();
    await session.save();

    const user = await User.findById(req.user._id);
    const prevQuizzes = user.studyStats.totalQuizzesTaken || 0;
    const prevAvg = user.studyStats.avgScore || 0;

    // True mathematical rolling average
    const newAvgScore = Math.round(((prevAvg * prevQuizzes) + finalScore) / (prevQuizzes + 1));
    
    // Calculate REAL study time based on when they started the quiz
    const msElapsed = session.completedAt.getTime() - session.startedAt.getTime();
    let addedStudyTime = Math.round(msElapsed / (1000 * 60)); // Convert to minutes
    
    // Minimum 1 minute of credit if they rush through it really fast
    if (addedStudyTime < 1) addedStudyTime = 1;

    // Check streak logic
    let newStreak = user.studyStats.streak || 0;
    const lastDate = user.studyStats.lastStudyDate;
    if (lastDate) {
      const msSinceLastStudy = Date.now() - new Date(lastDate).getTime();
      const hoursSinceLastStudy = msSinceLastStudy / (1000 * 60 * 60);
      if (hoursSinceLastStudy > 48) newStreak = 1; // reset
      else if (hoursSinceLastStudy > 24) newStreak += 1; // increment next day
    } else {
      newStreak = 1; // first time
    }

    // Update User Stats
    await User.findByIdAndUpdate(req.user._id, {
      $inc: { 
        "studyStats.totalQuizzesTaken": 1,
        "studyStats.totalStudyTime": addedStudyTime 
      },
      $set: { 
        "studyStats.avgScore": newAvgScore, 
        "studyStats.lastStudyDate": Date.now(),
        "studyStats.streak": newStreak
      } 
    });

    // Update Daily Progress Log (for the Chart)
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const log = await ProgressLog.findOne({ userId: req.user._id, date: today });
    if (log) {
      // Re-calculate daily rolling average
      const newDailyAvg = Math.round(((log.avgScore * log.quizzesTaken) + finalScore) / (log.quizzesTaken + 1));
      await ProgressLog.updateOne(
        { _id: log._id },
        { 
          $inc: { minutesStudied: addedStudyTime, quizzesTaken: 1 },
          $set: { avgScore: newDailyAvg }
        }
      );
    } else {
      await ProgressLog.create({
        userId: req.user._id,
        date: today,
        minutesStudied: addedStudyTime,
        quizzesTaken: 1,
        avgScore: finalScore
      });
    }

    res.status(200).json({ success: true, score: finalScore, session });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to submit quiz." });
  }
};

// ─── GET /api/quiz/history ──────────────────────────────────────────────────────
const getQuizHistory = async (req, res) => {
  try {
    const history = await QuizSession.find({ userId: req.user._id, isCompleted: true })
      .sort({ completedAt: -1 })
      .populate("materialId", "originalName");
    
    res.status(200).json({ success: true, history });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to fetch history." });
  }
};

module.exports = { startQuiz, getQuizSession, answerQuestion, submitQuiz, getQuizHistory };
