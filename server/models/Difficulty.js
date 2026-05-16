const mongoose = require("mongoose");

const difficultySchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    topicScores: {
      type: Map,
      of: {
        totalAttempts: { type: Number, default: 0 },
        correctAttempts: { type: Number, default: 0 },
        accuracy: { type: Number, default: 0 } // Percentage
      },
      default: {}
    },
    lastUpdated: { type: Date, default: Date.now }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Difficulty", difficultySchema);
