const mongoose = require("mongoose");

const questionSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    materialId: { type: mongoose.Schema.Types.ObjectId, ref: "Material", required: true },
    type: { type: String, enum: ["mcq", "short-answer", "true-false"], required: true },
    difficulty: { type: String, enum: ["easy", "medium", "hard"], default: "medium" },
    questions: [
      {
        questionText: { type: String, required: true },
        options: [{ type: String }], // Only populated for MCQs
        correctAnswer: { type: String, required: true },
        explanation: { type: String }, // AI generated explanation
      }
    ]
  },
  { timestamps: true }
);

module.exports = mongoose.model("QuestionSet", questionSchema);
