const express = require("express");
const { GoogleGenerativeAI } = require("@google/generative-ai");

const router = express.Router();

router.post("/generate", async (req, res) => {
  const candidate = req.body || {};
  const fallbackFields = buildFallbackFields(candidate);

  try {
    if (!process.env.GEMINI_API_KEY) {
      return res.json({
        success: true,
        resume: buildResumeText(candidate, fallbackFields),
        fields: fallbackFields,
      });
    }

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

    const model = genAI.getGenerativeModel({
      model: "gemini-2.0-flash",
    });

    const prompt = `
You are helping build an ATS-friendly resume for a fresher or beginner-level candidate.

Return only valid JSON. Do not wrap it in markdown.

JSON shape:
{
  "generatedResume": "4-5 sentence professional summary, around 90-130 words",
  "skills": "comma-separated improved skills",
  "experience": "5-7 strong resume bullet points separated by new lines",
  "projects": "3-5 project, work, certification, or achievement bullet points separated by new lines"
}

Candidate details:
Name: ${candidate.fullName || ""}
Target Role: ${candidate.targetRole || ""}
Email: ${candidate.email || ""}
Phone: ${candidate.phone || ""}
Address: ${candidate.address || ""}
LinkedIn: ${candidate.linkedin || ""}
GitHub: ${candidate.github || ""}
Portfolio: ${candidate.portfolio || ""}
Education: ${candidate.education || ""}
Skills: ${candidate.skills || ""}
Experience: ${candidate.experience || ""}
Projects / Work Details: ${candidate.projects || ""}

Rules:
- Write original, useful content from your side when fields are blank or weak.
- Do not invent specific company names, college names, dates, certificates, or numbers unless the candidate gave them.
- Match the resume to the candidate's skills.
- If skills include Excel, Tally, Accounting, or Data Entry, write office/accounting/data-entry content.
- If skills include React, Node, JavaScript, HTML, CSS, or MongoDB, write developer content.
- Keep the language simple, professional, and suitable for Indian fresher/beginner resumes.
- Make bullets achievement-oriented without fake metrics.
- Make the professional summary substantial, recruiter-friendly, and specific to the target role.
- If the user has provided profile links, do not rewrite the URLs; keep them for the resume contact area.
`;

    const result = await model.generateContent(prompt);
    const rawText = result.response.text();
    const aiFields = parseJsonResponse(rawText);
    const fields = mergeFields(fallbackFields, aiFields);

    res.json({
      success: true,
      resume: buildResumeText(candidate, fields),
      fields,
    });
  } catch (error) {
    console.log("Gemini failed, fallback resume used:", error.message);

    res.json({
      success: true,
      resume: buildResumeText(candidate, fallbackFields),
      fields: fallbackFields,
    });
  }
});

