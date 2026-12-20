const router = require("express").Router();
const auth = require("../middleware/auth");
const User = require("../models/User");
const Resume = require("../models/Resume");
const CareerRole = require("../models/CareerRole");
router.get("/", auth, async (req, res, next) => {
  try {
    const [user, resumeCount, roleCount, latestResume] = await Promise.all([
      User.findById(req.userId), Resume.countDocuments({ user: req.userId }),
      CareerRole.countDocuments(), Resume.findOne({ user: req.userId }).sort({ createdAt: -1 })
    ]);
    res.json({ success: true, overview: { user: user.name, skillsCount: user.skills.length, resumeCount, availableRoles: roleCount, latestResume: latestResume?.originalName || null } });
  } catch (err) { next(err); }
});
module.exports = router;
