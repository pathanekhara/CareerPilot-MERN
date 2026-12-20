const router = require("express").Router();
const auth = require("../middleware/auth");
const CareerRole = require("../models/CareerRole");
const User = require("../models/User");
router.get("/", auth, async (req, res, next) => {
  try { res.json({ success: true, careers: await CareerRole.find().sort({ title: 1 }) }); } catch (e) { next(e); }
});
router.post("/recommend", auth, async (req, res, next) => {
  try {
    const user = await User.findById(req.userId);
    const supplied = Array.isArray(req.body.skills) ? req.body.skills : user.skills;
    const skills = supplied.map(s => String(s).toLowerCase());
    const roles = await CareerRole.find();
    const recommendations = roles.map(role => {
      const matched = role.skills.filter(s => skills.includes(s.toLowerCase()));
      return { ...role.toObject(), matchedSkills: matched, matchPercent: Math.round(matched.length / Math.max(role.skills.length, 1) * 100) };
    }).sort((a,b) => b.matchPercent - a.matchPercent).slice(0, 5);
    res.json({ success: true, recommendations });
  } catch (e) { next(e); }
});
module.exports = router;
