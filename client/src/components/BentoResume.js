function BentoResume({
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
  const skills = splitList(form.skills);

  return (
    <div
      style={{
        background: backgroundColor,
        color: textColor,
        fontFamily: selectedFont,
        minHeight: "100vh",
        padding: "34px",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.2fr 0.8fr",
          gap: "16px",
        }}
      >
        <div
          style={{
            border: `2px solid ${primaryColor}`,
            borderRadius: "8px",
            padding: "28px",
            background: "#ffffff",
          }}
        >
          <p
            style={{
              color: primaryColor,
              fontWeight: 700,
              marginBottom: "8px",
              textTransform: "uppercase",
            }}
          >
            {form.targetRole || "Professional Resume"}
          </p>

          <h1
            style={{
              color: textColor,
              fontSize: "44px",
              fontWeight: 800,
              lineHeight: 1.1,
              marginBottom: "14px",
            }}
          >
            {form.fullName || "Your Name"}
          </h1>

          <p style={{ whiteSpace: "pre-wrap", lineHeight: 1.7 }}>
            {form.generatedResume ||
              "Generate an AI summary to fill this profile section."}
          </p>
        </div>

        <div
          style={{
            borderRadius: "8px",
            padding: "24px",
            background: primaryColor,
            color: "#ffffff",
          }}
        >
          {photo && (
            <img
              src={photo}
              alt=""
              style={{
                width: `${photoSize}px`,
                height: `${photoSize}px`,
                objectFit: photoFit,
                borderRadius:
                  photoShape === "circle"
                    ? "50%"
                    : photoShape === "rounded"
                    ? "16px"
                    : "0",
                border: "4px solid #ffffff",
                marginBottom: "18px",
              }}
            />
          )}

          <ContactLine label="Email" value={form.email} />
          <ContactLine label="Phone" value={form.phone} />
          <ContactLine label="Location" value={form.address} />
          <ContactLine label="LinkedIn" value={form.linkedin} />
          <ContactLine label="GitHub" value={form.github} />
          <ContactLine label="Portfolio" value={form.portfolio} />
        </div>

        <BentoCard title="Skills" color={primaryColor}>
          {skills.length > 0 ? (
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              {skills.map((skill) => (
                <span
                  key={skill}
                  style={{
                    border: `1px solid ${primaryColor}`,
                    borderRadius: "999px",
                    color: primaryColor,
                    fontWeight: 700,
                    padding: "6px 10px",
                  }}
                >
                  {skill}
                </span>
              ))}
            </div>
          ) : (
            <p>Add skills to show them as clean chips.</p>
          )}
        </BentoCard>

        <BentoCard title="Education" color={primaryColor}>
          <p style={{ whiteSpace: "pre-wrap" }}>{form.education}</p>
        </BentoCard>

        <BentoCard title="Experience" color={primaryColor} wide>
          <p style={{ whiteSpace: "pre-wrap" }}>{form.experience}</p>
        </BentoCard>

        <BentoCard title="Projects" color={primaryColor} wide>
          <p style={{ whiteSpace: "pre-wrap" }}>{form.projects}</p>
        </BentoCard>
      </div>
    </div>
  );
}

function ContactLine({ label, value }) {
  if (!value) return null;

  return (
    <div style={{ marginBottom: "14px" }}>
      <div style={{ fontSize: "12px", opacity: 0.8 }}>{label}</div>
      <div style={{ fontWeight: 700, wordBreak: "break-word" }}>{value}</div>
    </div>
  );
}

function BentoCard({ title, color, children, wide }) {
  return (
    <section
      style={{
        gridColumn: wide ? "1 / -1" : "auto",
        background: "#ffffff",
        border: "1px solid #e5e7eb",
        borderTop: `5px solid ${color}`,
        borderRadius: "8px",
        padding: "22px",
        minHeight: "150px",
      }}
    >
      <h3 style={{ color, fontWeight: 800, marginBottom: "14px" }}>
        {title}
      </h3>
      <div style={{ lineHeight: 1.7 }}>{children}</div>
    </section>
  );
}

function splitList(value) {
  return (value || "")
    .split(/[,|\n]/)
    .map((item) => item.trim().replace(/^[•\-*]\s*/, ""))
    .filter(Boolean);
}

export default BentoResume;
