import type { Resume } from "../backend";

interface TemplateProps {
  resume: Resume;
}

export function ClassicTemplate({ resume }: TemplateProps) {
  const { personalInfo, summary, workExperience, education, skills } = resume;
  return (
    <div
      style={{
        fontFamily: "Georgia, 'Times New Roman', serif",
        maxWidth: "800px",
        margin: "0 auto",
        padding: "48px 56px",
        background: "#fff",
        color: "#1a1a1a",
        lineHeight: 1.6,
        fontSize: "14px",
      }}
    >
      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: "32px" }}>
        <h1
          style={{
            fontSize: "28px",
            fontWeight: 700,
            marginBottom: "8px",
            letterSpacing: "0.05em",
            textTransform: "uppercase",
          }}
        >
          {personalInfo.name}
        </h1>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "16px",
            fontSize: "13px",
            color: "#555",
            flexWrap: "wrap",
          }}
        >
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>{personalInfo.phone}</span>}
          {personalInfo.location && <span>{personalInfo.location}</span>}
          {personalInfo.website && <span>{personalInfo.website}</span>}
        </div>
      </div>

      <hr
        style={{
          border: "none",
          borderTop: "2px solid #1a1a1a",
          marginBottom: "24px",
        }}
      />

      {/* Summary */}
      {summary && (
        <section style={{ marginBottom: "24px" }}>
          <h2
            style={{
              fontSize: "14px",
              fontWeight: 700,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              marginBottom: "8px",
            }}
          >
            Professional Summary
          </h2>
          <hr
            style={{
              border: "none",
              borderTop: "1px solid #999",
              marginBottom: "12px",
            }}
          />
          <p style={{ color: "#333" }}>{summary}</p>
        </section>
      )}

      {/* Work Experience */}
      {workExperience.length > 0 && (
        <section style={{ marginBottom: "24px" }}>
          <h2
            style={{
              fontSize: "14px",
              fontWeight: 700,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              marginBottom: "8px",
            }}
          >
            Work Experience
          </h2>
          <hr
            style={{
              border: "none",
              borderTop: "1px solid #999",
              marginBottom: "12px",
            }}
          />
          {workExperience.map((exp, i) => (
            <div
              key={`${exp.company}-${exp.title}-${i}`}
              style={{ marginBottom: "16px" }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                }}
              >
                <div>
                  <strong style={{ fontSize: "15px" }}>{exp.title}</strong>
                  <span style={{ color: "#555" }}> — {exp.company}</span>
                </div>
                <span
                  style={{
                    color: "#777",
                    fontSize: "13px",
                    whiteSpace: "nowrap",
                    marginLeft: "16px",
                  }}
                >
                  {exp.startDate} – {exp.endDate || "Present"}
                </span>
              </div>
              {exp.description && (
                <p style={{ marginTop: "6px", color: "#444" }}>
                  {exp.description}
                </p>
              )}
            </div>
          ))}
        </section>
      )}

      {/* Education */}
      {education.length > 0 && (
        <section style={{ marginBottom: "24px" }}>
          <h2
            style={{
              fontSize: "14px",
              fontWeight: 700,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              marginBottom: "8px",
            }}
          >
            Education
          </h2>
          <hr
            style={{
              border: "none",
              borderTop: "1px solid #999",
              marginBottom: "12px",
            }}
          />
          {education.map((edu, i) => (
            <div
              key={`${edu.school}-${edu.degree}-${i}`}
              style={{ marginBottom: "12px" }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                }}
              >
                <div>
                  <strong>{edu.degree}</strong>
                  <span style={{ color: "#555" }}> — {edu.school}</span>
                </div>
                <span style={{ color: "#777", fontSize: "13px" }}>
                  {edu.startDate} – {edu.endDate}
                </span>
              </div>
              {edu.description && (
                <p
                  style={{ marginTop: "4px", color: "#444", fontSize: "13px" }}
                >
                  {edu.description}
                </p>
              )}
            </div>
          ))}
        </section>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <section>
          <h2
            style={{
              fontSize: "14px",
              fontWeight: 700,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              marginBottom: "8px",
            }}
          >
            Skills
          </h2>
          <hr
            style={{
              border: "none",
              borderTop: "1px solid #999",
              marginBottom: "12px",
            }}
          />
          <p style={{ color: "#333" }}>{skills.join(" • ")}</p>
        </section>
      )}
    </div>
  );
}

