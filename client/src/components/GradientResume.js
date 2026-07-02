function GradientResume({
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
        background: `linear-gradient(135deg, ${primaryColor}, ${backgroundColor})`,
        color: textColor,
        fontFamily: selectedFont,
        minHeight: "100vh",
        padding: "36px",
      }}
    >
      <div
        style={{
          background: "rgba(255,255,255,0.92)",
          borderRadius: "8px",
          padding: "36px",
        }}
      >
        <div className="d-flex align-items-center gap-4">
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

          <div>
            <h1 style={{ color: primaryColor }}>
              {form.fullName || "Your Name"}
            </h1>
            <p>{[form.email, form.phone, form.address].filter(Boolean).join(" | ")}</p>
            <p style={{ wordBreak: "break-word" }}>
              {[form.linkedin, form.github, form.portfolio].filter(Boolean).join(" | ")}
            </p>
          </div>
        </div>

        <ResumeBlock title="Profile" color={primaryColor}>
          {form.generatedResume}
        </ResumeBlock>
        <ResumeBlock title="Education" color={primaryColor}>
          {form.education}
        </ResumeBlock>
        <ResumeBlock title="Skills" color={primaryColor}>
          {form.skills}
        </ResumeBlock>
        <ResumeBlock title="Experience" color={primaryColor}>
          {form.experience}
        </ResumeBlock>
        <ResumeBlock title="Projects" color={primaryColor}>
          {form.projects}
        </ResumeBlock>
      </div>
    </div>
  );
}

function ResumeBlock({ title, color, children }) {
  if (!children) return null;

  return (
    <section style={{ marginTop: "24px" }}>
      <h3 style={{ color }}>{title}</h3>
      <p style={{ whiteSpace: "pre-wrap", lineHeight: 1.7 }}>{children}</p>
    </section>
  );
}

export default GradientResume;
