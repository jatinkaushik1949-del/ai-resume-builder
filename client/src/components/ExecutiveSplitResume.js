function ExecutiveSplitResume({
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
        width: "794px",
        minHeight: "1123px",
        margin: "0 auto",
        display: "grid",
        gridTemplateColumns: "38% 62%",
        background: backgroundColor,
        color: textColor,
        fontFamily: selectedFont,
      }}
    >
      <aside
        style={{
          background: "#f1eef8",
          padding: "42px 30px",
        }}
      >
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
                  ? "18px"
                  : "50%",
              display: "block",
              margin: "0 auto 34px",
            }}
          />
        )}

        <Panel title="Contact" color={primaryColor}>
          <p>{form.phone}</p>
          <p>{form.email}</p>
          <p>{form.address}</p>
          <LinkText value={form.linkedin} />
          <LinkText value={form.github} />
          <LinkText value={form.portfolio} />
        </Panel>

        <Panel title="Core Skills" color={primaryColor}>
          <ul style={{ paddingLeft: "20px", margin: 0 }}>
            {skills.map((skill) => (
              <li key={skill} style={{ marginBottom: "10px" }}>
                {skill}
              </li>
            ))}
          </ul>
        </Panel>
      </aside>

      <main style={{ padding: "52px 42px" }}>
        <h1
          style={{
            color: primaryColor,
            fontSize: "40px",
            fontWeight: 800,
            lineHeight: 1.1,
            marginBottom: "10px",
            textTransform: "uppercase",
          }}
        >
          {form.fullName || "Your Name"}
        </h1>

        {form.targetRole && (
          <h2
            style={{
              color: primaryColor,
              fontSize: "19px",
              fontWeight: 700,
              margin: "0 0 10px",
            }}
          >
            {form.targetRole}
          </h2>
        )}

        <div
          style={{
            width: "100%",
            height: "3px",
            background: primaryColor,
            margin: "22px 0",
          }}
        />

        <Section title="Profile" color={primaryColor}>
          {form.generatedResume ||
            "Generate AI resume content to show a professional profile."}
        </Section>

        <Section title="Professional Experience" color={primaryColor}>
          {form.experience}
        </Section>

        <Section title="Education" color={primaryColor}>
          {form.education}
        </Section>

        <Section title="Projects / Achievements" color={primaryColor}>
          {form.projects}
        </Section>
      </main>
    </div>
  );
}

function Panel({ title, color, children }) {
  return (
    <section style={{ marginBottom: "34px" }}>
      <h3
        style={{
          color,
          fontSize: "22px",
          fontWeight: 800,
          textTransform: "uppercase",
          marginBottom: "14px",
        }}
      >
        {title}
      </h3>
      <div style={{ lineHeight: 1.6, wordBreak: "break-word" }}>{children}</div>
    </section>
  );
}

function Section({ title, color, children }) {
  return (
    <section style={{ marginBottom: "26px" }}>
      <h3
        style={{
          color,
          fontSize: "22px",
          fontWeight: 800,
          textTransform: "uppercase",
          marginBottom: "12px",
        }}
      >
        {title}
      </h3>
      <p style={{ whiteSpace: "pre-wrap", lineHeight: 1.6 }}>
        {children || "Add details for this section."}
      </p>
    </section>
  );
}

function LinkText({ value }) {
  if (!value) return null;

  return (
    <p
      style={{
        color: "#42315f",
        fontWeight: 700,
        wordBreak: "break-word",
      }}
    >
      {value}
    </p>
  );
}

function splitList(value) {
  return (value || "")
    .split(/\n|;|,/)
    .map((item) => item.trim())
    .filter(Boolean);
}

export default ExecutiveSplitResume;
