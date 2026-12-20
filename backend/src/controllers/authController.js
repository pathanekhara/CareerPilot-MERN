const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { validationResult } = require("express-validator");
const User = require("../models/User");

const tokenFor = id => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });
const publicUser = user => ({ id: user._id, name: user.name, email: user.email, skills: user.skills, education: user.education, targetRole: user.targetRole });

exports.register = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ success: false, errors: errors.array() });
    const { name, email, password } = req.body;
    if (await User.findOne({ email: email.toLowerCase().trim() })) return res.status(409).json({ success: false, message: "Email already registered" });
    const passwordHash = await bcrypt.hash(password, 12);
    const user = await User.create({ name, email: email.toLowerCase().trim(), password: passwordHash });
    res.status(201).json({ success: true, message: "Account created", token: tokenFor(user._id), user: publicUser(user) });
  } catch (err) { next(err); }
};
exports.login = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ success: false, errors: errors.array() });
    const user = await User.findOne({ email: req.body.email.toLowerCase().trim() }).select("+password");
    if (!user || !(await bcrypt.compare(req.body.password, user.password))) return res.status(401).json({ success: false, message: "Invalid email or password" });
    res.json({ success: true, token: tokenFor(user._id), user: publicUser(user) });
  } catch (err) { next(err); }
};
exports.me = async (req, res, next) => {
  try {
    const user = await User.findById(req.userId);
    if (!user) return res.status(404).json({ success: false, message: "User not found" });
    res.json({ success: true, user: publicUser(user) });
  } catch (err) { next(err); }
};
