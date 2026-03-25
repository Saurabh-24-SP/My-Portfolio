import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { projects } from "../data/portfolioData";
import { FaGithub, FaExternalLinkAlt, FaStar } from "react-icons/fa";

const filters = ["All", "Full Stack", "Web", "AI"];

function tagMatchesFilter(tags, filter) {
  if (filter === "All") return true;
  const t = tags.map(x => x.toLowerCase()).join(" ");
  if (filter === "AI") return t.includes("ai") || t.includes("groq") || t.includes("ml");
  if (filter === "Full Stack") return t.includes("node") || t.includes("express") || t.includes("mongo") || t.includes("mern");
  if (filter === "Web") return t.includes("react") || t.includes("html") || t.includes("tailwind") || t.includes("vite");
  return true;
}

const techColors = {
  React: "#61dafb", "React.js": "#61dafb",
  "Node.js": "#8cc84b", Express: "#999",
  MongoDB: "#4db33d", "Groq AI": "#6c63ff",
  TypeScript: "#3178c6", JavaScript: "#f7df1e",
  "Tailwind CSS": "#38bdf8", Vite: "#646cff",
  JWT: "#e74c3c", "REST API": "#00d4aa",
};

function ProjectCard({ project, index }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.55 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "var(--glass)",
        border: "1px solid",
        borderColor: hovered ? "var(--border2)" : "var(--border)",
        borderRadius: "24px",
        overflow: "hidden",
        transition: "border-color 0.3s, box-shadow 0.3s, transform 0.3s",
        boxShadow: hovered ? "var(--neon)" : "var(--shadow2)",
        transform: hovered ? "translateY(-8px)" : "translateY(0)",
        backdropFilter: "blur(20px)",
        position: "relative",
      }}
    >
      {/* Image area */}
      <div style={{ position: "relative", height: "200px", overflow: "hidden" }}>
        {project.image ? (
          <img
            src={project.image} alt={project.title}
            style={{
              width: "100%", height: "100%", objectFit: "cover",
              transition: "transform 0.5s ease",
              transform: hovered ? "scale(1.08)" : "scale(1)",
            }}
          />
        ) : (
          <div style={{
            width: "100%", height: "100%",
            background: `linear-gradient(135deg, var(--bg3), var(--bg2))`,
            display: "flex", flexDirection: "column",
            alignItems: "center", justifyContent: "center", gap: "0.5rem",
          }}>
            <span style={{ fontSize: "3rem", opacity: 0.2 }}>🚀</span>
            <span style={{ fontSize: "0.78rem", color: "var(--muted)" }}>{project.title}</span>
          </div>
        )}

        {/* Hover overlay */}
        <motion.div
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.25 }}
          style={{
            position: "absolute", inset: 0,
            background: "rgba(3,7,18,0.82)",
            backdropFilter: "blur(6px)",
            display: "flex", alignItems: "center", justifyContent: "center", gap: "1rem",
          }}
        >
          {project.live && (
            <motion.a
              href={project.live} target="_blank" rel="noreferrer"
              whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.95 }}
              className="btn-primary"
              style={{ padding: "0.6rem 1.4rem", fontSize: "0.82rem" }}
            >
              <FaExternalLinkAlt size={12} /> Live
            </motion.a>
          )}
          {project.github && (
            <motion.a
              href={project.github} target="_blank" rel="noreferrer"
              whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.95 }}
              className="btn-outline"
              style={{ padding: "0.6rem 1.4rem", fontSize: "0.82rem" }}
            >
              <FaGithub size={12} /> Code
            </motion.a>
          )}
        </motion.div>

        {/* Featured badge */}
        {project.featured && (
          <div style={{
            position: "absolute", top: "12px", left: "12px",
            display: "flex", alignItems: "center", gap: "5px",
            background: "linear-gradient(135deg, #f5a623, #e74c3c)",
            color: "#fff", padding: "0.3rem 0.8rem", borderRadius: "100px",
            fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.3px",
          }}>
            <FaStar size={10} /> Featured
          </div>
        )}
      </div>

      {/* Content */}
      <div style={{ padding: "1.6rem" }}>
        <h3 style={{
          fontFamily: "'Poppins', 'Inter', sans-serif", fontSize: "1rem",
          fontWeight: 800, color: "var(--text)", marginBottom: "0.7rem",
          lineHeight: 1.3, letterSpacing: "-0.3px",
        }}>
          {project.title}
        </h3>
        <p style={{
          fontSize: "0.85rem", color: "var(--muted)", lineHeight: 1.8,
          marginBottom: "1.2rem",
          display: "-webkit-box", WebkitLineClamp: 3,
          WebkitBoxOrient: "vertical", overflow: "hidden",
        }}>
          {project.desc}
        </p>

        {/* Highlights */}
        {project.highlights && project.highlights.length > 0 && (
          <div style={{ marginBottom: "1.2rem" }}>
            {project.highlights.slice(0, 3).map((h, i) => (
              <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: "8px", marginBottom: "0.35rem" }}>
                <span style={{ color: "var(--primary)", fontSize: "0.8rem", marginTop: "1px", flexShrink: 0 }}>✓</span>
                <span style={{ fontSize: "0.78rem", color: "var(--muted)", lineHeight: 1.5 }}>{h}</span>
              </div>
            ))}
          </div>
        )}

        {/* Tags */}
        <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
          {project.tags.map((tag, i) => (
            <span key={i} style={{
              padding: "0.22rem 0.65rem", borderRadius: "100px",
              fontSize: "0.69rem", fontWeight: 600,
              background: "rgba(0,212,170,0.07)",
              border: "1px solid rgba(0,212,170,0.18)",
              color: techColors[tag] || "var(--primary)",
              letterSpacing: "0.2px",
            }}>
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");
  const filtered = projects.filter(p => tagMatchesFilter(p.tags, activeFilter));
  const featured = projects.filter(p => p.featured);

  return (
    <section id="projects">
      {/* Header */}
      <motion.div className="section-header"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}>
        <p className="sec-label">Portfolio</p>
        <h2 className="sec-title">My <span>Projects</span></h2>
      </motion.div>

      {/* Filter tabs */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        style={{ display: "flex", gap: "0.6rem", flexWrap: "wrap", justifyContent: "center", marginBottom: "3.5rem" }}
      >
        {filters.map(f => (
          <motion.button
            key={f}
            whileTap={{ scale: 0.94 }}
            onClick={() => setActiveFilter(f)}
            style={{
              padding: "0.5rem 1.5rem", borderRadius: "100px",
              border: "1px solid",
              borderColor: activeFilter === f ? "var(--primary)" : "var(--border)",
              background: activeFilter === f
                ? "linear-gradient(135deg, var(--primary), var(--primary3))"
                : "var(--glass)",
              color: activeFilter === f ? "#030712" : "var(--muted)",
              fontSize: "0.82rem", fontWeight: activeFilter === f ? 700 : 500,
              cursor: "pointer", transition: "all 0.25s",
              boxShadow: activeFilter === f ? "var(--neon)" : "none",
              backdropFilter: "blur(12px)",
            }}
          >
            {f}
          </motion.button>
        ))}
      </motion.div>

      {/* Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeFilter}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
            gap: "1.8rem",
          }}
        >
          {filtered.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </motion.div>
      </AnimatePresence>

      {filtered.length === 0 && (
        <div style={{ textAlign: "center", padding: "4rem", color: "var(--muted)" }}>
          No projects in this category yet 🛠️
        </div>
      )}

      <style>{`
        @media (max-width: 760px) {
          #projects > div:last-child {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}