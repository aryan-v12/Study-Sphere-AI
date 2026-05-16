const mongoose = require("mongoose");

const quizSessionSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    questionSetId: { type: mongoose.Schema.Types.ObjectId, ref: "QuestionSet", required: true },
    materialId: { type: mongoose.Schema.Types.ObjectId, ref: "Material" },
    questions: [
      {
        questionText: String,
        options: [String],
        correctAnswer: String,
        explanation: String,
        userAnswer: { type: String, default: null },
        isCorrect: { type: Boolean, default: null },
      }
    ],
    score: { type: Number, default: 0 },
    isCompleted: { type: Boolean, default: false },
    startedAt: { type: Date, default: Date.now },
    completedAt: { type: Date }
  },
  { timestamps: true }
);

module.exports = mongoose.model("QuizSession", quizSessionSchema);
