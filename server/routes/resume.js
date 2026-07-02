const express = require("express");
const Resume = require("../models/Resume");
const auth = require("../middleware/auth");

const router = express.Router();

router.post("/create", auth, async (req, res) => {
  try {
    const resume = await Resume.create({
      ...req.body,
      userId: req.user.id,
    });

    res.json({
      success: true,
      resume,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

router.get("/", auth, async (req, res) => {
  try {
    const resumes = await Resume.find({
      userId: req.user.id,
    }).sort({ createdAt: -1 });

    res.json({
      success: true,
      resumes,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

module.exports = router;
