const router = require("express").Router();
const auth = require("../middleware/auth");
const CareerRole = require("../models/CareerRole");
const User = require("../models/User");
router.post("/gap", auth, async (req, res, next) => {
  try {
    const user = await User.findById(req.userId);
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
