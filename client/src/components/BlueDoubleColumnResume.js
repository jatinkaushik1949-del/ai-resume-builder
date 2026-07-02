import {
  FaEnvelope,
  FaGithub,
  FaGlobe,
  FaLinkedin,
  FaMapMarkerAlt,
  FaPhoneAlt,
} from "react-icons/fa";

function BlueDoubleColumnResume({
  form,
  primaryColor,
  textColor,
  backgroundColor,
  selectedFont,
}) {
  const accent = primaryColor || "#0b3f91";
  const softAccent = "#58aef4";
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
        color: textColor || "#47515a",
        fontFamily: selectedFont,
        padding: "58px 58px 40px",
      }}
    >
      <header style={{ marginBottom: "54px" }}>
        <h1
          style={{
            color: accent,
            fontSize: "42px",
            fontWeight: 800,
            marginBottom: "4px",
          }}
        >
          {form.fullName || "Your Name"}
        </h1>

        <h2
          style={{
            color: softAccent,
            fontSize: "22px",
            fontWeight: 700,
            marginBottom: "12px",
          }}
        >
          {form.targetRole || "Professional Candidate"}
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gap: "10px 26px",
            fontSize: "13px",
            fontWeight: 700,
          }}
        >
          <Contact icon={<FaPhoneAlt />} value={form.phone} color={softAccent} />
          <Contact icon={<FaEnvelope />} value={form.email} color={softAccent} />
          <Contact icon={<FaLinkedin />} value={form.linkedin} color={softAccent} />
          <Contact icon={<FaMapMarkerAlt />} value={form.address} color={softAccent} />
          <Contact icon={<FaGithub />} value={form.github} color={softAccent} />
          <Contact icon={<FaGlobe />} value={form.portfolio} color={softAccent} />
        </div>
      </header>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.35fr 0.9fr",
          gap: "48px",
        }}
      >
        <main>
          <Section title="Summary" color={accent}>
            <p style={{ whiteSpace: "pre-wrap", lineHeight: 1.55 }}>
              {form.generatedResume ||
                "Generate AI content to create a detailed professional summary."}
            </p>
          </Section>

          <Section title="Experience" color={accent}>
            <RoleBlock
              title={form.targetRole || "Relevant Experience"}
              subtitle="Professional / Project Work"
              bullets={
                experience.length
                  ? experience
                  : ["Generate AI content to add strong experience bullet points."]
              }
            />
          </Section>

          <Section title="Projects" color={accent}>
            <RoleBlock
              title="Selected Work"
              subtitle="Projects / Achievements"
              bullets={
                projects.length
                  ? projects
                  : ["Add project details or let AI create resume-ready project points."]
              }
            />
          </Section>
        </main>

        <aside>
          <Section title="Education" color={accent}>
            <p style={{ whiteSpace: "pre-wrap", lineHeight: 1.55 }}>
              {form.education || "Add education details."}
            </p>
          </Section>

          <Section title="Skills" color={accent}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
              {(skills.length ? skills : ["Communication", "MS Office", "Teamwork"]).map(
                (skill) => (
                  <span
                    key={skill}
                    style={{
                      borderBottom: "1px solid #aeb8c2",
                      color: "#414b54",
                      fontWeight: 800,
                      padding: "2px 8px 6px 0",
                    }}
                  >
                    {skill}
                  </span>
                )
              )}
            </div>
          </Section>

          <Section title="Strengths" color={accent}>
            <Strength title="Presentation">
              Communicates ideas clearly and presents information in a professional
              format.
            </Strength>
            <Strength title="Research">
              Learns quickly, understands requirements, and prepares before working
              on tasks.
            </Strength>
            <Strength title="Customer Relationship">
              Maintains a helpful attitude while supporting users, clients, or team
              members.
            </Strength>
          </Section>

          <Section title="Languages" color={accent}>
            <Language name="English" level="Professional" color={softAccent} />
            <Language name="Hindi" level="Native" color={softAccent} />
          </Section>
        </aside>
      </div>
    </div>
  );
}

function Contact({ icon, value, color }) {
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
      <span style={{ color }}>{icon}</span>
      <span>{value}</span>
    </div>
  );
}

function Section({ title, color, children }) {
  return (
    <section style={{ marginBottom: "38px" }}>
      <h3
        style={{
          color,
          borderBottom: `4px solid ${color}`,
          fontSize: "28px",
          fontWeight: 900,
          marginBottom: "18px",
          paddingBottom: "2px",
          textTransform: "uppercase",
        }}
      >
        {title}
      </h3>
      {children}
    </section>
  );
}

function RoleBlock({ title, subtitle, bullets }) {
  return (
    <div>
      <h4 style={{ color: "#0b3f91", fontSize: "21px", marginBottom: "4px" }}>
        {title}
      </h4>
      <p style={{ color: "#58aef4", fontWeight: 800, marginBottom: "6px" }}>
        {subtitle}
      </p>
      <ul style={{ paddingLeft: "20px", lineHeight: 1.45 }}>
        {bullets.map((bullet) => (
          <li key={bullet}>{bullet}</li>
        ))}
      </ul>
    </div>
  );
}

function Strength({ title, children }) {
  return (
    <div
      style={{
        borderBottom: "1px dashed #c9ced4",
        paddingBottom: "12px",
        marginBottom: "14px",
      }}
    >
      <h4 style={{ color: "#0b3f91", fontSize: "16px", marginBottom: "4px" }}>
        {title}
      </h4>
      <p style={{ margin: 0, lineHeight: 1.45 }}>{children}</p>
    </div>
  );
}

function Language({ name, level, color }) {
  return (
    <div
      style={{
        borderBottom: "1px dashed #c9ced4",
        paddingBottom: "14px",
        marginBottom: "16px",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <div>
          <h4 style={{ color: "#0b3f91", margin: 0 }}>{name}</h4>
          <p style={{ margin: 0 }}>{level}</p>
        </div>
        <div>
          {[0, 1, 2, 3, 4].map((dot) => (
            <span
              key={dot}
              style={{
                display: "inline-block",
                width: "13px",
                height: "13px",
                borderRadius: "50%",
                background: dot < 4 ? color : "#d8dde3",
                marginLeft: "5px",
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function splitList(value) {
  return (value || "")
    .split(/\n|;|,/)
    .map((item) => item.trim().replace(/^[•\-*]\s*/, ""))
    .filter(Boolean);
}

export default BlueDoubleColumnResume;
