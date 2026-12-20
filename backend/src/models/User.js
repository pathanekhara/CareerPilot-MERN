const mongoose = require("mongoose");
const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, minlength: 2, maxlength: 60 },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true, select: false },
  skills: [{ type: String, trim: true }],
  education: { type: String, default: "" },
  targetRole: { type: String, default: "" }
}, { timestamps: true });
module.exports = mongoose.model("User", userSchema);
