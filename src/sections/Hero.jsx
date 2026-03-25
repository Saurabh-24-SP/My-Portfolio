import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  FaGithub, FaLinkedin, FaInstagram, FaEnvelope,
  FaDownload, FaArrowRight, FaPhoneAlt,
} from "react-icons/fa";
import { personalInfo } from "../data/portfolioData";

const roles = [
  "MERN Stack Developer",
  "Full Stack Developer",
  "React.js Developer",

];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.11, duration: 0.6, ease: [0.4, 0, 0.2, 1] },
  }),
};

const scrollTo = (id) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
};

export default function Hero() {
  const [displayed, setDisplayed] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = roles[roleIndex];
    let timeout;
    if (!deleting && displayed.length < word.length) {
      timeout = setTimeout(() => setDisplayed(word.slice(0, displayed.length + 1)), 80);
    } else if (!deleting && displayed.length === word.length) {
      timeout = setTimeout(() => setDeleting(true), 1800);
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 45);
    } else {
      setDeleting(false);
      setRoleIndex((roleIndex + 1) % roles.length);
    }
    return () => clearTimeout(timeout);
  }, [displayed, deleting, roleIndex]);

  const socials = [
    { icon: <FaGithub size={17} />, href: personalInfo.github, label: "GitHub" },
    { icon: <FaLinkedin size={17} />, href: personalInfo.linkedin, label: "LinkedIn" },
    { icon: <FaInstagram size={17} />, href: personalInfo.instagram || "https://instagram.com", label: "Instagram" },
    { icon: <FaEnvelope size={17} />, href: `mailto:${personalInfo.email}`, label: "Email" },
  ];

  const badgesLeft = [
    { text: "⚛️ React", delay: 0 },
    { text: "⚡ Express", delay: 0.6 },
  ];
  const badgesRight = [
    { text: "🟢 Node.js", delay: 0.5 },
    { text: "🍃 MongoDB", delay: 1 },
  ];

  return (
    <section
      id="home"
      style={{
        minHeight: "100vh",
        display: "flex", alignItems: "center",
        padding: "6rem 6vw 3rem",
        width: "100%",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background glow blobs */}
      <div style={{
        position: "absolute", top: "18%", right: "8%",
        width: "400px", height: "400px", borderRadius: "50%",
        background: "radial-gradient(circle, rgba(0,212,170,0.09) 0%, transparent 70%)",
        filter: "blur(40px)", pointerEvents: "none", zIndex: 0,
      }} />
      <div style={{
        position: "absolute", bottom: "12%", left: "4%",
        width: "280px", height: "280px", borderRadius: "50%",
        background: "radial-gradient(circle, rgba(0,180,216,0.07) 0%, transparent 70%)",
        filter: "blur(30px)", pointerEvents: "none", zIndex: 0,
      }} />

      <div style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        gap: "4rem", width: "100%", position: "relative", zIndex: 1,
      }} className="hero-inner">

        {/* LEFT */}
        <div style={{ flex: 1, maxWidth: "580px" }}>

          {/* Badge */}
          <motion.div custom={0} variants={fadeUp} initial="hidden" animate="show"
            style={{
              display: "inline-flex", alignItems: "center", gap: "8px",
              background: "rgba(0,212,170,0.08)",
              border: "1px solid rgba(0,212,170,0.26)",
              padding: "0.42rem 1.1rem", borderRadius: "100px",
              fontSize: "0.78rem", color: "var(--primary)",
              marginBottom: "1.6rem", fontWeight: 600, letterSpacing: "0.3px",
              fontFamily: "'Inter', sans-serif",
            }}>
            <motion.span
              animate={{ rotate: 360 }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              style={{ display: "inline-block" }}
            >✦</motion.span>
            Hello, I'm
          </motion.div>

          {/* Name — single line */}
          <motion.h1 custom={1} variants={fadeUp} initial="hidden" animate="show"
            style={{
              fontFamily: "'Poppins', 'Inter', sans-serif",
              fontWeight: 800, lineHeight: 1.1,
              letterSpacing: "-1px", marginBottom: "0.9rem",
              fontSize: "clamp(1.9rem, 4.5vw, 3.6rem)",
              display: "flex", flexWrap: "nowrap", gap: "0 0.25em",
              alignItems: "baseline", whiteSpace: "nowrap",
            }}>
            <span style={{ color: "var(--text)" }}>
              {personalInfo.firstName}
            </span>
            <span style={{
              background: "linear-gradient(135deg, var(--primary), var(--primary3))",
              WebkitBackgroundClip: "text", backgroundClip: "text",
              WebkitTextFillColor: "transparent",
              filter: "drop-shadow(0 0 18px rgba(0,212,170,0.3))",
            }}>
              {personalInfo.lastName}
            </span>
          </motion.h1>

          {/* Typing Role */}
          <motion.div custom={2} variants={fadeUp} initial="hidden" animate="show"
            style={{
              fontSize: "clamp(1.05rem, 2.2vw, 1.5rem)", fontWeight: 600,
              color: "var(--primary)", marginBottom: "1.6rem",
              minHeight: "2.2rem", fontFamily: "'Poppins', sans-serif",
              display: "flex", alignItems: "center", gap: "3px",
            }}>
            <span>{displayed}</span>
            <motion.span
              animate={{ opacity: [1, 0] }}
              transition={{ duration: 0.55, repeat: Infinity, repeatType: "reverse" }}
              style={{ color: "var(--primary2)", fontWeight: 300, marginLeft: "1px" }}
            >|</motion.span>
          </motion.div>

          {/* Bio */}
          <motion.p custom={3} variants={fadeUp} initial="hidden" animate="show"
            style={{
              fontSize: "1.05rem", color: "var(--muted)",
              lineHeight: 1.85, marginBottom: "2.2rem", maxWidth: "480px",
              fontFamily: "'Inter', sans-serif",
            }}>
            {personalInfo.bio}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div custom={4} variants={fadeUp} initial="hidden" animate="show"
            style={{ display: "flex", gap: "0.9rem", flexWrap: "wrap", marginBottom: "2rem" }}>
            <button className="btn-primary" onClick={() => scrollTo("projects")}>
              🚀 <span>View Projects</span>
            </button>
            {personalInfo.resumeUrl ? (
              <a
                href={personalInfo.resumeUrl}
                download
                className="btn-outline"
                style={{ display: "inline-flex", alignItems: "center", gap: "9px" }}
              >
                <FaDownload size={5} /> Download Resume
              </a>
            ) : (
              <>
                <button className="btn-outline" onClick={() => scrollTo("contact")}>
                  ⚡ <span>Contact Me</span>
                </button>
                <a
                  href="#"
                  className="btn-outline"
                  style={{ display: "inline-flex", alignItems: "center", gap: "9px", opacity: 0.6, cursor: "not-allowed", pointerEvents: "none" }}
                  title="Resume URL not set in portfolioData.js"
                >
                  <FaDownload size={5} /> Resume
                </a>
              </>
            )}
          </motion.div>

          {/* Social Icons */}
          <motion.div custom={5} variants={fadeUp} initial="hidden" animate="show"
            style={{ display: "flex", gap: "0.7rem", alignItems: "center", flexWrap: "wrap" }}>
            {socials.map((s, i) => (
              <motion.a
                key={i}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                whileHover={{ y: -4, scale: 1.12 }}
                whileTap={{ scale: 0.9 }}
                style={{
                  width: "44px", height: "44px", borderRadius: "11px",
                  background: "rgba(0,212,170,0.06)",
                  border: "1px solid rgba(0,212,170,0.2)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: "var(--muted)",
                  transition: "color 0.2s, border-color 0.2s, box-shadow 0.2s",
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = "var(--primary)";
                  e.currentTarget.style.color = "var(--primary)";
                  e.currentTarget.style.boxShadow = "var(--neon)";
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = "rgba(0,212,170,0.2)";
                  e.currentTarget.style.color = "var(--muted)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                {s.icon}
              </motion.a>
            ))}
            <span style={{ width: "1px", height: "26px", background: "var(--border2)", margin: "0 3px" }} />
            <span style={{ fontSize: "0.76rem", color: "var(--muted)", fontFamily: "'Inter', sans-serif" }}>
              Open to work ✦
            </span>
          </motion.div>
        </div>

        {/* RIGHT — Profile */}
        <motion.div
          initial={{ opacity: 0, scale: 0.87, x: 36 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.4, 0, 0.2, 1] }}
          className="hero-right"
          style={{
            flex: "0 0 auto",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}
        >
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            style={{ position: "relative", width: "340px", height: "340px" }}
          >
            {/* Glow */}
            <div style={{
              position: "absolute", inset: "-30px", borderRadius: "50%",
              background: "radial-gradient(circle, rgba(0,212,170,0.2) 0%, transparent 70%)",
              animation: "glow-ring 3.5s ease-in-out infinite",
              pointerEvents: "none",
            }} />

            {/* Rings */}
            {["-14px", "-28px", "-44px"].map((inset, i) => (
              <motion.div
                key={i}
                animate={{ scale: [1, 1.03, 1], opacity: [0.5 - i * 0.12, 0.9 - i * 0.2, 0.5 - i * 0.12] }}
                transition={{ duration: 4, repeat: Infinity, delay: i * 0.7 }}
                style={{
                  position: "absolute", borderRadius: "50%",
                  border: "1px solid rgba(0,212,170,0.18)",
                  inset,
                }}
              />
            ))}

            {/* Profile Image — hover glow effect */}
            <motion.div
              whileHover={{
                boxShadow: "0 0 35px rgba(0,212,170,0.75), 0 0 80px rgba(0,212,170,0.35), 0 0 140px rgba(0,212,170,0.15)",
                borderColor: "rgba(0,212,170,1)",
              }}
              transition={{ duration: 0.35 }}
              style={{
                position: "absolute", inset: 0,
                borderRadius: "50%", overflow: "hidden",
                border: "3px solid var(--primary)",
                boxShadow: "var(--neon2)",
                background: "var(--glass2)",
                cursor: "default",
              }}
            >
              {personalInfo.profileImage ? (
                <motion.img
                  src={personalInfo.profileImage}
                  alt="Saurabh Prajapati"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" }}
                  onError={e => e.target.style.display = "none"}
                />
              ) : (
                <div style={{
                  width: "100%", height: "100%",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  background: "linear-gradient(135deg, var(--bg3), var(--bg2))",
                }}>
                  <span style={{ fontSize: "5rem", opacity: 0.25 }}>👤</span>
                </div>
              )}
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        style={{
          position: "absolute", bottom: "2rem", left: "50%", transform: "translateX(-50%)",
          display: "flex", flexDirection: "column", alignItems: "center", gap: "6px",
          color: "var(--muted)", fontSize: "0.7rem", letterSpacing: "2px",
          textTransform: "uppercase", cursor: "pointer",
          fontFamily: "'Inter', sans-serif",
        }}
        onClick={() => scrollTo("about")}
      >
        <span>Scroll</span>
        <motion.div
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 1.4, repeat: Infinity }}
          style={{ width: "1px", height: "36px", background: "linear-gradient(to bottom, var(--primary), transparent)" }}
        />
      </motion.div>

      <style>{`
        @media (max-width: 900px) {
          .hero-inner {
            flex-direction: column !important;
            text-align: center !important;
            gap: 3rem !important;
          }
          .hero-inner > div:first-child {
            max-width: 100% !important;
          }
          .hero-inner > div:first-child > div:nth-child(5),
          .hero-inner > div:first-child > div:nth-child(6) {
            justify-content: center !important;
          }
          .hero-inner > div:first-child > p {
            margin: 0 auto 2rem !important;
          }
          .hero-right {
            order: -1;
          }
          .hero-right > div {
            width: 260px !important;
            height: 260px !important;
          }
        }
        @media (max-width: 500px) {
          #home { padding: 5.5rem 4vw 3rem !important; }
          .hero-right > div {
            width: 220px !important;
            height: 220px !important;
          }
        }
      `}</style>
    </section>
  );
}