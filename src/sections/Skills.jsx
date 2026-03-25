import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { skills } from "../data/portfolioData";

const categories = ["All", "Frontend", "Backend", "Database", "Tools"];

const categoryColors = {
  Frontend: { bg: "rgba(0,212,170,0.10)", border: "rgba(0,212,170,0.28)", text: "var(--primary)" },
  Backend:  { bg: "rgba(0,180,216,0.10)", border: "rgba(0,180,216,0.28)", text: "var(--primary3)" },
  Database: { bg: "rgba(108,99,255,0.10)", border: "rgba(108,99,255,0.28)", text: "#6c63ff" },
  Tools:    { bg: "rgba(245,158,11,0.10)", border: "rgba(245,158,11,0.25)", text: "#f59e0b" },
};

function SkillCard({ skill, index }) {
  const [hovered, setHovered] = useState(false);
  const colors = categoryColors[skill.category] || categoryColors.Tools;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.06, duration: 0.45 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "var(--glass)",
        border: "1px solid",
        borderColor: hovered ? colors.border : "var(--border)",
        borderRadius: "18px",
        padding: "1.4rem 1.2rem",
        backdropFilter: "blur(20px)",
        transition: "border-color 0.25s, box-shadow 0.25s, transform 0.25s",
        boxShadow: hovered ? `0 0 18px ${colors.border}` : "var(--shadow2)",
        transform: hovered ? "translateY(-4px)" : "translateY(0)",
        display: "flex", flexDirection: "column", gap: "0.9rem",
      }}
    >
      {/* Icon + Name row */}
      <div style={{ display: "flex", alignItems: "center", gap: "0.85rem" }}>
        {/* Icon bubble */}
        <motion.div
          animate={{ scale: hovered ? 1.1 : 1 }}
          transition={{ duration: 0.25 }}
          style={{
            width: "48px", height: "48px", borderRadius: "14px",
            background: colors.bg,
            border: `1px solid ${colors.border}`,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: "1.6rem", flexShrink: 0,
          }}
        >
          {skill.icon}
        </motion.div>

        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{
            fontFamily: "'Poppins', 'Inter', sans-serif",
            fontWeight: 700, fontSize: "0.92rem",
            color: "var(--text)", marginBottom: "3px",
            whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
          }}>
            {skill.name}
          </div>
          {/* Category badge */}
          <span style={{
            fontSize: "0.63rem", fontWeight: 600,
            color: colors.text,
            background: colors.bg,
            border: `1px solid ${colors.border}`,
            borderRadius: "100px",
            padding: "1px 8px",
            fontFamily: "'Inter', sans-serif",
          }}>
            {skill.category}
          </span>
        </div>

        {/* Level indicator */}
        <div style={{
          fontSize: "0.8rem", fontWeight: 800,
          color: colors.text,
          fontFamily: "'Inter', sans-serif",
          flexShrink: 0,
        }}>
          {skill.level}%
        </div>
      </div>

      {/* Progress bar */}
      <div style={{
        height: "5px", background: "rgba(128,128,128,0.14)",
        borderRadius: "100px", overflow: "hidden",
      }}>
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: skill.level + "%" }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.06 + 0.35, duration: 1.1, ease: [0.4, 0, 0.2, 1] }}
          style={{
            height: "100%", borderRadius: "100px",
            background: `linear-gradient(90deg, ${colors.text}, var(--primary3))`,
          }}
        />
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? skills : skills.filter(s => s.category === active);

  return (
    <section id="skills">
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <p className="sec-label">My Expertise</p>
        <h2 className="sec-title">Tech <span>Stack</span></h2>
      </motion.div>

      {/* Filter pills */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        style={{ display: "flex", gap: "0.6rem", flexWrap: "wrap", justifyContent: "center", marginBottom: "3rem" }}
      >
        {categories.map(cat => (
          <motion.button
            key={cat}
            whileTap={{ scale: 0.95 }}
            onClick={() => setActive(cat)}
            style={{
              padding: "0.52rem 1.4rem", borderRadius: "100px",
              border: "1px solid",
              borderColor: active === cat ? "var(--primary)" : "var(--border)",
              background: active === cat
                ? "linear-gradient(135deg, var(--primary), var(--primary3))"
                : "var(--glass)",
              color: active === cat ? "#030712" : "var(--muted)",
              fontSize: "0.82rem", fontWeight: active === cat ? 700 : 500,
              cursor: "pointer", transition: "all 0.22s",
              boxShadow: active === cat ? "var(--neon)" : "none",
              backdropFilter: "blur(12px)",
              fontFamily: "'Inter', sans-serif",
            }}
          >
            {cat}
          </motion.button>
        ))}
      </motion.div>

      {/* Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
            gap: "1.2rem",
          }}
        >
          {filtered.map((skill, i) => (
            <SkillCard key={skill.id} skill={skill} index={i} />
          ))}
        </motion.div>
      </AnimatePresence>

      <style>{`
        @media (max-width: 480px) {
          #skills .skills-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}