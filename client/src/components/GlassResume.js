function GlassResume({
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
        padding: "40px",
      }}
    >
      <div
        style={{
          border: `1px solid ${primaryColor}`,
          borderRadius: "8px",
          padding: "36px",
          boxShadow: "0 16px 35px rgba(15, 23, 42, 0.12)",
          background: "rgba(255, 255, 255, 0.86)",
        }}
      >
        <div className="d-flex justify-content-between align-items-start gap-4">
          <div>
            <h1 style={{ color: primaryColor }}>
              {form.fullName || "Your Name"}
            </h1>
            <p className="mb-1">{form.email}</p>
            <p className="mb-1">{form.phone}</p>
            <p>{form.address}</p>
            <p style={{ wordBreak: "break-word", fontWeight: 600 }}>
              {[form.linkedin, form.github, form.portfolio].filter(Boolean).join(" | ")}
            </p>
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
                border: `4px solid ${primaryColor}`,
              }}
            />
          )}
        </div>

        <GlassBlock title="Summary" color={primaryColor}>
          {form.generatedResume}
        </GlassBlock>
        <GlassBlock title="Skills" color={primaryColor}>
          {form.skills}
        </GlassBlock>
        <GlassBlock title="Experience" color={primaryColor}>
          {form.experience}
        </GlassBlock>
        <GlassBlock title="Education" color={primaryColor}>
          {form.education}
        </GlassBlock>
        <GlassBlock title="Projects" color={primaryColor}>
          {form.projects}
        </GlassBlock>
      </div>
    </div>
  );
}

function GlassBlock({ title, color, children }) {
  if (!children) return null;

  return (
    <section style={{ marginTop: "24px" }}>
      <h3 style={{ color }}>{title}</h3>
      <p style={{ whiteSpace: "pre-wrap", lineHeight: 1.7 }}>{children}</p>
    </section>
  );
}

export default GlassResume;
