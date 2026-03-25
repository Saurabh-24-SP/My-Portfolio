import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope, FaInstagram, FaHeart, FaArrowUp } from "react-icons/fa";

import { personalInfo } from "../data/portfolioData";

const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

const links = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Projects", id: "projects" },
  { label: "Contact", id: "contact" },
];

const socials = [
  { icon: <FaGithub size={17} />, href: personalInfo.github, label: "GitHub" },
  { icon: <FaLinkedin size={17} />, href: personalInfo.linkedin, label: "LinkedIn" },
  { icon: <FaInstagram size={17} />, href: personalInfo.instagram || "https://instagram.com", label: "Instagram" },
  { icon: <FaEnvelope size={17} />, href: `mailto:${personalInfo.email}`, label: "Email" },
];


const scrollTo = (id) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
};

export default function Footer() {
  return (
    <footer style={{
      background: "var(--bg2)",
      borderTop: "1px solid var(--border)",
      padding: "4rem 6vw 2rem",
      position: "relative",
    }}>
      {/* Top gradient line */}
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0,
        height: "2px",
        background: "linear-gradient(90deg, transparent, var(--primary), var(--primary3), transparent)",
        opacity: 0.6,
      }} />

      {/* Main footer content */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "1fr auto 1fr",
        gap: "3rem", alignItems: "start",
        marginBottom: "3rem",
      }} className="footer-grid">

        {/* LEFT — Brand */}
        <div>
          <motion.div
            style={{
              fontFamily: "'Poppins', 'Inter', sans-serif", fontSize: "1.4rem",
              fontWeight: 900, marginBottom: "0.9rem",
              background: "linear-gradient(135deg, var(--text), var(--primary))",
              WebkitBackgroundClip: "text", backgroundClip: "text",
              WebkitTextFillColor: "transparent",
              display: "inline-flex", alignItems: "center", gap: "8px",
              cursor: "pointer",
            }}
            onClick={scrollTop}
            whileHover={{ scale: 1.03 }}
          >
            <span style={{ WebkitTextFillColor: "var(--primary)", fontSize: "1.1rem" }}>✦</span>
            {personalInfo.firstName} {personalInfo.lastName}
          </motion.div>
          <p style={{ fontSize: "0.86rem", color: "var(--muted)", lineHeight: 1.8, maxWidth: "280px", marginBottom: "1.4rem" }}>
            Passionate MERN Stack Developer building modern, performant, and beautiful web applications.
          </p>
          {/* Socials */}
          <div style={{ display: "flex", gap: "0.7rem" }}>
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
                  width: "42px", height: "42px", borderRadius: "11px",
                  background: "var(--glass)", border: "1px solid var(--border)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: "var(--muted)", fontSize: "1rem",
                  transition: "color 0.2s, border-color 0.2s, box-shadow 0.2s",
                }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--border2)"; e.currentTarget.style.color = "var(--primary)"; e.currentTarget.style.boxShadow = "var(--neon)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.color = "var(--muted)"; e.currentTarget.style.boxShadow = "none"; }}
              >
                {s.icon}
              </motion.a>
            ))}
          </div>
        </div>

        {/* CENTER — Quick links */}
        <div>
          <p style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--text)", textTransform: "uppercase", letterSpacing: "2px", marginBottom: "1.2rem" }}>
            Quick Links
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.55rem" }}>
            {links.map(link => (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                style={{
                  background: "none", border: "none",
                  color: "var(--muted)", fontSize: "0.86rem",
                  cursor: "pointer", textAlign: "left",
                  fontFamily: "'Inter', sans-serif",
                  transition: "color 0.2s",
                  display: "flex", alignItems: "center", gap: "6px",
                  padding: "2px 0",
                }}
                onMouseEnter={e => { e.currentTarget.style.color = "var(--primary)"; }}
                onMouseLeave={e => { e.currentTarget.style.color = "var(--muted)"; }}
              >
                <span style={{ fontSize: "0.5rem", color: "var(--primary)" }}>▸</span>
                {link.label}
              </button>
            ))}
          </div>
        </div>

        {/* RIGHT — Status */}
        <div style={{ textAlign: "right" }}>
          <p style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--text)", textTransform: "uppercase", letterSpacing: "2px", marginBottom: "1.2rem" }}>
            Current Status
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.7rem", alignItems: "flex-end" }}>
            <div style={{
              display: "inline-flex", alignItems: "center", gap: "7px",
              background: "rgba(0,212,170,0.1)", border: "1px solid rgba(0,212,170,0.3)",
              borderRadius: "100px", padding: "0.4rem 1rem",
              fontSize: "0.78rem", fontWeight: 700, color: "var(--primary)",
            }}>
              <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "var(--primary)", animation: "pulse 2s infinite" }} />
              Open to Work
            </div>
            <div style={{ fontSize: "0.8rem", color: "var(--muted)" }}>
              📍 {personalInfo.location}
            </div>
            <div style={{ fontSize: "0.8rem", color: "var(--muted)" }}>
              {personalInfo.experience} • MCA Pursuing
            </div>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div style={{ height: "1px", background: "var(--border)", marginBottom: "1.6rem" }} />

      {/* Bottom row */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "1rem" }}>
        <p style={{ fontSize: "0.8rem", color: "var(--muted)", display: "flex", alignItems: "center", gap: "5px" }}>
          Made with <FaHeart style={{ color: "var(--primary)", fontSize: "0.75rem" }} /> by {personalInfo.name} © {new Date().getFullYear()}
        </p>

        {/* Back to top */}
        <motion.button
          onClick={scrollTop}
          whileHover={{ y: -4, scale: 1.05 }}
          whileTap={{ scale: 0.92 }}
          style={{
            display: "flex", alignItems: "center", gap: "7px",
            background: "linear-gradient(135deg, var(--primary), var(--primary3))",
            border: "none", color: "#030712",
            padding: "0.55rem 1.3rem", borderRadius: "100px",
            fontSize: "0.8rem", fontWeight: 700, cursor: "pointer",
            boxShadow: "var(--neon)",
          }}
        >
          <motion.span
            animate={{ y: [0, -3, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <FaArrowUp />
          </motion.span>
          Back to Top
        </motion.button>
      </div>

      <style>{`
        @media (max-width: 800px) {
          .footer-grid {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
          .footer-grid > div:last-child {
            text-align: left !important;
          }
          .footer-grid > div:last-child > div {
            align-items: flex-start !important;
          }
        }
      `}</style>
    </footer>
  );
}