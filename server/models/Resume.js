const mongoose = require("mongoose");

const ResumeSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    fullName: String,
    targetRole: String,
    email: String,
    phone: String,
    address: String,
    linkedin: String,
    github: String,
    portfolio: String,

    education: String,
    skills: String,
    experience: String,
    projects: String,

    generatedResume: String,
    template: String,
    photo: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Resume", ResumeSchema);