router.post("/ats", async (req, res) => {
  const { resumeData = {}, jobDescription = "" } = req.body || {};
  const resumeText = [
    resumeData.generatedResume,
    resumeData.education,
    resumeData.skills,
    resumeData.experience,
    resumeData.projects,
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();

  const requiredSkills = extractKeywords(jobDescription);
  const matchedSkills = requiredSkills.filter((skill) =>
    resumeText.includes(skill.toLowerCase())
  );
  const missingSkills = requiredSkills.filter(
    (skill) => !matchedSkills.includes(skill)
  );
  const score =
    requiredSkills.length === 0
      ? 0
      : Math.round((matchedSkills.length / requiredSkills.length) * 100);

  res.json({
    success: true,
    score,
    matchedSkills,
    missingSkills,
    improvements: buildAtsImprovements(score, missingSkills),
  });
});

function buildFallbackFields(candidate) {
  const skills = clean(candidate.skills);
  const profile = getProfile(skills);
  const finalSkills = skills || profile.skills.join(", ");
  const targetRole = clean(candidate.targetRole) || profile.role;

  return {
    generatedResume: profile.summaries[
      Math.floor(Math.random() * profile.summaries.length)
    ]
      .replaceAll("{skills}", finalSkills)
      .replaceAll("{role}", targetRole),
    skills: finalSkills,
    experience:
      clean(candidate.experience) ||
      profile.experienceBullets.map((item) => `• ${item}`).join("\n"),
    projects:
      clean(candidate.projects) ||
      profile.projectBullets.map((item) => `• ${item}`).join("\n"),
  };
}

function getProfile(skills) {
  const lowerSkills = skills.toLowerCase();

  if (
    lowerSkills.includes("excel") ||
    lowerSkills.includes("tally") ||
    lowerSkills.includes("data entry") ||
    lowerSkills.includes("account")
  ) {
    return {
      skills: [
        "MS Excel",
        "Tally",
        "Data Entry",
        "Accounting Records",
        "Report Preparation",
      ],
      role: "Accounts / Office Executive",
      summaries: [
        "Motivated and detail-oriented {role} candidate with practical knowledge of {skills}. Skilled in maintaining records, preparing basic reports, organizing documents, and supporting daily office operations with accuracy. Able to work carefully with data, follow instructions, and complete assigned tasks on time. Brings a responsible attitude, strong learning ability, and interest in accounting, documentation, and administrative work. Looking to contribute to a professional team while improving real workplace skills.",
        "Hardworking beginner seeking a {role} opportunity with practical exposure to {skills}. Comfortable with data entry, spreadsheet work, record checking, and office documentation. Focused on accuracy, consistency, and clear communication while handling day-to-day tasks. Able to learn new tools quickly and work with discipline in a professional environment. Interested in growing through accounting, reporting, and back-office responsibilities.",
        "Responsible fresher with professional interest in {role} work and skills in {skills}. Capable of organizing information, maintaining clean records, preparing basic reports, and assisting with routine office tasks. Known for patience, attention to detail, and willingness to improve through feedback. Can support documentation, data management, and accounting-related activities with a careful approach. Seeking an opportunity to build experience and contribute positively to workplace operations.",
      ],
      experienceBullets: [
        "Maintained organized records and supported accurate data entry for daily office tasks.",
        "Prepared basic reports, lists, and documentation using spreadsheet tools.",
        "Assisted in checking information, updating records, and reducing manual errors.",
        "Handled assigned work with attention to detail, punctuality, and willingness to learn.",
      ],
      projectBullets: [
        "Created sample Excel reports for tracking entries, expenses, and daily work status.",
        "Practiced invoice, ledger, and basic accounting record management using Tally concepts.",
        "Organized data sets into clean formats for easier review and reporting.",
      ],
    };
  }

  if (
    lowerSkills.includes("react") ||
    lowerSkills.includes("node") ||
    lowerSkills.includes("mongodb") ||
    lowerSkills.includes("javascript") ||
    lowerSkills.includes("html") ||
    lowerSkills.includes("css")
  ) {
    return {
      skills: [
        "HTML",
        "CSS",
        "JavaScript",
        "React",
        "Node.js",
        "MongoDB",
      ],
      role: "Full Stack Developer",
      summaries: [
        "Passionate {role} candidate with hands-on knowledge of {skills}. Skilled in creating responsive user interfaces, building reusable components, handling forms, and connecting frontend pages with backend APIs. Comfortable learning modern development practices and applying them in practical projects. Focused on clean code, simple user experience, and solving real problems through web applications. Looking for an opportunity to contribute to development work while improving technical depth and professional project experience.",
        "Motivated fresher aiming for a {role} position with practical exposure to {skills}. Able to build web pages, manage component-based UI, work with API data, and understand full-stack project flow. Interested in creating useful applications with clean layouts, reliable functionality, and maintainable code. Brings curiosity, problem-solving ability, and consistency in learning new technologies. Ready to support a development team and grow through real-world tasks.",
        "Detail-oriented beginner developer with technical skills in {skills} and a strong interest in {role} work. Experienced in building practice projects that include UI design, form handling, backend routes, and database-based workflows. Focused on writing understandable code, debugging issues, and improving application usability. Able to learn from feedback and apply improvements quickly. Seeking a professional environment to sharpen development skills and contribute to meaningful software projects.",
      ],
      experienceBullets: [
        "Built responsive web pages using HTML, CSS, JavaScript, and React components.",
        "Created reusable UI sections and handled form data for interactive user workflows.",
        "Connected frontend pages with backend APIs and improved application usability.",
        "Practiced debugging, code organization, and deployment-ready project structure.",
      ],
      projectBullets: [
        "Developed a resume builder interface with live preview, template selection, and PDF download.",
        "Created full-stack project modules using React, Node.js, Express, and MongoDB.",
        "Implemented user authentication, form handling, and API-based data storage in practice projects.",
      ],
    };
  }

  return {
    skills: [
      "Communication",
      "Problem Solving",
      "MS Office",
      "Teamwork",
      "Time Management",
    ],
    role: "Professional Candidate",
    summaries: [
      "Motivated and detail-oriented {role} with strengths in {skills}. Able to learn quickly, follow instructions carefully, and handle responsibilities with a positive attitude. Comfortable working with teams, organizing information, and completing tasks within expected timelines. Focused on improving professional skills through practical work and feedback. Looking for an opportunity to contribute sincerely while building strong workplace experience.",
      "Hardworking beginner seeking a professional opportunity where skills in {skills} can be applied and improved. Brings a responsible approach to assigned work, clear communication, and willingness to learn new processes. Able to support daily tasks, organize information, and adapt to team requirements. Interested in continuous learning and steady career growth. Ready to contribute with discipline, patience, and a practical mindset.",
      "Responsible fresher with professional strengths in {skills} and a strong interest in workplace learning. Capable of understanding tasks, maintaining consistency, and improving output through guidance and practice. Values teamwork, time management, and clear communication in completing daily responsibilities. Focused on building practical experience while contributing to team goals. Seeking a role that supports growth, responsibility, and long-term career development.",
    ],
    experienceBullets: [
      "Completed assigned tasks responsibly while improving professional and technical skills.",
      "Worked on practical activities that improved communication, planning, and problem-solving ability.",
      "Organized information clearly and followed instructions to complete work on time.",
      "Collaborated with peers and maintained a positive learning attitude.",
    ],
    projectBullets: [
      "Prepared practical work samples related to the selected career field.",
      "Completed academic or self-learning projects to strengthen core professional skills.",
      "Used feedback to improve work quality, presentation, and final output.",
    ],
  };
}

function buildResumeText(candidate, fields) {
  return `
PROFESSIONAL SUMMARY
${fields.generatedResume}

EDUCATION
${candidate.education || "Add education details"}

TECHNICAL / PROFESSIONAL SKILLS
${fields.skills}

EXPERIENCE
${fields.experience}

PROJECTS / WORK DETAILS
${fields.projects}

CONTACT DETAILS
Email: ${candidate.email || ""}
Phone: ${candidate.phone || ""}
Address: ${candidate.address || ""}
LinkedIn: ${candidate.linkedin || ""}
GitHub: ${candidate.github || ""}
Portfolio: ${candidate.portfolio || ""}

DECLARATION
I hereby declare that the above information is true and correct to the best of my knowledge.

Name: ${candidate.fullName || ""}
`.trim();
}

function parseJsonResponse(text) {
  try {
    const withoutFence = text
      .replace(/```json/gi, "")
      .replace(/```/g, "")
      .trim();
    const start = withoutFence.indexOf("{");
    const end = withoutFence.lastIndexOf("}");

    if (start === -1 || end === -1) return {};

    return JSON.parse(withoutFence.slice(start, end + 1));
  } catch (error) {
    return {};
  }
}

function mergeFields(fallbackFields, aiFields) {
  return {
    generatedResume:
      clean(aiFields.generatedResume) || fallbackFields.generatedResume,
    skills: clean(aiFields.skills) || fallbackFields.skills,
    experience: clean(aiFields.experience) || fallbackFields.experience,
    projects: clean(aiFields.projects) || fallbackFields.projects,
  };
}

function clean(value) {
  return typeof value === "string" ? value.trim() : "";
}

function extractKeywords(text) {
  const ignoredWords = new Set([
    "and",
    "the",
    "for",
    "with",
    "you",
    "are",
    "will",
    "this",
    "that",
    "from",
    "have",
    "role",
    "work",
    "team",
    "good",
    "skills",
    "experience",
  ]);

  return Array.from(
    new Set(
      clean(text)
        .toLowerCase()
        .replace(/[^a-z0-9+#.\s-]/g, " ")
        .split(/\s+/)
        .map((word) => word.trim())
        .filter((word) => word.length > 2 && !ignoredWords.has(word))
    )
  ).slice(0, 30);
}

function buildAtsImprovements(score, missingSkills) {
  const improvements = [];

  if (score < 70) {
    improvements.push(
      "Add more job-description keywords naturally in skills, summary, and experience sections."
    );
  }

  if (missingSkills.length > 0) {
    improvements.push(
      `Consider adding relevant missing skills: ${missingSkills
        .slice(0, 8)
        .join(", ")}.`
    );
  }

  improvements.push(
    "Use clear section headings, measurable achievements, and role-specific project bullets."
  );

  return improvements;
}

module.exports = router;
