const mongoose = require("mongoose");

const summarySchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    materialId: { type: mongoose.Schema.Types.ObjectId, ref: "Material", required: true },
    content: { type: String, required: true },
    detailLevel: { type: String, enum: ["brief", "detailed", "bullet-points"], default: "detailed" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Summary", summarySchema);
