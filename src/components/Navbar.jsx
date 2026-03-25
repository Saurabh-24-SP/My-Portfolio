import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ThemeToggle from "./ThemeToggle";
import { personalInfo } from "../data/portfolioData";

const links = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Projects", id: "projects" },
  { label: "Education", id: "education" },
  { label: "Certificates", id: "certificates" },
  { label: "Contact", id: "contact" },
];

const scrollTo = (id, setMenuOpen) => {
  setMenuOpen && setMenuOpen(false);
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
};

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);
      const offsets = links.map(l => {
        const el = document.getElementById(l.id);
        if (!el) return { id: l.id, top: Infinity };
        return { id: l.id, top: Math.abs(el.getBoundingClientRect().top - 90) };
      });
      setActive(offsets.reduce((a, b) => (a.top < b.top ? a : b)).id);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => { if (window.innerWidth > 900) setMenuOpen(false); };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <motion.nav
      initial={{ y: -70, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
      style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: scrolled ? "0.9rem 4vw" : "1.2rem 4vw",
        background: scrolled ? "rgba(3,7,18,0.90)" : "transparent",
        backdropFilter: scrolled ? "blur(24px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(24px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(0,212,170,0.12)" : "none",
        transition: "all 0.35s ease",
      }}
    >
      {/* LOGO — profile image + name */}
      <motion.div
        onClick={() => scrollTo("home", setMenuOpen)}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.97 }}
        style={{
          display: "flex", alignItems: "center", gap: "10px",
          cursor: "pointer", userSelect: "none",
        }}
      >
        {/* Circular profile image */}
        <div style={{
          width: "36px", height: "36px", borderRadius: "50%",
          border: "2px solid var(--primary)",
          overflow: "hidden", flexShrink: 0,
          boxShadow: "0 0 10px rgba(0,212,170,0.4)",
        }}>
          {personalInfo.profileImage ? (
            <img
              src={personalInfo.profileImage}
              alt="Saurabh"
              style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" }}
              onError={e => { e.target.style.display = "none"; }}
            />
          ) : (
            <div style={{
              width: "100%", height: "100%",
              background: "linear-gradient(135deg, var(--primary), var(--primary3))",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: "0.85rem", fontWeight: 700, color: "#030712",
            }}>
              SP
            </div>
          )}
        </div>
        {/* Name */}
        <span style={{
          fontFamily: "'Poppins', 'Inter', sans-serif",
          fontSize: "1.05rem", fontWeight: 700,
          background: "linear-gradient(135deg, var(--text), var(--primary))",
          WebkitBackgroundClip: "text", backgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}>
          Saurabh
        </span>
      </motion.div>

      {/* CENTER PILL NAV — desktop */}
      <div
        className="desktop-nav"
        style={{
          display: "flex", alignItems: "center",
          background: "rgba(3,7,18,0.6)",
          border: "1px solid rgba(0,212,170,0.14)",
          borderRadius: "100px", padding: "5px", gap: "2px",
          backdropFilter: "blur(20px)",
        }}
      >
        {links.map(link => (
          <button
            key={link.id}
            onClick={() => scrollTo(link.id, setMenuOpen)}
            style={{
              background: active === link.id
                ? "linear-gradient(135deg, var(--primary), var(--primary3))"
                : "transparent",
              border: "none",
              color: active === link.id ? "#030712" : "var(--muted)",
              fontSize: "0.84rem",
              fontWeight: active === link.id ? 700 : 500,
              cursor: "pointer",
              fontFamily: "'Inter', 'Poppins', sans-serif",
              padding: "0.52rem 1.1rem",
              borderRadius: "100px",
              transition: "all 0.2s",
              boxShadow: active === link.id ? "var(--neon)" : "none",
              whiteSpace: "nowrap",
            }}
            onMouseEnter={e => {
              if (active !== link.id) {
                e.target.style.color = "var(--text)";
                e.target.style.background = "rgba(0,212,170,0.08)";
              }
            }}
            onMouseLeave={e => {
              if (active !== link.id) {
                e.target.style.color = "var(--muted)";
                e.target.style.background = "transparent";
              }
            }}
          >
            {link.label}
          </button>
        ))}
      </div>

      {/* RIGHT — theme toggle + hamburger */}
      <div style={{ display: "flex", alignItems: "center", gap: "0.7rem" }}>
        <ThemeToggle />
        <motion.button
          className="hamburger-btn"
          onClick={() => setMenuOpen(v => !v)}
          whileTap={{ scale: 0.9 }}
          style={{
            display: "none",
            background: "rgba(0,212,170,0.06)",
            border: "1px solid rgba(0,212,170,0.18)",
            color: "var(--text)",
            fontSize: "1.05rem", cursor: "pointer",
            padding: "0.45rem 0.8rem", borderRadius: "10px",
            transition: "all 0.2s",
          }}
        >
          <motion.span
            animate={{ rotate: menuOpen ? 90 : 0 }}
            transition={{ duration: 0.22 }}
            style={{ display: "block" }}
          >
            {menuOpen ? "✕" : "☰"}
          </motion.span>
        </motion.button>
      </div>

      {/* MOBILE DRAWER */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -12, scaleY: 0.92 }}
            animate={{ opacity: 1, y: 0, scaleY: 1 }}
            exit={{ opacity: 0, y: -10, scaleY: 0.96 }}
            transition={{ duration: 0.22, ease: [0.4, 0, 0.2, 1] }}
            style={{
              position: "absolute", top: "100%", left: 0, right: 0,
              background: "rgba(3,7,18,0.97)",
              backdropFilter: "blur(28px)",
              borderBottom: "1px solid rgba(0,212,170,0.14)",
              padding: "1rem 1.5rem 1.4rem",
              display: "flex", flexDirection: "column", gap: "0.35rem",
              transformOrigin: "top",
            }}
          >
            {links.map((link, i) => (
              <motion.button
                key={link.id}
                initial={{ opacity: 0, x: -14 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04, duration: 0.18 }}
                onClick={() => scrollTo(link.id, setMenuOpen)}
                style={{
                  background: active === link.id ? "rgba(0,212,170,0.1)" : "transparent",
                  border: "1px solid",
                  borderColor: active === link.id ? "rgba(0,212,170,0.3)" : "transparent",
                  color: active === link.id ? "var(--primary)" : "var(--muted)",
                  fontSize: "0.92rem", fontWeight: active === link.id ? 700 : 500,
                  cursor: "pointer", fontFamily: "'Inter', sans-serif",
                  padding: "0.65rem 1.1rem", borderRadius: "10px",
                  textAlign: "left", transition: "all 0.18s",
                  display: "flex", alignItems: "center", gap: "10px",
                }}
              >
                {active === link.id && (
                  <span style={{
                    width: "6px", height: "6px", borderRadius: "50%",
                    background: "var(--primary)", boxShadow: "var(--neon)", flexShrink: 0,
                  }} />
                )}
                {link.label}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 1000px) {
          .desktop-nav { display: none !important; }
          .hamburger-btn { display: flex !important; }
        }
        @media (max-width: 480px) {
          nav { padding: 0.75rem 4vw !important; }
        }
      `}</style>
    </motion.nav>
  );
}