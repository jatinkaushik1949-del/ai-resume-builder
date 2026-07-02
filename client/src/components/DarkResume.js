function DarkResume({
  form,
  photo,
  primaryColor,
  selectedFont,
  photoSize,
  photoFit,
  photoShape,
}) {
  return (
    <div
      style={{
        background: "#111827",
        color: "#f9fafb",
        fontFamily: selectedFont,
        minHeight: "100vh",
        padding: "44px",
      }}
    >
      <div className="d-flex justify-content-between align-items-center gap-4">
        <div>
          <h1 style={{ color: primaryColor, fontWeight: 800 }}>
            {form.fullName || "Your Name"}
          </h1>
          <p>{[form.email, form.phone, form.address].filter(Boolean).join(" | ")}</p>
          <p style={{ wordBreak: "break-word" }}>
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

      <DarkSection title="AI Summary" color={primaryColor}>
        {form.generatedResume}
      </DarkSection>
      <DarkSection title="Skills" color={primaryColor}>
        {form.skills}
      </DarkSection>
      <DarkSection title="Experience" color={primaryColor}>
        {form.experience}
      </DarkSection>
      <DarkSection title="Education" color={primaryColor}>
        {form.education}
      </DarkSection>
      <DarkSection title="Projects" color={primaryColor}>
        {form.projects}
      </DarkSection>
    </div>
  );
}

function DarkSection({ title, color, children }) {
  if (!children) return null;

  return (
    <section
      style={{
        borderTop: "1px solid #374151",
        marginTop: "26px",
        paddingTop: "18px",
      }}
    >
      <h3 style={{ color }}>{title}</h3>
      <p style={{ whiteSpace: "pre-wrap", lineHeight: 1.7 }}>{children}</p>
    </section>
  );
}

export default DarkResume;
