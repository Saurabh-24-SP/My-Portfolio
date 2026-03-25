import { motion } from "framer-motion";
import { education } from "../data/portfolioData";

const statusConfig = {
  Current:   { bg: "rgba(0,212,170,0.12)", border: "rgba(0,212,170,0.35)", text: "var(--primary)", dot: true },
  Completed: { bg: "rgba(255,255,255,0.05)", border: "var(--border)", text: "var(--muted)", dot: false },
};

export default function Education() {
  return (
    <section id="education">
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <p className="sec-label">My Journey</p>
        <h2 className="sec-title">Education <span>Timeline</span></h2>
      </motion.div>

      {/* Timeline container */}
      <div style={{
        maxWidth: "740px",
        margin: "0 auto",
        position: "relative",
        paddingLeft: "32px",
      }}>
        {/* Vertical line */}
        <div style={{
          position: "absolute",
          left: "7px",
          top: "8px",
          bottom: "8px",
          width: "2px",
          background: "linear-gradient(to bottom, var(--primary), rgba(0,212,170,0.08))",
          borderRadius: "2px",
        }} />

        {education.map((edu, i) => {
          const c = statusConfig[edu.status] || statusConfig.Completed;
          return (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
              style={{
                position: "relative",
                paddingBottom: i < education.length - 1 ? "2rem" : 0,
              }}
            >
              {/* Dot on the line */}
              <div style={{
                position: "absolute",
                left: "-28px",
                top: "18px",
                width: "14px",
                height: "14px",
                borderRadius: "50%",
                border: "2.5px solid var(--primary)",
                background: c.dot ? "var(--primary)" : "var(--bg)",
                boxShadow: c.dot ? "var(--neon)" : "none",
                zIndex: 1,
              }} />

              {/* Card */}
              <motion.div
                whileHover={{ x: 4 }}
                style={{
                  background: "var(--glass)",
                  border: "1px solid var(--border)",
                  borderRadius: "16px",
                  padding: "1.4rem 1.6rem",
                  backdropFilter: "blur(16px)",
                  transition: "border-color 0.2s, box-shadow 0.2s",
                  cursor: "default",
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = "var(--border2)";
                  e.currentTarget.style.boxShadow = "var(--neon)";
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = "var(--border)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                {/* Top row: degree + status badge + year */}
                <div style={{
                  display: "flex", alignItems: "flex-start",
                  justifyContent: "space-between", gap: "1rem",
                  flexWrap: "wrap", marginBottom: "0.6rem",
                }}>
                  <div style={{ flex: 1 }}>
                    <h3 style={{
                      fontFamily: "'Poppins', 'Inter', sans-serif",
                      fontSize: "1rem", fontWeight: 700,
                      color: "var(--text)", lineHeight: 1.3,
                      marginBottom: "0.4rem",
                    }}>
                      {edu.degree}
                    </h3>
                    <div style={{
                      fontSize: "0.84rem", color: "var(--primary)",
                      fontWeight: 600, marginBottom: "0.25rem",
                    }}>
                      {edu.school}
                    </div>
                    {edu.field && (
                      <div style={{ fontSize: "0.76rem", color: "var(--muted)" }}>
                        📚 {edu.field}
                      </div>
                    )}
                  </div>

                  {/* Right column: status + year + grade */}
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "0.5rem", flexShrink: 0 }}>
                    <span style={{
                      padding: "0.2rem 0.8rem", borderRadius: "100px",
                      fontSize: "0.68rem", fontWeight: 700,
                      background: c.bg, color: c.text,
                      border: `1px solid ${c.border}`,
                      fontFamily: "'Inter', sans-serif",
                    }}>
                      {edu.status}
                    </span>
                    <span style={{
                      fontSize: "0.73rem", color: "var(--muted)",
                      fontFamily: "'Inter', sans-serif",
                    }}>
                      📅 {edu.startYear} – {edu.endYear}
                    </span>
                    {edu.grade && edu.grade !== "Pursuing" && (
                      <span style={{
                        display: "inline-flex", alignItems: "center", gap: "4px",
                        background: "rgba(0,212,170,0.08)",
                        border: "1px solid rgba(0,212,170,0.2)",
                        borderRadius: "8px", padding: "0.22rem 0.65rem",
                        fontSize: "0.73rem", fontWeight: 700, color: "var(--text)",
                        fontFamily: "'Inter', sans-serif",
                      }}>
                        ⭐ {edu.grade}
                      </span>
                    )}
                  </div>
                </div>

                {/* Description */}
                {edu.desc && (
                  <p style={{
                    fontSize: "0.8rem", color: "var(--muted)",
                    lineHeight: 1.75, marginTop: "0.5rem",
                    fontFamily: "'Inter', sans-serif",
                  }}>
                    {edu.desc}
                  </p>
                )}
              </motion.div>
            </motion.div>
          );
        })}
      </div>

      <style>{`
        @media (max-width: 600px) {
          #education > div:last-child {
            padding-left: 24px !important;
          }
          #education > div:last-child > div > div:first-child {
            left: -22px !important;
            width: 11px !important;
            height: 11px !important;
          }
          #education > div:last-child > div > div:last-child > div {
            flex-direction: column !important;
            align-items: flex-start !important;
          }
          #education > div:last-child > div > div:last-child > div > div:last-child {
            align-items: flex-start !important;
          }
        }
      `}</style>
    </section>
  );
}