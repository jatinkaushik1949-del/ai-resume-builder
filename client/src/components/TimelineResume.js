function TimelineResume({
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
      <div className="d-flex justify-content-between align-items-center gap-4">
        <div>
          <h1 style={{ color: primaryColor }}>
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

      <div style={{ marginTop: "32px" }}>
        <TimelineItem title="Professional Summary" color={primaryColor}>
          {form.generatedResume}
        </TimelineItem>
        <TimelineItem title="Education" color={primaryColor}>
          {form.education}
        </TimelineItem>
        <TimelineItem title="Skills" color={primaryColor}>
          {form.skills}
        </TimelineItem>
        <TimelineItem title="Experience" color={primaryColor}>
          {form.experience}
        </TimelineItem>
        <TimelineItem title="Projects" color={primaryColor}>
          {form.projects}
        </TimelineItem>
      </div>
    </div>
  );
}

function TimelineItem({ title, color, children }) {
  if (!children) return null;

  return (
    <section
      style={{
        borderLeft: `4px solid ${color}`,
        marginBottom: "24px",
        paddingLeft: "20px",
      }}
    >
      <h3 style={{ color }}>{title}</h3>
      <p style={{ whiteSpace: "pre-wrap", lineHeight: 1.7 }}>{children}</p>
    </section>
  );
}

export default TimelineResume;
