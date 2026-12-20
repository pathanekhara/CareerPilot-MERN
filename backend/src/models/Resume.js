const mongoose = require("mongoose");
const resumeSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  originalName: { type: String, required: true },
  storedName: { type: String, required: true },
  extractedText: { type: String, default: "" },
  extractedSkills: [{ type: String }],
  fileSize: Number
}, { timestamps: true });
module.exports = mongoose.model("Resume", resumeSchema);
