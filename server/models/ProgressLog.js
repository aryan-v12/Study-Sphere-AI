const mongoose = require("mongoose");

const progressLogSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    date: { type: Date, required: true }, // Normalized to start of day
    minutesStudied: { type: Number, default: 0 },
    quizzesTaken: { type: Number, default: 0 },
    avgScore: { type: Number, default: 0 },
  },
  { timestamps: true }
);

// Compound index for quick daily lookups per user
progressLogSchema.index({ userId: 1, date: 1 }, { unique: true });

module.exports = mongoose.model("ProgressLog", progressLogSchema);
