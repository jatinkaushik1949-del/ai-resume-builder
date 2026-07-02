import {
  FaBriefcase,
  FaGithub,
  FaGlobe,
  FaGraduationCap,
  FaLanguage,
  FaPhoneAlt,
  FaUserTie,
} from "react-icons/fa";

function PurpleFresherResume({
  form,
  photo,
  primaryColor,
  selectedFont,
  photoSize,
  photoFit,
  photoShape,
}) {
  const accent = primaryColor || "#4b1658";
  const sidebarItems = splitList(form.skills);
  const experienceItems = splitList(form.experience);
  const projectItems = splitList(form.projects);

  return (
    <div
      style={{
        width: "794px",
        minHeight: "1123px",
        margin: "0 auto",
        background: accent,
        color: "#ffffff",
        fontFamily: selectedFont,
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          background: "#5f3270",
          color: "#ffffff",
          fontSize: "34px",
          fontWeight: 800,
          textAlign: "center",
          padding: "18px",
        }}
      >
        Fresher Resume
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "32% 68%",
          gap: "28px",
          padding: "54px 34px 42px",
        }}
      >
        <aside
          style={{
            background: "#ffffff",
            color: "#221122",
            borderRadius: "90px",
            padding: "34px 26px",
            minHeight: "860px",
          }}
        >
          <div style={{ textAlign: "center", marginBottom: "28px" }}>
            {photo ? (
              <img
                src={photo}
                alt=""
                style={{
                  width: `${Math.max(Number(photoSize) || 150, 145)}px`,
                  height: `${Math.max(Number(photoSize) || 150, 145)}px`,
                  objectFit: photoFit,
                  borderRadius:
                    photoShape === "square"
                      ? "0"
                      : photoShape === "rounded"
                      ? "22px"
                      : "50%",
                  border: `4px solid ${accent}`,
                }}
              />
            ) : (
              <div
                style={{
                  width: "150px",
                  height: "150px",
                  borderRadius: "50%",
                  border: `4px solid ${accent}`,
                  margin: "0 auto",
                }}
              />
            )}
          </div>

          <SideBlock icon={<FaPhoneAlt />} title="Contact" color={accent}>
            <SmallLine label="Phone" value={form.phone} />
            <SmallLine label="Email" value={form.email} />
            <SmallLine label="Address" value={form.address} />
            <SmallLine label="LinkedIn" value={form.linkedin} />
            <SmallLine label="GitHub" value={form.github} />
            <SmallLine label="Portfolio" value={form.portfolio} />
          </SideBlock>

          <SideBlock icon={<FaUserTie />} title="Personal Skills" color={accent}>
            <BulletList
              items={
                sidebarItems.length
                  ? sidebarItems
                  : [
                      "Communication Skills",
                      "Teamwork",
                      "Adaptability",
                      "Problem Solving",
                      "Time Management",
                    ]
              }
            />
          </SideBlock>

          <SideBlock icon={<FaLanguage />} title="Language" color={accent}>
            <BulletList items={["Hindi", "English"]} />
          </SideBlock>
        </aside>

        <main style={{ paddingTop: "46px" }}>
          <h1
            style={{
              fontSize: "42px",
              fontWeight: 900,
              letterSpacing: 0,
              marginBottom: "4px",
              textTransform: "uppercase",
            }}
          >
            {form.fullName || "Your Name"}
          </h1>

          <p
            style={{
              fontSize: "20px",
              color: "#ded4e6",
              marginBottom: "44px",
            }}
          >
            {form.targetRole || "Fresher Candidate"}
          </p>

          <MainBlock icon={<FaBriefcase />} title="Career Objective">
            <p style={{ whiteSpace: "pre-wrap", lineHeight: 1.55 }}>
              {form.generatedResume ||
                "Generate AI content to create a strong career objective for this resume."}
            </p>
          </MainBlock>

          <MainBlock icon={<FaGraduationCap />} title="Education">
            <p style={{ whiteSpace: "pre-wrap", lineHeight: 1.55 }}>
              {form.education || "Add education details."}
            </p>
          </MainBlock>

          <MainBlock icon={<FaGlobe />} title="Technical Skills">
            <BulletList
              items={
                sidebarItems.length
                  ? sidebarItems
                  : ["Computer Skills", "Internet Browsing", "Email Communication"]
              }
            />
          </MainBlock>

          <MainBlock icon={<FaBriefcase />} title="Experience">
            <BulletList
              items={
                experienceItems.length
                  ? experienceItems
                  : ["Generate AI content to add fresher-friendly experience points."]
              }
            />
          </MainBlock>

          <MainBlock icon={<FaGithub />} title="Projects / Hobbies">
            <BulletList
              items={
                projectItems.length
                  ? projectItems
                  : ["Reading Books", "Learning New Skills", "Creative Projects"]
              }
            />
          </MainBlock>
        </main>
      </div>
    </div>
  );
}

function SideBlock({ icon, title, color, children }) {
  return (
    <section style={{ marginBottom: "28px" }}>
      <h3
        style={{
          color,
          borderBottom: `2px solid ${color}`,
          display: "flex",
          alignItems: "center",
          gap: "10px",
          fontSize: "21px",
          fontWeight: 800,
          paddingBottom: "6px",
          marginBottom: "12px",
        }}
      >
        {icon}
        {title}
      </h3>
      {children}
    </section>
  );
}

function MainBlock({ icon, title, children }) {
  return (
    <section style={{ marginBottom: "28px" }}>
      <h3
        style={{
          borderBottom: "3px solid #ffffff",
          display: "flex",
          alignItems: "center",
          gap: "14px",
          fontSize: "23px",
          fontWeight: 800,
          paddingBottom: "8px",
          marginBottom: "12px",
        }}
      >
        {icon}
        {title}
      </h3>
      <div style={{ fontSize: "14px" }}>{children}</div>
    </section>
  );
}

function SmallLine({ label, value }) {
  if (!value) return null;

  return (
    <p style={{ marginBottom: "10px", wordBreak: "break-word" }}>
      <strong>{label}</strong>
      <br />
      {value}
    </p>
  );
}

function BulletList({ items }) {
  return (
    <ul style={{ margin: 0, paddingLeft: "22px", lineHeight: 1.6 }}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function splitList(value) {
  return (value || "")
    .split(/\n|;|,/)
    .map((item) => item.trim().replace(/^[•\-*]\s*/, ""))
    .filter(Boolean);
}

export default PurpleFresherResume;
