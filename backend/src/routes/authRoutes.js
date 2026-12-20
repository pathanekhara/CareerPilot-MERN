const router = require("express").Router();
const { body } = require("express-validator");
const auth = require("../middleware/auth");
const controller = require("../controllers/authController");
router.post("/register", [body("name").trim().isLength({ min: 2, max: 60 }), body("email").isEmail().normalizeEmail(), body("password").isLength({ min: 8, max: 72 })], controller.register);
router.post("/login", [body("email").isEmail().normalizeEmail(), body("password").notEmpty()], controller.login);
router.get("/me", auth, controller.me);
module.exports = router;
