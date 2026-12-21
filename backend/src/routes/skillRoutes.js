const router = require("express").Router();
const auth = require("../middleware/auth");
const mongoose = require("mongoose");
const CareerRole = require("../models/CareerRole");
const User = require("../models/User");
router.post("/gap", auth, async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.body.roleId)) {
      return res.status(400).json({ success: false, message: "Invalid role ID" });
    }
    const user = await User.findById(req.userId);
    if (!user) return res.status(404).json({ success: false, message: "User not found" });
    const role = await CareerRole.findById(req.body.roleId);
    if (!role) return res.status(404).json({ success: false, message: "Career role not found" });
    const current = (req.body.skills || user.skills).map(s => String(s).toLowerCase());
    const required = role.skills.map(s => s.toLowerCase());
    const matched = role.skills.filter(s => current.includes(s.toLowerCase()));
    const missing = role.skills.filter(s => !current.includes(s.toLowerCase()));
    res.json({ success: true, analysis: { role: role.title, matched, missing, readiness: Math.round(matched.length / Math.max(required.length, 1) * 100) } });
  } catch (e) { next(e); }
});
module.exports = router;
