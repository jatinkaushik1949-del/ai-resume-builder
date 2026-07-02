function MinimalResume({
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
  return (
    <div
      style={{
        background: backgroundColor,
        color: textColor,
        fontFamily: selectedFont,
        minHeight: "100vh",
        padding: "44px",
      }}
    >
      <div className="d-flex justify-content-between align-items-start gap-4">
        <div>
          <h1 style={{ color: primaryColor, fontWeight: 700 }}>
            {form.fullName || "Your Name"}
          </h1>

          <p className="mb-1">{form.email}</p>
          <p className="mb-1">{form.phone}</p>
          <p>{form.address}</p>
          <LinkRow value={form.linkedin} />
          <LinkRow value={form.github} />
          <LinkRow value={form.portfolio} />
        </div>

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
              border: `3px solid ${primaryColor}`,
            }}
          />
        )}
      </div>

      <hr style={{ borderTop: `2px solid ${primaryColor}` }} />

      <Section title="Summary" color={primaryColor}>
        {form.generatedResume}
      </Section>
      <Section title="Education" color={primaryColor}>
        {form.education}
      </Section>
      <Section title="Skills" color={primaryColor}>
        {form.skills}
      </Section>
      <Section title="Experience" color={primaryColor}>
        {form.experience}
      </Section>
      <Section title="Projects" color={primaryColor}>
        {form.projects}
      </Section>
    </div>
  );
}

function Section({ title, color, children }) {
  if (!children) return null;

  return (
    <section style={{ marginTop: "24px" }}>
      <h3 style={{ color, fontSize: "20px", fontWeight: 700 }}>
        {title}
      </h3>
      <p style={{ whiteSpace: "pre-wrap", lineHeight: 1.7 }}>
        {children}
      </p>
    </section>
  );
}

export default MinimalResume;

function LinkRow({ value }) {
  if (!value) return null;

  return (
    <p
      className="mb-1"
      style={{
        color: "#374151",
        fontWeight: 600,
        wordBreak: "break-word",
      }}
    >
      {value}
    </p>
  );
}
