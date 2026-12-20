const mongoose = require("mongoose");
const careerRoleSchema = new mongoose.Schema({
  title: { type: String, required: true, unique: true },
  description: String,
  skills: [{ type: String }],
  category: String,
  learningResources: [{ title: String, url: String }]
}, { timestamps: true });
module.exports = mongoose.model("CareerRole", careerRoleSchema);
