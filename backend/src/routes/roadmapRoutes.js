
const router = require("express").Router();

const auth = require("../middleware/auth");
const CareerRole = require("../models/CareerRole");
const User = require("../models/User");

// GET /api/roadmap?roleId=CAREER_ROLE_ID
router.get("/", auth, async (req, res, next) => {
  try {
    const { roleId } = req.query;

    // Validate role selection
    if (!roleId) {
      return res.status(400).json({
        success: false,
        message: "Please select a career role."
      });
    }

    // Find logged-in user
    const user = await User.findById(req.userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found."
      });
    }

    // Find selected career role
    const role = await CareerRole.findById(roleId);

    if (!role) {
      return res.status(404).json({
        success: false,
        message: "Selected career role was not found."
      });
    }

    // Get user's current skills
    const currentSkills = (user.skills || []).map(skill =>
      skill.toLowerCase().trim()
    );

    // Find skills the user needs to learn
    const missingSkills = role.skills.filter(
      skill => !currentSkills.includes(skill.toLowerCase().trim())
    );

    // Create weekly learning roadmap
    const roadmap = missingSkills.map((skill, index) => ({
      week: Math.floor(index / 2) + 1,
      skill,
      task: `Learn ${skill} fundamentals and build a small practice project.`,
      status: "not-started"
    }));

    return res.status(200).json({
      success: true,
      targetRole: role.title,
      totalSkillsToLearn: missingSkills.length,
      roadmap
    });

  } catch (error) {
    next(error);
  }
});

module.exports = router;
