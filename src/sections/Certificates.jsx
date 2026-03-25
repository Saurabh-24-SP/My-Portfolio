import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { certificates } from "../data/portfolioData";
import { FaExternalLinkAlt, FaTimes } from "react-icons/fa";

const issuerColors = {
  Udemy: "#ec5252",
  freeCodeCamp: "#0a0a23",
  Coursera: "#0056d2",
  Google: "#4285f4",
  Meta: "#1877f2",
};

export default function Certificates() {
  const [selected, setSelected] = useState(null);
  const scrollRef = useRef(null);

  const scroll = (dir) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: dir * 320, behavior: "smooth" });
    }
  };

  return (
    <section id="certificates">
      <motion.div className="section-header"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}>
        <p className="sec-label">Achievements</p>
        <h2 className="sec-title">My <span>Certificates</span></h2>
      </motion.div>

      {/* Scroll controls */}
      <div style={{ display: "flex", justifyContent: "flex-end", gap: "0.6rem", marginBottom: "1.5rem" }}>
        {["←", "→"].map((arrow, i) => (
          <motion.button
            key={i}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => scroll(i === 0 ? -1 : 1)}
            style={{
              width: "42px", height: "42px", borderRadius: "12px",
              background: "var(--glass)", border: "1px solid var(--border)",
              color: "var(--text)", fontSize: "1rem", cursor: "pointer",
              display: "flex", alignItems: "center", justifyContent: "center",
              transition: "var(--transition)",
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--border2)"; e.currentTarget.style.color = "var(--primary)"; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.color = "var(--text)"; }}
          >
            {arrow}
          </motion.button>
        ))}
      </div>

      {/* Horizontal scroll carousel */}
      <div
        ref={scrollRef}
        style={{
          display: "flex", gap: "1.4rem",
          overflowX: "auto", paddingBottom: "1.5rem",
          scrollbarWidth: "none", msOverflowStyle: "none",
          cursor: "grab",
        }}
      >
        {certificates.length === 0 ? (
          <div style={{ padding: "3rem", color: "var(--muted)", textAlign: "center", width: "100%", fontSize: "0.9rem" }}>
            No certificates added yet — update <code style={{ background: "var(--glass)", padding: "2px 6px", borderRadius: "4px" }}>portfolioData.js</code> to add them.
          </div>
        ) : (
          certificates.map((cert, i) => {
            const color = issuerColors[cert.issuer] || "var(--primary)";
            return (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                onClick={() => setSelected(cert)}
                style={{
                  flexShrink: 0, width: "300px",
                  background: "var(--glass)",
                  border: "1px solid var(--border)",
                  borderRadius: "20px",
                  overflow: "hidden",
                  cursor: "pointer",
                  backdropFilter: "blur(20px)",
                  transition: "border-color 0.25s, box-shadow 0.25s, transform 0.25s",
                }}
                whileHover={{ y: -6 }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--border2)"; e.currentTarget.style.boxShadow = "var(--neon)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.boxShadow = "none"; }}
              >
                {/* IMAGE AREA */}
                <div style={{
                  height: "160px", overflow: "hidden",
                  position: "relative",
                  background: cert.image
                    ? "transparent"
                    : `linear-gradient(135deg, #0a1628 0%, #0d2235 100%)`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  {cert.image ? (
                    <img
                      src={cert.image}
                      alt={cert.name}
                      style={{
                        width: "100%", height: "100%",
                        objectFit: "cover",
                        transition: "transform 0.4s",
                      }}
                      onMouseEnter={e => e.target.style.transform = "scale(1.06)"}
                      onMouseLeave={e => e.target.style.transform = "scale(1)"}
                    />
                  ) : (
                    <div style={{
                      fontSize: "3.5rem",
                      filter: "drop-shadow(0 0 20px rgba(255,255,255,0.1))",
                    }}>🏆</div>
                  )}
                  {/* Overlay badge */}
                  <div style={{
                    position: "absolute", top: "10px", right: "10px",
                    background: `${color}22`,
                    border: `1px solid ${color}44`,
                    borderRadius: "100px",
                    padding: "0.2rem 0.75rem",
                    fontSize: "0.68rem", fontWeight: 700,
                    color: color === "var(--primary)" ? "var(--primary)" : color,
                    backdropFilter: "blur(8px)",
                    fontFamily: "'Inter', sans-serif",
                  }}>
                    {cert.issuer}
                  </div>
                </div>

                {/* CONTENT */}
                <div style={{ padding: "1.2rem 1.4rem 1.4rem" }}>
                  <h3 style={{
                    fontFamily: "'Poppins', 'Inter', sans-serif",
                    fontSize: "0.95rem", fontWeight: 700, color: "var(--text)",
                    lineHeight: 1.35, marginBottom: "0.7rem",
                  }}>
                    {cert.name}
                  </h3>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <span style={{
                      fontSize: "0.72rem", color: "var(--muted)",
                      fontFamily: "'Inter', sans-serif",
                    }}>
                      📅 {cert.year}
                    </span>
                    {cert.link && cert.link !== "#" && (
                      <span style={{ color: "var(--primary)", fontSize: "0.8rem" }}>
                        <FaExternalLinkAlt />
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })
        )}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            style={{
              position: "fixed", inset: 0, zIndex: 9000,
              background: "rgba(3,7,18,0.85)", backdropFilter: "blur(12px)",
              display: "flex", alignItems: "center", justifyContent: "center",
              padding: "1.5rem",
            }}
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
              onClick={e => e.stopPropagation()}
              style={{
                background: "var(--bg2)",
                border: "1px solid var(--border2)",
                borderRadius: "24px", overflow: "hidden",
                maxWidth: "480px", width: "100%",
                boxShadow: "var(--neon2)",
                position: "relative",
              }}
            >
              {/* Modal image area */}
              {selected.image ? (
                <div style={{ height: "220px", overflow: "hidden" }}>
                  <img
                    src={selected.image}
                    alt={selected.name}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>
              ) : (
                <div style={{
                  height: "100px",
                  background: "linear-gradient(135deg, var(--bg3), var(--bg2))",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: "3rem",
                }}>🏆</div>
              )}

              {/* Close */}
              <button
                onClick={() => setSelected(null)}
                style={{
                  position: "absolute", top: "1rem", right: "1rem",
                  background: "rgba(0,0,0,0.5)", border: "1px solid rgba(255,255,255,0.15)",
                  color: "#fff", width: "34px", height: "34px",
                  borderRadius: "8px", cursor: "pointer", fontSize: "0.9rem",
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}
              >
                <FaTimes />
              </button>

              <div style={{ padding: "1.8rem 2rem 2rem" }}>
                <h2 style={{
                  fontFamily: "'Poppins', 'Inter', sans-serif",
                  fontSize: "1.25rem", fontWeight: 800,
                  color: "var(--text)", marginBottom: "0.7rem", lineHeight: 1.2,
                }}>
                  {selected.name}
                </h2>
                <div style={{ fontSize: "0.85rem", color: "var(--primary)", fontWeight: 700, marginBottom: "0.35rem" }}>
                  🏫 {selected.issuer}
                </div>
                <div style={{ fontSize: "0.78rem", color: "var(--muted)", marginBottom: "1.6rem" }}>
                  📅 Issued in {selected.year}
                </div>
                {selected.link && selected.link !== "#" && (
                  <a
                    href={selected.link}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-primary"
                    style={{ display: "inline-flex" }}
                  >
                    <FaExternalLinkAlt /> View Certificate
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`div::-webkit-scrollbar { display: none; }`}</style>
    </section>
  );
}