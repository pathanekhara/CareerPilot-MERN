const router = require("express").Router();
const auth = require("../middleware/auth");
const User = require("../models/User");
const jobs = [
  { id: "demo-1", title: "Junior React Developer", company: "Demo Technology", location: "Remote", type: "Sample listing", skills: ["react","javascript","css"] },
  { id: "demo-2", title: "Backend Developer Intern", company: "Demo Labs", location: "Pune", type: "Sample listing", skills: ["node.js","express","mongodb"] },
  { id: "demo-3", title: "Data Analyst Trainee", company: "Demo Analytics", location: "Hybrid", type: "Sample listing", skills: ["sql","excel","power bi"] }
];
router.get("/matches", auth, async (req, res, next) => {
  try {
    const user = await User.findById(req.userId);
    const matches = jobs.map(job => ({ ...job, matchedSkills: job.skills.filter(s => user.skills.map(x => x.toLowerCase()).includes(s)), matchPercent: Math.round(job.skills.filter(s => user.skills.map(x => x.toLowerCase()).includes(s)).length / job.skills.length * 100) })).sort((a,b) => b.matchPercent-a.matchPercent);
    res.json({ success: true, notice: "Demonstration listings only — not live vacancies.", matches });
  } catch (e) { next(e); }
});
module.exports = router;
