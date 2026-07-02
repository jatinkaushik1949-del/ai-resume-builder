import {
  FaEnvelope,
  FaGithub,
  FaGlobe,
  FaLinkedinIn,
  FaMapMarkerAlt,
  FaPhoneAlt,
} from "react-icons/fa";

function LavenderProResume({
  form,
  photo,
  primaryColor,
  selectedFont,
  photoSize,
  photoFit,
  photoShape,
}) {
  const accent = primaryColor || "#6f55b5";
  const sidebarBg = tintColor(accent, 0.82);
  const skills = splitList(form.skills);
  const experienceItems = splitList(form.experience);
  const projectItems = splitList(form.projects);
  const role = form.targetRole || inferRole(form.skills);

  return (
    <div
      style={{
        width: "794px",
        minHeight: "1123px",
        margin: "0 auto",
        display: "grid",
        gridTemplateColumns: "34% 66%",
        background: "#f7f7f7",
        color: "#242126",
        fontFamily: selectedFont,
        overflow: "hidden",
      }}
    >
      <aside
        style={{
          background: sidebarBg,
          padding: "48px 26px",
        }}
      >
        <div style={{ textAlign: "center", marginBottom: "48px" }}>
          {photo ? (
            <img
              src={photo}
              alt=""
              style={{
                width: `${Math.max(Number(photoSize) || 150, 150)}px`,
                height: `${Math.max(Number(photoSize) || 150, 150)}px`,
                objectFit: photoFit,
                borderRadius:
                  photoShape === "square"
                    ? "0"
                    : photoShape === "rounded"
                    ? "24px"
                    : "50%",
                border: "6px solid rgba(255,255,255,0.75)",
              }}
            />
          ) : (
            <div
              style={{
                width: "170px",
                height: "170px",
                margin: "0 auto",
                borderRadius: "50%",
                background: "#ffffff",
                border: `6px solid ${accent}`,
              }}
            />
          )}
        </div>

        <SidebarSection title="Contact" color={accent}>
          <ContactItem icon={<FaPhoneAlt />} value={form.phone} color={accent} />
          <ContactItem icon={<FaEnvelope />} value={form.email} color={accent} />
          <ContactItem
            icon={<FaLinkedinIn />}
            value={form.linkedin}
            color={accent}
          />
          <ContactItem
            icon={<FaGithub />}
            value={form.github}
            color={accent}
          />
          <ContactItem
            icon={<FaGlobe />}
            value={form.portfolio}
            color={accent}
          />
          <ContactItem
            icon={<FaMapMarkerAlt />}
            value={form.address}
            color={accent}
          />
        </SidebarSection>

        <SidebarSection title="Key Skills" color={accent}>
          <ul style={{ margin: 0, paddingLeft: "28px", color: accent }}>
            {skills.length > 0 ? (
              skills.map((skill) => (
                <li key={skill} style={{ marginBottom: "12px" }}>
                  <span style={{ color: "#3e306b", lineHeight: 1.5 }}>
                    {skill}
                  </span>
                </li>
              ))
            ) : (
              <li>
                <span style={{ color: "#3e306b" }}>
                  Add skills to show them here
                </span>
              </li>
            )}
          </ul>
        </SidebarSection>
      </aside>

      <main
        style={{
          background: "#f7f7f7",
          padding: "64px 48px",
        }}
      >
        <header style={{ textAlign: "center" }}>
          <h1
            style={{
              color: accent,
              fontSize: "43px",
              fontWeight: 800,
              letterSpacing: 0,
              marginBottom: "6px",
              textTransform: "uppercase",
            }}
          >
            {form.fullName || "Your Name"}
          </h1>

          <h2
            style={{
              color: accent,
              fontSize: "20px",
              fontWeight: 700,
              marginBottom: "28px",
            }}
          >
            {role}
          </h2>

          <p
            style={{
              maxWidth: "470px",
              margin: "0 auto 30px",
              lineHeight: 1.45,
              fontSize: "15px",
            }}
          >
            {form.generatedResume ||
              "Generate AI resume content to place a polished professional summary here."}
          </p>
        </header>

        <div
          style={{
            height: "4px",
            background: accent,
            marginBottom: "32px",
          }}
        />

        <MainSection title="Professional Experience" color={accent}>
          <BulletList
            items={experienceItems}
            fallback="Add experience details to build a professional experience section."
          />
        </MainSection>

        <MainSection title="Education" color={accent}>
          <p style={{ whiteSpace: "pre-wrap", lineHeight: 1.55 }}>
            {form.education || "Add education details."}
          </p>
        </MainSection>

        <MainSection title="Projects / Certifications" color={accent}>
          <BulletList
            items={projectItems}
            fallback="Add projects, certifications, or achievements."
          />
        </MainSection>
      </main>
    </div>
  );
}

function SidebarSection({ title, color, children }) {
  return (
    <section style={{ marginBottom: "42px" }}>
      <h3
        style={{
          color,
          fontSize: "22px",
          fontWeight: 800,
          marginBottom: "18px",
          textTransform: "uppercase",
        }}
      >
        {title}
      </h3>
      {children}
    </section>
  );
}

function ContactItem({ icon, value, color }) {
  if (!value) return null;

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "24px 1fr",
        gap: "12px",
        alignItems: "center",
        color,
        marginBottom: "16px",
        fontSize: "15px",
      }}
    >
      <span style={{ color: "#111111" }}>{icon}</span>
      <span style={{ wordBreak: "break-word" }}>{value}</span>
    </div>
  );
}

function MainSection({ title, color, children }) {
  return (
    <section style={{ marginBottom: "28px" }}>
      <h3
        style={{
          color,
          fontSize: "24px",
          fontWeight: 800,
          marginBottom: "16px",
          textTransform: "uppercase",
        }}
      >
        {title}
      </h3>
      {children}
    </section>
  );
}

function BulletList({ items, fallback }) {
  if (!items.length) {
    return <p>{fallback}</p>;
  }

  return (
    <ul style={{ margin: 0, paddingLeft: "28px" }}>
      {items.map((item) => (
        <li key={item} style={{ marginBottom: "9px", lineHeight: 1.45 }}>
          {item}
        </li>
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

function inferRole(skills) {
  const value = (skills || "").toLowerCase();

  if (value.includes("product")) return "Product Manager";
  if (value.includes("react") || value.includes("node")) return "Full Stack Developer";
  if (value.includes("account") || value.includes("tally")) return "Accounts Executive";
  if (value.includes("data")) return "Data Analyst";

  return "Professional Candidate";
}

function tintColor(hex, amount) {
  const clean = hex.replace("#", "");
  if (clean.length !== 6) return "#ddd6f0";

  const num = parseInt(clean, 16);
  const r = Math.round(((num >> 16) & 255) + (255 - ((num >> 16) & 255)) * amount);
  const g = Math.round(((num >> 8) & 255) + (255 - ((num >> 8) & 255)) * amount);
  const b = Math.round((num & 255) + (255 - (num & 255)) * amount);

  return `rgb(${r}, ${g}, ${b})`;
}

export default LavenderProResume;
