import { useEffect, useState } from "react";
import axios from "axios";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { useNavigate } from "react-router-dom";

import PhotoCropper from "../components/PhotoCropper";
import FontCustomizer from "../components/FontCustomizer";
import ColorCustomizer from "../components/ColorCustomizer";

import MinimalResume from "../components/MinimalResume";
import DarkResume from "../components/DarkResume";
import GradientResume from "../components/GradientResume";
import GlassResume from "../components/GlassResume";
import TimelineResume from "../components/TimelineResume";
import BentoResume from "../components/BentoResume";
import LavenderProResume from "../components/LavenderProResume";
import ExecutiveSplitResume from "../components/ExecutiveSplitResume";
import PurpleFresherResume from "../components/PurpleFresherResume";
import BlueDoubleColumnResume from "../components/BlueDoubleColumnResume";
import HybridStageResume from "../templates/HybridStageResume";

const templates = [
  { value: "purple-fresher", label: "Purple Fresher Resume" },
  { value: "blue-double", label: "Blue Double Column Resume" },
  { value: "hybrid-stage", label: "Hybrid Stage Resume" },
  { value: "lavender-pro", label: "Lavender Pro Resume" },
  { value: "executive-split", label: "Executive Split Resume" },
  { value: "bento", label: "Bento Resume" },
  { value: "minimal", label: "Minimal Resume" },
  { value: "dark", label: "Dark Resume" },
  { value: "gradient", label: "Gradient Resume" },
  { value: "glass", label: "Glass Resume" },
  { value: "timeline", label: "Timeline Resume" },
];

