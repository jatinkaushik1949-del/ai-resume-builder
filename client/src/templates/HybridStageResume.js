import {
  FaBriefcase,
  FaEnvelope,
  FaGithub,
  FaGlobe,
  FaGraduationCap,
  FaLanguage,
  FaLinkedin,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaTools,
  FaUserFriends,
} from "react-icons/fa";

function HybridStageResume({
  form,
  photo,
  primaryColor,
  textColor,
  backgroundColor,
  selectedFont,
  photoSize,
  photoFit,
  photoShape,
}) {
  const accent = primaryColor || "#46a3a8";
  const navy = "#303b4f";
  const skills = splitList(form.skills);
  const experience = splitList(form.experience);
  const projects = splitList(form.projects);

  return (
    <div
      style={{
        width: "794px",
        minHeight: "1123px",
        margin: "0 auto",
        background: backgroundColor || "#ffffff",
        color: textColor || "#20242a",
        fontFamily: selectedFont,
        padding: "26px 32px 38px",
      }}
    >
      <header style={{ position: "relative", marginBottom: "34px" }}>
        <div style={{ marginLeft: "190px", paddingTop: "8px" }}>
          <h1
            style={{
              color: navy,
              fontSize: "39px",
              fontWeight: 500,
              marginBottom: "2px",
            }}
          >
            {form.fullName || "Your Name"}
          </h1>
          <h2
            style={{
              color: accent,
              fontSize: "20px",
              fontWeight: 500,
              marginBottom: "18px",
            }}
          >
            {form.targetRole || "Professional Candidate"}
          </h2>
        </div>

        {photo && (
          <img
            src={photo}
            alt=""
            style={{
              width: `${Math.max(Number(photoSize) || 145, 145)}px`,
              height: `${Math.max(Number(photoSize) || 145, 145)}px`,
              objectFit: photoFit,
              borderRadius:
                photoShape === "square"
                  ? "0"
                  : photoShape === "rounded"
                  ? "22px"
                  : "50%",
              border: `5px solid ${accent}`,
              position: "absolute",
              left: "26px",
              top: "0",
              zIndex: 2,
              background: "#ffffff",
            }}
          />
        )}

        <div
          style={{
            background: navy,
            color: "#ffffff",
            borderRadius: "4px 4px 0 0",
            padding: "24px 30px 24px 190px",
            minHeight: "112px",
          }}
        >
          <p style={{ whiteSpace: "pre-wrap", lineHeight: 1.45, margin: 0 }}>
            {form.generatedResume ||
              "Generate AI content to create a strong professional introduction for this resume."}
          </p>
        </div>

        <div
          style={{
            background: accent,
            color: "#ffffff",
            borderRadius: "0 0 4px 4px",
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "12px",
            padding: "13px 22px",
            fontWeight: 700,
            fontSize: "13px",
          }}
        >
          <Contact icon={<FaEnvelope />} value={form.email} />
          <Contact icon={<FaPhoneAlt />} value={form.phone} />
          <Contact icon={<FaMapMarkerAlt />} value={form.address} />
          <Contact icon={<FaLinkedin />} value={form.linkedin} />
          <Contact icon={<FaGithub />} value={form.github} />
          <Contact icon={<FaGlobe />} value={form.portfolio} />
        </div>
      </header>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.55fr 0.85fr",
          gap: "36px",
        }}
      >
        <main>
          <Section icon={<FaBriefcase />} title="Work Experience" color={navy}>
            <h3 style={{ fontSize: "20px", fontWeight: 900, marginBottom: "2px" }}>
              {form.targetRole || "Relevant Experience"}
            </h3>
            <p style={{ color: accent, fontStyle: "italic", marginBottom: "10px" }}>
              Professional / Project Work
            </p>
            <BulletList
              color={accent}
              items={
                experience.length
                  ? experience
                  : ["Generate AI content to add professional experience points."]
              }
            />
          </Section>

          <Section icon={<FaUserFriends />} title="Workshops & Training Camps" color={navy}>
            <TrainingList
              items={
                projects.length
                  ? projects
                  : [
                      "Practical project work based on selected skills",
                      "Self-learning and hands-on training activities",
                      "Portfolio building and resume preparation",
                    ]
              }
              color={accent}
            />
          </Section>
        </main>

        <aside
          style={{
            background: "#eeeeef",
            borderRadius: "6px",
            padding: "28px 24px",
          }}
        >
          <SideSection icon={<FaTools />} title="Hard Skills" color={navy}>
            {(skills.length ? skills : ["Computer Skills", "Communication", "MS Office"]).map(
              (skill) => (
                <p key={skill} style={{ marginBottom: "10px" }}>
                  {skill}
                </p>
              )
            )}
          </SideSection>

          <SideSection icon={<FaUserFriends />} title="Soft Skills" color={navy}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              {["Teamwork", "Creativity", "Attention to detail", "Empathy"].map(
                (skill) => (
                  <span
                    key={skill}
                    style={{
                      background: "#a4abb4",
                      color: "#ffffff",
                      borderRadius: "5px",
                      padding: "6px 10px",
                      fontWeight: 700,
                    }}
                  >
                    {skill}
                  </span>
                )
              )}
            </div>
          </SideSection>

          <SideSection icon={<FaGraduationCap />} title="Education" color={navy}>
            <p style={{ whiteSpace: "pre-wrap", lineHeight: 1.45 }}>
              {form.education || "Add education details."}
            </p>
          </SideSection>

          <SideSection icon={<FaLanguage />} title="Languages" color={navy}>
            <Language name="English" level="Professional Proficiency" color={accent} />
            <Language name="Hindi" level="Native Proficiency" color={accent} />
          </SideSection>
        </aside>
      </div>
    </div>
  );
}

