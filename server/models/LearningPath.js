const mongoose = require("mongoose");

const learningPathSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    materialId: { type: mongoose.Schema.Types.ObjectId, ref: "Material", required: true },
    goal: { type: String, required: true },
    currentStep: { type: Number, default: 0 },
    completed: { type: Boolean, default: false },
    steps: [
      {
        title: { type: String, required: true },
        description: { type: String, required: true },
        estimatedMinutes: { type: Number, required: true },
        isCompleted: { type: Boolean, default: false },
      }
    ]
  },
  { timestamps: true }
);

module.exports = mongoose.model("LearningPath", learningPathSchema);