export function ModernTemplate({ resume }: TemplateProps) {
  const { personalInfo, summary, workExperience, education, skills } = resume;
  return (
    <div
      style={{
        fontFamily: "'Segoe UI', Arial, sans-serif",
        maxWidth: "800px",
        margin: "0 auto",
        background: "#fff",
        display: "flex",
        minHeight: "1000px",
        fontSize: "13px",
      }}
    >
      {/* Left Sidebar */}
      <div
        style={{
          width: "260px",
          flexShrink: 0,
          background: "#1e3a5f",
          color: "#e8f0fe",
          padding: "40px 28px",
        }}
      >
        <div style={{ marginBottom: "32px" }}>
          <h1
            style={{
              fontSize: "22px",
              fontWeight: 700,
              color: "#fff",
              marginBottom: "4px",
              lineHeight: 1.3,
            }}
          >
            {personalInfo.name}
          </h1>
          <div
            style={{
              height: "3px",
              width: "40px",
              background: "#4a9eff",
              margin: "8px 0 16px",
            }}
          />
          {personalInfo.email && (
            <div
              style={{ marginBottom: "6px", fontSize: "12px", opacity: 0.85 }}
            >
              <span style={{ color: "#4a9eff", marginRight: "6px" }}>✉</span>
              {personalInfo.email}
            </div>
          )}
          {personalInfo.phone && (
            <div
              style={{ marginBottom: "6px", fontSize: "12px", opacity: 0.85 }}
            >
              <span style={{ color: "#4a9eff", marginRight: "6px" }}>✆</span>
              {personalInfo.phone}
            </div>
          )}
          {personalInfo.location && (
            <div
              style={{ marginBottom: "6px", fontSize: "12px", opacity: 0.85 }}
            >
              <span style={{ color: "#4a9eff", marginRight: "6px" }}>⌖</span>
              {personalInfo.location}
            </div>
          )}
          {personalInfo.website && (
            <div
              style={{ marginBottom: "6px", fontSize: "12px", opacity: 0.85 }}
            >
              <span style={{ color: "#4a9eff", marginRight: "6px" }}>⬡</span>
              {personalInfo.website}
            </div>
          )}
        </div>

        {skills.length > 0 && (
          <div style={{ marginBottom: "28px" }}>
            <h3
              style={{
                fontSize: "11px",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "#4a9eff",
                fontWeight: 600,
                marginBottom: "12px",
              }}
            >
              Skills
            </h3>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
              {skills.map((skill) => (
                <span
                  key={skill}
                  style={{
                    background: "rgba(74,158,255,0.15)",
                    border: "1px solid rgba(74,158,255,0.3)",
                    padding: "3px 8px",
                    borderRadius: "4px",
                    fontSize: "11px",
                    color: "#cde4ff",
                  }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}

        {summary && (
          <div>
            <h3
              style={{
                fontSize: "11px",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "#4a9eff",
                fontWeight: 600,
                marginBottom: "10px",
              }}
            >
              About
            </h3>
            <p style={{ fontSize: "12px", lineHeight: 1.7, opacity: 0.85 }}>
              {summary}
            </p>
          </div>
        )}
      </div>

      {/* Right Main */}
      <div style={{ flex: 1, padding: "40px 36px" }}>
        {workExperience.length > 0 && (
          <section style={{ marginBottom: "28px" }}>
            <h2
              style={{
                fontSize: "16px",
                fontWeight: 700,
                color: "#1e3a5f",
                marginBottom: "16px",
                paddingBottom: "8px",
                borderBottom: "2px solid #4a9eff",
              }}
            >
              Experience
            </h2>
            {workExperience.map((exp, i) => (
              <div
                key={`${exp.company}-${exp.title}-${i}`}
                style={{
                  marginBottom: "20px",
                  paddingLeft: "16px",
                  borderLeft: "3px solid #e2e8f0",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: "4px",
                  }}
                >
                  <strong style={{ fontSize: "14px", color: "#1e3a5f" }}>
                    {exp.title}
                  </strong>
                  <span style={{ fontSize: "12px", color: "#64748b" }}>
                    {exp.startDate} – {exp.endDate || "Present"}
                  </span>
                </div>
                <div
                  style={{
                    color: "#4a9eff",
                    fontSize: "13px",
                    marginBottom: "6px",
                    fontWeight: 500,
                  }}
                >
                  {exp.company}
                </div>
                {exp.description && (
                  <p style={{ color: "#475569", lineHeight: 1.6 }}>
                    {exp.description}
                  </p>
                )}
              </div>
            ))}
          </section>
        )}

        {education.length > 0 && (
          <section>
            <h2
              style={{
                fontSize: "16px",
                fontWeight: 700,
                color: "#1e3a5f",
                marginBottom: "16px",
                paddingBottom: "8px",
                borderBottom: "2px solid #4a9eff",
              }}
            >
              Education
            </h2>
            {education.map((edu, i) => (
              <div
                key={`${edu.school}-${edu.degree}-${i}`}
                style={{
                  marginBottom: "16px",
                  paddingLeft: "16px",
                  borderLeft: "3px solid #e2e8f0",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: "4px",
                  }}
                >
                  <strong style={{ fontSize: "14px", color: "#1e3a5f" }}>
                    {edu.degree}
                  </strong>
                  <span style={{ fontSize: "12px", color: "#64748b" }}>
                    {edu.startDate} – {edu.endDate}
                  </span>
                </div>
                <div
                  style={{
                    color: "#4a9eff",
                    fontSize: "13px",
                    fontWeight: 500,
                  }}
                >
                  {edu.school}
                </div>
                {edu.description && (
                  <p
                    style={{
                      color: "#475569",
                      fontSize: "12px",
                      marginTop: "4px",
                    }}
                  >
                    {edu.description}
                  </p>
                )}
              </div>
            ))}
          </section>
        )}
      </div>
    </div>
  );
}

export function MinimalTemplate({ resume }: TemplateProps) {
  const { personalInfo, summary, workExperience, education, skills } = resume;
  return (
    <div
      style={{
        fontFamily: "'Helvetica Neue', Arial, sans-serif",
        maxWidth: "720px",
        margin: "0 auto",
        padding: "56px 64px",
        background: "#fff",
        color: "#1a1a1a",
        fontSize: "13px",
        lineHeight: 1.7,
      }}
    >
      <div style={{ marginBottom: "40px" }}>
        <h1
          style={{
            fontSize: "36px",
            fontWeight: 300,
            letterSpacing: "-0.02em",
            marginBottom: "12px",
            color: "#111",
          }}
        >
          {personalInfo.name}
        </h1>
        <div
          style={{
            display: "flex",
            gap: "24px",
            fontSize: "12px",
            color: "#666",
            flexWrap: "wrap",
          }}
        >
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>{personalInfo.phone}</span>}
          {personalInfo.location && <span>{personalInfo.location}</span>}
          {personalInfo.website && <span>{personalInfo.website}</span>}
        </div>
      </div>

      {summary && (
        <section style={{ marginBottom: "32px" }}>
          <div style={{ borderTop: "1px solid #e5e5e5", paddingTop: "24px" }}>
            <p style={{ color: "#444", fontSize: "14px", maxWidth: "560px" }}>
              {summary}
            </p>
          </div>
        </section>
      )}

      {workExperience.length > 0 && (
        <section style={{ marginBottom: "32px" }}>
          <div style={{ borderTop: "1px solid #e5e5e5", paddingTop: "24px" }}>
            <h2
              style={{
                fontSize: "11px",
                fontWeight: 600,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "#999",
                marginBottom: "20px",
              }}
            >
              Experience
            </h2>
            {workExperience.map((exp, i) => (
              <div
                key={`${exp.company}-${exp.title}-${i}`}
                style={{ display: "flex", gap: "24px", marginBottom: "20px" }}
              >
                <div
                  style={{
                    width: "120px",
                    flexShrink: 0,
                    fontSize: "12px",
                    color: "#888",
                    paddingTop: "2px",
                  }}
                >
                  {exp.startDate}
                  <br />
                  {exp.endDate || "Present"}
                </div>
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      fontWeight: 600,
                      color: "#111",
                      marginBottom: "2px",
                    }}
                  >
                    {exp.title}
                  </div>
                  <div style={{ color: "#666", marginBottom: "6px" }}>
                    {exp.company}
                  </div>
                  {exp.description && (
                    <p style={{ color: "#555", fontSize: "13px" }}>
                      {exp.description}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {education.length > 0 && (
        <section style={{ marginBottom: "32px" }}>
          <div style={{ borderTop: "1px solid #e5e5e5", paddingTop: "24px" }}>
            <h2
              style={{
                fontSize: "11px",
                fontWeight: 600,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "#999",
                marginBottom: "20px",
              }}
            >
              Education
            </h2>
            {education.map((edu, i) => (
              <div
                key={`${edu.school}-${edu.degree}-${i}`}
                style={{ display: "flex", gap: "24px", marginBottom: "16px" }}
              >
                <div
                  style={{
                    width: "120px",
                    flexShrink: 0,
                    fontSize: "12px",
                    color: "#888",
                    paddingTop: "2px",
                  }}
                >
                  {edu.startDate}
                  <br />
                  {edu.endDate}
                </div>
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      fontWeight: 600,
                      color: "#111",
                      marginBottom: "2px",
                    }}
                  >
                    {edu.degree}
                  </div>
                  <div style={{ color: "#666" }}>{edu.school}</div>
                  {edu.description && (
                    <p
                      style={{
                        color: "#555",
                        fontSize: "12px",
                        marginTop: "4px",
                      }}
                    >
                      {edu.description}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {skills.length > 0 && (
        <section>
          <div style={{ borderTop: "1px solid #e5e5e5", paddingTop: "24px" }}>
            <h2
              style={{
                fontSize: "11px",
                fontWeight: 600,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "#999",
                marginBottom: "12px",
              }}
            >
              Skills
            </h2>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              {skills.map((skill) => (
                <span
                  key={skill}
                  style={{
                    padding: "4px 12px",
                    border: "1px solid #ddd",
                    borderRadius: "100px",
                    fontSize: "12px",
                    color: "#444",
                  }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

export function ResumeRenderer({ resume }: { resume: Resume }) {
  switch (resume.template) {
    case "modern":
      return <ModernTemplate resume={resume} />;
    case "minimal":
      return <MinimalTemplate resume={resume} />;
    default:
      return <ClassicTemplate resume={resume} />;
  }
}
