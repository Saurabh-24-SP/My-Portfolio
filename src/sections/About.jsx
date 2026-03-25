import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { personalInfo, education } from "../data/portfolioData";
import { FaGithub, FaLinkedin, FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaInstagram, FaDownload } from "react-icons/fa";


const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.6, ease: [0.4, 0, 0.2, 1] } }),
};

function Counter({ target, suffix = "", duration = 2000 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
}

const traits = [
  { icon: "🧩", title: "Problem Solver", desc: "Love breaking complex problems into elegant, efficient solutions." },
  { icon: "⚡", title: "Fast Learner", desc: "Quick to adapt to new technologies, frameworks, and methodologies." },
  { icon: "🤝", title: "Team Player", desc: "Collaborative mindset with strong communication and ownership." },
];

const stats = [
  { value: 1, suffix: "+", label: "Projects Built" },
  { value: 10, suffix: "+", label: "Skills Mastered" },
  { value: 1, suffix: "yr+", label: "Learning Journey" },
];

export default function About() {
  const contactItems = [
    { icon: <FaEnvelope />, label: "Email", val: personalInfo.email, color: "#e74c3c", href: `mailto:${personalInfo.email}` },
    { icon: <FaPhoneAlt size={14} />, label: "Phone", val: personalInfo.phone, color: "var(--primary)", href: `tel:${personalInfo.phone}` },
    { icon: <FaMapMarkerAlt />, label: "Location", val: personalInfo.location, color: "#3b82f6", href: null },
  ];

  return (
    <section id="about" style={{ padding: "6rem 6vw" }}>

      {/* Header */}
      <motion.div className="section-header"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}>
        <p className="sec-label">About Me</p>
        <h2 className="sec-title">Know Who I <span>Am</span></h2>
      </motion.div>

      {/* Stats Row */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        style={{
          display: "flex", justifyContent: "center", gap: "2rem",
          flexWrap: "wrap", marginBottom: "5rem",
        }}>
        {stats.map((s, i) => (
          <motion.div
            key={i}
            whileHover={{ y: -4, scale: 1.03 }}
            style={{
              background: "var(--glass)", border: "1px solid var(--border)",
              borderRadius: "20px", padding: "1.8rem 2.8rem",
              textAlign: "center", backdropFilter: "blur(20px)",
              transition: "var(--transition)", minWidth: "140px",
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--border2)"; e.currentTarget.style.boxShadow = "var(--neon)"; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.boxShadow = "none"; }}
          >
            <div style={{
              fontFamily: "'Poppins', 'Inter', sans-serif", fontSize: "2.4rem", fontWeight: 800,
              background: "linear-gradient(135deg, var(--primary), var(--primary3))",
              WebkitBackgroundClip: "text", backgroundClip: "text",
              WebkitTextFillColor: "transparent",
              lineHeight: 1.1, marginBottom: "0.4rem",
            }}>
              <Counter target={s.value} suffix={s.suffix} />
            </div>
            <div style={{ fontSize: "0.8rem", color: "var(--muted)", fontWeight: 500, letterSpacing: "0.5px" }}>
              {s.label}
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Main Grid */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "minmax(280px, 340px) 1fr",
        gap: "4rem", alignItems: "start",
      }} className="about-grid">

        {/* LEFT — Image */}
        <motion.div
          variants={fadeUp} custom={0}
          initial="hidden" whileInView="show" viewport={{ once: true }}
        >
          <div style={{ position: "relative", borderRadius: "24px", overflow: "hidden", boxShadow: "var(--shadow)" }}>
            <div style={{ position: "relative" }}>
              {personalInfo.profileImage ? (
                <img src={personalInfo.profileImage} alt="Profile"
                  style={{ width: "100%", height: "400px", objectFit: "cover", objectPosition: "top", display: "block" }}
                  onError={e => e.target.style.display = "none"}
                />
              ) : (
                <div style={{
                  width: "100%", height: "400px",
                  background: "linear-gradient(135deg, var(--bg3), var(--bg2))",
                  display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "0.5rem",
                }}>
                  <span style={{ fontSize: "4rem", opacity: 0.3 }}>👤</span>
                  <p style={{ fontSize: "0.82rem", color: "var(--primary)", fontWeight: 600 }}>Add your photo</p>
                </div>
              )}
              {/* Overlay gradient */}
              <div style={{
                position: "absolute", bottom: 0, left: 0, right: 0, height: "50%",
                background: "linear-gradient(to top, rgba(3,7,18,0.7), transparent)",
                pointerEvents: "none",
              }} />
            </div>
            {/* Available badge */}
            <div style={{
              position: "absolute", top: "16px", right: "16px",
              display: "flex", alignItems: "center", gap: "7px",
              background: "linear-gradient(135deg, var(--primary), var(--primary3))",
              color: "#030712", padding: "0.42rem 1rem",
              borderRadius: "100px", fontSize: "0.73rem", fontWeight: 700,
              boxShadow: "var(--neon)",
            }}>
              <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#030712", animation: "pulse 2s infinite" }} />
              Available for Hire
            </div>
          </div>

          {/* Social links under image */}
          <div style={{ display: "flex", gap: "0.8rem", marginTop: "1.4rem", flexWrap: "wrap" }}>
            <a href={personalInfo.github} target="_blank" rel="noreferrer" className="btn-primary" style={{ flex: 1, justifyContent: "center", minWidth: "110px" }}>
              <FaGithub /> GitHub
            </a>
            <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="btn-outline" style={{ flex: 1, justifyContent: "center", minWidth: "110px" }}>
              <FaLinkedin /> LinkedIn
            </a>
            {personalInfo.resumeUrl ? (
              <a
                href={personalInfo.resumeUrl}
                download
                className="btn-outline"
                style={{ flex: 1, justifyContent: "center", display: "inline-flex", alignItems: "center", gap: "7px", minWidth: "120px" }}
              >
                <FaDownload size={13} /> Resume
              </a>
            ) : (
              <a
                href="#"
                className="btn-outline"
                style={{ flex: 1, justifyContent: "center", display: "inline-flex", alignItems: "center", gap: "7px", minWidth: "120px", opacity: 0.5, cursor: "not-allowed", pointerEvents: "none" }}
                title="Set resumeUrl in portfolioData.js to enable"
              >
                <FaDownload size={13} /> Resume
              </a>
            )}
          </div>
        </motion.div>

        {/* RIGHT */}
        <motion.div
          variants={fadeUp} custom={1}
          initial="hidden" whileInView="show" viewport={{ once: true }}
          style={{ display: "flex", flexDirection: "column", gap: "2.4rem" }}
        >
          {/* Bio */}
          <div>
            <h3 style={{ fontSize: "1rem", fontWeight: 700, color: "var(--primary)", marginBottom: "0.9rem", textTransform: "uppercase", letterSpacing: "2px" }}>
              Who I Am
            </h3>
            <p style={{ fontSize: "0.97rem", color: "var(--muted)", lineHeight: 1.95 }}>
              {personalInfo.bio}
            </p>
          </div>

          {/* Trait Cards */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1rem" }}>
            {traits.map((t, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -5 }}
                style={{
                  background: "var(--glass)", border: "1px solid var(--border)",
                  borderRadius: "16px", padding: "1.4rem 1rem",
                  textAlign: "center", backdropFilter: "blur(16px)",
                  cursor: "default", transition: "var(--transition)",
                }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--border2)"; e.currentTarget.style.boxShadow = "var(--neon)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.boxShadow = "none"; }}
              >
                <span style={{ fontSize: "1.8rem", display: "block", marginBottom: "0.6rem" }}>{t.icon}</span>
                <div style={{ fontSize: "0.82rem", fontWeight: 700, color: "var(--text)", marginBottom: "0.4rem" }}>{t.title}</div>
                <div style={{ fontSize: "0.72rem", color: "var(--muted)", lineHeight: 1.6 }}>{t.desc}</div>
              </motion.div>
            ))}
          </div>

          {/* Education Timeline */}
          <div>
            <h3 style={{ fontSize: "0.85rem", fontWeight: 700, color: "var(--text)", marginBottom: "1.2rem", textTransform: "uppercase", letterSpacing: "2px" }}>
              🎓 Education Journey
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "0", position: "relative", paddingLeft: "24px" }}>
              <div style={{
                position: "absolute", left: "6px", top: "8px", bottom: "8px",
                width: "2px", background: "linear-gradient(to bottom, var(--primary), transparent)",
                borderRadius: "2px",
              }} />
              {education.map((edu, i) => (
                <motion.div
                  key={edu.id}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  style={{
                    position: "relative", paddingBottom: i < education.length - 1 ? "1.4rem" : 0,
                  }}
                >
                  {/* Timeline dot */}
                  <div style={{
                    position: "absolute", left: "-22px", top: "6px",
                    width: "12px", height: "12px", borderRadius: "50%",
                    border: "2px solid var(--primary)",
                    background: edu.status === "Current" ? "var(--primary)" : "var(--bg)",
                    boxShadow: edu.status === "Current" ? "var(--neon)" : "none",
                    flexShrink: 0,
                  }} />
                  <div style={{
                    background: "var(--glass)", border: "1px solid var(--border)",
                    borderRadius: "12px", padding: "1rem 1.2rem",
                    transition: "var(--transition)",
                  }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--border2)"; e.currentTarget.style.transform = "translateX(4px)"; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.transform = "translateX(0)"; }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "0.7rem", flexWrap: "wrap", marginBottom: "0.3rem" }}>
                      <span style={{ fontSize: "0.88rem", fontWeight: 700, color: "var(--text)" }}>{edu.degree}</span>
                      <span style={{
                        padding: "0.14rem 0.6rem", borderRadius: "100px", fontSize: "0.66rem", fontWeight: 700,
                        background: edu.status === "Current" ? "rgba(0,212,170,0.14)" : "rgba(255,255,255,0.05)",
                        color: edu.status === "Current" ? "var(--primary)" : "var(--muted)",
                        border: `1px solid ${edu.status === "Current" ? "rgba(0,212,170,0.3)" : "var(--border)"}`,
                      }}>{edu.status}</span>
                    </div>
                    <div style={{ fontSize: "0.8rem", color: "var(--primary)", fontWeight: 500, marginBottom: "0.25rem" }}>{edu.school}</div>
                    <div style={{ fontSize: "0.74rem", color: "var(--muted)" }}>
                      {edu.startYear} – {edu.endYear}
                      {edu.grade && edu.grade !== "Pursuing" && <span style={{ marginLeft: "1rem" }}>⭐ {edu.grade}</span>}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div style={{ display: "flex", flexDirection: "column", gap: "0.7rem" }}>
            {contactItems.map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ x: 6 }}
                style={{
                  display: "flex", alignItems: "center", gap: "1rem",
                  padding: "0.9rem 1.2rem", borderRadius: "12px",
                  border: "1px solid var(--border)", background: "var(--glass)",
                  backdropFilter: "blur(16px)", transition: "var(--transition)",
                  cursor: item.href ? "pointer" : "default",
                }}
                onClick={() => item.href && window.open(item.href)}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--border2)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border)"; }}
              >
                <div style={{
                  width: "40px", height: "40px", borderRadius: "10px",
                  background: item.color, display: "flex", alignItems: "center",
                  justifyContent: "center", color: "#fff", fontSize: "0.9rem", flexShrink: 0,
                  opacity: 0.9,
                }}>{item.icon}</div>
                <div>
                  <div style={{ fontSize: "0.67rem", color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "2px" }}>{item.label}</div>
                  <div style={{ fontSize: "0.85rem", fontWeight: 600, color: "var(--text)" }}>{item.val}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .about-grid {
            grid-template-columns: 1fr !important;
          }
          .about-grid > div:first-child {
            max-width: 320px !important;
            margin: 0 auto !important;
          }
          .about-grid > div:first-child > div > div > img,
          .about-grid > div:first-child > div > div > div {
            height: 300px !important;
          }
        }
        @media (max-width: 600px) {
          .about-grid > div:last-child > div:nth-child(3) {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}