function Contact({ icon, value }) {
  if (!value) return null;

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "8px",
        wordBreak: "break-word",
      }}
    >
      {icon}
      <span>{value}</span>
    </div>
  );
}

function Section({ icon, title, color, children }) {
  return (
    <section style={{ marginBottom: "34px" }}>
      <h2
        style={{
          color,
          display: "flex",
          alignItems: "center",
          gap: "13px",
          fontSize: "24px",
          fontWeight: 900,
          marginBottom: "18px",
          textTransform: "uppercase",
        }}
      >
        <span
          style={{
            background: color,
            color: "#ffffff",
            borderRadius: "50%",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            width: "34px",
            height: "34px",
            fontSize: "17px",
          }}
        >
          {icon}
        </span>
        {title}
      </h2>
      {children}
    </section>
  );
}

function SideSection({ icon, title, color, children }) {
  return (
    <section style={{ marginBottom: "34px" }}>
      <h3
        style={{
          color,
          display: "flex",
          alignItems: "center",
          gap: "12px",
          fontSize: "22px",
          fontWeight: 900,
          marginBottom: "16px",
          textTransform: "uppercase",
        }}
      >
        <span
          style={{
            background: color,
            color: "#ffffff",
            borderRadius: "50%",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            width: "35px",
            height: "35px",
            fontSize: "16px",
          }}
        >
          {icon}
        </span>
        {title}
      </h3>
      <div style={{ lineHeight: 1.45 }}>{children}</div>
    </section>
  );
}

function BulletList({ items, color }) {
  return (
    <ul style={{ paddingLeft: "20px", lineHeight: 1.45 }}>
      {items.map((item) => (
        <li key={item} style={{ marginBottom: "9px" }}>
          <span style={{ color }}>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function TrainingList({ items, color }) {
  return (
    <div>
      {items.map((item) => (
        <div key={item} style={{ marginBottom: "20px" }}>
          <h3 style={{ fontSize: "18px", fontWeight: 900, marginBottom: "4px" }}>
            {item}
          </h3>
          <p style={{ color, fontStyle: "italic", margin: 0 }}>
            Project / Training Activity
          </p>
        </div>
      ))}
    </div>
  );
}

function Language({ name, level, color }) {
  return (
    <div style={{ marginBottom: "14px" }}>
      <p style={{ margin: 0, fontWeight: 800 }}>{name}</p>
      <p style={{ color, fontStyle: "italic", margin: 0 }}>{level}</p>
    </div>
  );
}

function splitList(value) {
  return (value || "")
    .split(/\n|;|,/)
    .map((item) => item.trim().replace(/^[•\-*]\s*/, ""))
    .filter(Boolean);
}

export default HybridStageResume;
