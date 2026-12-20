const router = require("express").Router();
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const pdf = require("pdf-parse");
const auth = require("../middleware/auth");
const Resume = require("../models/Resume");
const User = require("../models/User");
const { extractSkills } = require("../utils/skills");
const uploadDir = path.join(process.cwd(), "uploads");
fs.mkdirSync(uploadDir, { recursive: true });
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => cb(null, `${Date.now()}-${Math.round(Math.random()*1e9)}.pdf`)
});
const upload = multer({ storage, limits: { fileSize: 5 * 1024 * 1024 }, fileFilter: (req, file, cb) => {
  if (file.mimetype !== "application/pdf") return cb(new Error("Only PDF resumes are allowed"));
  cb(null, true);
}});
router.post("/", auth, upload.single("resume"), async (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ success: false, message: "Please attach a PDF resume" });
    const parsed = await pdf(fs.readFileSync(req.file.path));
    const skills = extractSkills(parsed.text);
    const resume = await Resume.create({ user: req.userId, originalName: req.file.originalname, storedName: req.file.filename, extractedText: parsed.text.slice(0, 30000), extractedSkills: skills, fileSize: req.file.size });
    await User.findByIdAndUpdate(req.userId, { skills });
    res.status(201).json({ success: true, message: "Resume analysed", resume: { id: resume._id, originalName: resume.originalName, extractedSkills: skills } });
  } catch (e) { next(e); }
});
router.get("/latest", auth, async (req, res, next) => {
  try {
    const resume = await Resume.findOne({ user: req.userId }).sort({ createdAt: -1 }).select("-extractedText");
    res.json({ success: true, resume });
  } catch (e) { next(e); }
});
module.exports = router;