function ResumeBuilder() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!user || !token) {
      navigate("/login");
    }
  }, [navigate, token, user]);

  const [template, setTemplate] = useState("purple-fresher");
  const [photo, setPhoto] = useState("");
  const [photoSize, setPhotoSize] = useState(120);
  const [photoFit, setPhotoFit] = useState("cover");
  const [photoShape, setPhotoShape] = useState("circle");
  const [selectedFont, setSelectedFont] = useState("Arial");
  const [primaryColor, setPrimaryColor] = useState("#2563eb");
  const [textColor, setTextColor] = useState("#111827");
  const [backgroundColor, setBackgroundColor] = useState("#ffffff");
  const [jobDescription, setJobDescription] = useState("");
  const [atsData, setATSData] = useState(null);

  const [form, setForm] = useState({
    userId: user?._id,
    fullName: "",
    targetRole: "",
    email: "",
    phone: "",
    address: "",
    linkedin: "",
    github: "",
    portfolio: "",
    education: "",
    skills: "",
    experience: "",
    projects: "",
    generatedResume: "",
  });

  const commonTemplateProps = {
    form,
    photo,
    primaryColor,
    textColor,
    backgroundColor,
    selectedFont,
    photoSize,
    photoFit,
    photoShape,
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onloadend = () => {
      setPhoto(reader.result);
    };

    reader.readAsDataURL(file);
  };

  const generateResume = async () => {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/ai/generate",
        form
      );

      const aiFields = res.data.fields || {};

      setForm({
        ...form,
        generatedResume: aiFields.generatedResume || res.data.resume,
        skills: aiFields.skills || form.skills,
        experience: aiFields.experience || form.experience,
        projects: aiFields.projects || form.projects,
      });
    } catch (error) {
      console.log(error);
      alert(error.response?.data?.message || "AI Resume generation failed");
    }
  };

  const analyzeATS = async () => {
    try {
      const res = await axios.post("http://localhost:5000/api/ai/ats", {
        resumeData: form,
        jobDescription,
      });

      setATSData(res.data);
    } catch (error) {
      console.log(error);
      alert("ATS analysis failed");
    }
  };

  const saveResume = async () => {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/resume/create",
        {
          ...form,
          template,
          photo,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (res.data.success) {
        alert("Resume saved successfully");
      }
    } catch (error) {
      alert("Resume save failed");
    }
  };

  const downloadPDF = async () => {
    const input = document.getElementById("resume-preview");

    const canvas = await html2canvas(input, {
      scale: 2,
      useCORS: true,
    });

    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF("p", "mm", "a4");
    const imgWidth = 210;
    const pageHeight = 297;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;
    let heightLeft = imgHeight;
    let position = 0;

    pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
    heightLeft -= pageHeight;

    while (heightLeft > 0) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;
    }

    pdf.save(`${form.fullName || "resume"}.pdf`);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f3f4f6",
        padding: "30px",
      }}
    >
      <div className="container-fluid">
        <h1 className="text-center mb-4">Premium AI Resume Builder</h1>

        <div className="row">
          <div className="col-md-4">
            <div className="card shadow p-4">
              <h3 className="mb-3">Resume Details</h3>

              <input
                name="fullName"
                value={form.fullName}
                onChange={handleChange}
                className="form-control mb-3"
                placeholder="Full Name"
              />

              <input
                name="targetRole"
                value={form.targetRole}
                onChange={handleChange}
                className="form-control mb-3"
                placeholder="Target Role / Job Title"
              />

              <input
                name="email"
                value={form.email}
                onChange={handleChange}
                className="form-control mb-3"
                placeholder="Email"
              />

              <input
                name="phone"
                value={form.phone}
                onChange={handleChange}
                className="form-control mb-3"
                placeholder="Phone"
              />

              <input
                name="address"
                value={form.address}
                onChange={handleChange}
                className="form-control mb-3"
                placeholder="Address"
              />

              <input
                name="linkedin"
                value={form.linkedin}
                onChange={handleChange}
                className="form-control mb-3"
                placeholder="LinkedIn Profile URL"
              />

              <input
                name="github"
                value={form.github}
                onChange={handleChange}
                className="form-control mb-3"
                placeholder="GitHub Profile URL"
              />

              <input
                name="portfolio"
                value={form.portfolio}
                onChange={handleChange}
                className="form-control mb-3"
                placeholder="Portfolio / Website URL"
              />

              <input
                type="file"
                accept="image/*"
                onChange={handlePhotoUpload}
                className="form-control mb-3"
              />

              <textarea
                name="education"
                value={form.education}
                onChange={handleChange}
                className="form-control mb-3"
                rows="3"
                placeholder="Education"
              />

              <textarea
                name="skills"
                value={form.skills}
                onChange={handleChange}
                className="form-control mb-3"
                rows="3"
                placeholder="Skills"
              />

              <textarea
                name="experience"
                value={form.experience}
                onChange={handleChange}
                className="form-control mb-3"
                rows="3"
                placeholder="Experience"
              />

              <textarea
                name="projects"
                value={form.projects}
                onChange={handleChange}
                className="form-control mb-3"
                rows="3"
                placeholder="Projects / Certifications / Training"
              />

              <textarea
                className="form-control mb-3"
                rows="5"
                placeholder="Paste Job Description Here..."
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
              />

              <PhotoCropper
                photo={photo}
                photoSize={photoSize}
                setPhotoSize={setPhotoSize}
                photoFit={photoFit}
                setPhotoFit={setPhotoFit}
                photoShape={photoShape}
                setPhotoShape={setPhotoShape}
              />

              <FontCustomizer
                selectedFont={selectedFont}
                setSelectedFont={setSelectedFont}
              />

              <ColorCustomizer
                primaryColor={primaryColor}
                setPrimaryColor={setPrimaryColor}
                textColor={textColor}
                setTextColor={setTextColor}
                backgroundColor={backgroundColor}
                setBackgroundColor={setBackgroundColor}
              />

              <select
                className="form-control mb-3"
                value={template}
                onChange={(e) => setTemplate(e.target.value)}
              >
                {templates.map((item) => (
                  <option key={item.value} value={item.value}>
                    {item.label}
                  </option>
                ))}
              </select>

              <button
                onClick={generateResume}
                className="btn btn-primary w-100 mb-2"
              >
                Generate & Auto Fill with AI
              </button>

              <button
                className="btn btn-warning w-100 mb-2"
                onClick={analyzeATS}
              >
                Analyze ATS Score
              </button>

              <button onClick={saveResume} className="btn btn-success w-100 mb-2">
                Save Resume
              </button>

              <button onClick={downloadPDF} className="btn btn-dark w-100">
                Download PDF
              </button>
            </div>
          </div>

          <div className="col-md-8">
            <div className="card shadow p-3">
              <h3 className="mb-3">Live Resume Preview</h3>
              <div id="resume-preview">{renderTemplate(template, commonTemplateProps)}</div>
            </div>

            {atsData && (
              <div className="card shadow mt-4 p-4">
                <h2>ATS Score: {atsData.score}%</h2>

                <h4 className="mt-3">Matched Skills</h4>
                <ul>
                  {atsData.matchedSkills?.map((skill, index) => (
                    <li key={index}>{skill}</li>
                  ))}
                </ul>

                <h4 className="mt-3">Missing Skills</h4>
                <ul>
                  {atsData.missingSkills?.map((skill, index) => (
                    <li key={index}>{skill}</li>
                  ))}
                </ul>

                <h4 className="mt-3">Improvements</h4>
                <ul>
                  {atsData.improvements?.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function renderTemplate(template, props) {
  switch (template) {
    case "purple-fresher":
      return <PurpleFresherResume {...props} />;
    case "blue-double":
      return <BlueDoubleColumnResume {...props} />;
    case "hybrid-stage":
      return <HybridStageResume {...props} />;
    case "lavender-pro":
      return <LavenderProResume {...props} />;
    case "executive-split":
      return <ExecutiveSplitResume {...props} />;
    case "bento":
      return <BentoResume {...props} />;
    case "dark":
      return <DarkResume {...props} />;
    case "gradient":
      return <GradientResume {...props} />;
    case "glass":
      return <GlassResume {...props} />;
    case "timeline":
      return <TimelineResume {...props} />;
    case "minimal":
    default:
      return <MinimalResume {...props} />;
  }
}

export default ResumeBuilder;
