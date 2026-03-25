import { useEffect, useRef, useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";

/* ── Stable particles ── */
function Particles() {
  const pts = useMemo(
    () =>
      Array.from({ length: 40 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 2.5 + 0.8,
        delay: Math.random() * 5,
        duration: Math.random() * 4 + 2.5,
        opacity: Math.random() * 0.55 + 0.1,
      })),
    []
  );
  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden" }}>
      {pts.map((p) => (
        <motion.div
          key={p.id}
          style={{
            position: "absolute",
            left: `${p.x}%`, top: `${p.y}%`,
            width: p.size, height: p.size,
            borderRadius: "50%",
            background: "rgba(0,212,170,0.7)",
            boxShadow: "0 0 5px rgba(0,212,170,0.9)",
          }}
          animate={{ y: [0, -28, 0], opacity: [p.opacity, p.opacity * 0.25, p.opacity] }}
          transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}

/* ── Letter blur-clear reveal ── */
function RevealLetter({ char, delay }) {
  return (
    <motion.span
      initial={{ opacity: 0, filter: "blur(18px)", y: 14 }}
      animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
      transition={{ delay, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      style={{ display: "inline-block" }}
    >
      {char}
    </motion.span>
  );
}

/* ─── ORBITAL ATOM LOADER ───
   3 elliptical rings at different tilt angles,
   each carrying a glowing dot that orbits the center.
   Center = pulsing teal core with "SP" monogram.         */
function OrbitalLoader() {
  const orbitConfig = [
    { rx: 54, ry: 18, tilt: 0,   color: "#00d4aa", dur: 2.2,  dotSize: 9 },
    { rx: 54, ry: 18, tilt: 60,  color: "#00b4d8", dur: 2.85, dotSize: 8 },
    { rx: 54, ry: 18, tilt: 120, color: "#6c63ff", dur: 3.4,  dotSize: 7 },
  ];

  return (
    <div style={{
      position: "relative",
      width: 130, height: 130,
      display: "flex", alignItems: "center", justifyContent: "center",
    }}>
      {/* Glow aura */}
      <motion.div
        animate={{
          boxShadow: [
            "0 0 20px rgba(0,212,170,0.25), 0 0 50px rgba(0,212,170,0.10)",
            "0 0 35px rgba(0,212,170,0.55), 0 0 80px rgba(0,212,170,0.22)",
            "0 0 20px rgba(0,212,170,0.25), 0 0 50px rgba(0,212,170,0.10)",
          ],
        }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        style={{
          position: "absolute",
          width: 42, height: 42, borderRadius: "50%",
          background: "radial-gradient(circle, #00d4aa 0%, #007a60 55%, transparent 80%)",
        }}
      />

      {/* SP monogram */}
      <div style={{
        position: "absolute",
        fontFamily: "'Poppins', sans-serif",
        fontSize: "0.95rem", fontWeight: 900,
        color: "#030712",
        letterSpacing: "-0.5px",
        zIndex: 2,
        userSelect: "none",
      }}>SP</div>

      {/* SVG orbits */}
      <svg
        width="130" height="130"
        style={{ position: "absolute", overflow: "visible" }}
        viewBox="-65 -65 130 130"
      >
        {orbitConfig.map((o, idx) => {
          /* Ellipse path rotated by tilt degrees */
          const id = `orbit-${idx}`;
          return (
            <g key={idx} transform={`rotate(${o.tilt})`}>
              {/* Faint orbit ring */}
              <ellipse
                cx={0} cy={0} rx={o.rx} ry={o.ry}
                fill="none"
                stroke={o.color}
                strokeWidth="0.5"
                strokeOpacity="0.2"
                strokeDasharray="3 5"
              />
              {/* Animated dot along the ellipse */}
              <motion.circle
                r={o.dotSize / 2}
                fill={o.color}
                filter={`drop-shadow(0 0 5px ${o.color})`}
                style={{ willChange: "transform" }}
                animate={{
                  /* parametric ellipse: x=rx*cos(t), y=ry*sin(t) */
                  cx: [o.rx, 0, -o.rx, 0, o.rx],
                  cy: [0, o.ry, 0, -o.ry, 0],
                }}
                transition={{
                  duration: o.dur,
                  repeat: Infinity,
                  ease: "linear",
                  times: [0, 0.25, 0.5, 0.75, 1],
                }}
              />
              {/* Trailing glow dot (slightly behind) */}
              <motion.circle
                r={o.dotSize / 4}
                fill={o.color}
                opacity={0.35}
                animate={{
                  cx: [o.rx, 0, -o.rx, 0, o.rx],
                  cy: [0, o.ry, 0, -o.ry, 0],
                }}
                transition={{
                  duration: o.dur,
                  repeat: Infinity,
                  ease: "linear",
                  times: [0, 0.25, 0.5, 0.75, 1],
                  delay: o.dur * 0.09,  /* slight trail lag */
                }}
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/* ─────────────── MAIN LOADER ─────────────── */
export default function Loader({ onDone }) {
  const [exit, setExit] = useState(false);

  useEffect(() => {
    // Exit after 2.8 seconds — enough to enjoy the animation
    const t1 = setTimeout(() => setExit(true), 4000);
    const t2 = setTimeout(() => onDone?.(), 4750);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [onDone]);

  const first = "Saurabh";
  const last  = "Prajapati";
  const letterDelay = 0.28;
  const lastStart    = letterDelay + first.length * 0.065 + 0.12;
  const underlineDelay = lastStart + last.length * 0.065 + 0.22;
  const streakDelay    = underlineDelay + 0.45;
  const taglineDelay   = streakDelay + 0.25;
  const orbitalDelay   = taglineDelay - 0.1;

  return (
    <AnimatePresence>
      {!exit && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.06 }}
          transition={{ duration: 0.75, ease: [0.4, 0, 0.2, 1] }}
          style={{
            position: "fixed", inset: 0, zIndex: 99999,
            display: "flex", flexDirection: "column",
            alignItems: "center", justifyContent: "center",
            background: "linear-gradient(145deg, #020811 0%, #060d1e 55%, #020811 100%)",
            overflow: "hidden",
          }}
        >
          <Particles />

          {/* Radial glow blob */}
          <div style={{
            position: "absolute", width: "700px", height: "420px",
            top: "50%", left: "50%", transform: "translate(-50%, -60%)",
            borderRadius: "50%",
            background: "radial-gradient(ellipse, rgba(0,212,170,0.07) 0%, transparent 68%)",
            pointerEvents: "none",
          }} />

          {/* Grid pattern */}
          <div style={{
            position: "absolute", inset: 0, pointerEvents: "none", zIndex: 0,
            backgroundImage: "linear-gradient(rgba(0,212,170,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,170,0.03) 1px, transparent 1px)",
            backgroundSize: "50px 50px",
            maskImage: "radial-gradient(ellipse 60% 60% at 50% 50%, black 30%, transparent 80%)",
            WebkitMaskImage: "radial-gradient(ellipse 60% 60% at 50% 50%, black 30%, transparent 80%)",
          }} />

          {/* ─── Centre content ─── */}
          <div style={{ position: "relative", zIndex: 1, textAlign: "center", padding: "0 1.5rem" }}>

            {/* Init dot */}
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.4, ease: "backOut" }}
              style={{
                width: 8, height: 8, borderRadius: "50%",
                background: "#00d4aa",
                boxShadow: "0 0 14px #00d4aa, 0 0 40px rgba(0,212,170,0.5)",
                margin: "0 auto 1.4rem",
              }}
            />

            {/* Name block */}
            <div style={{ position: "relative", display: "inline-block" }}>
              {/* Light streak */}
              <motion.div
                initial={{ x: "-130%", opacity: 0 }}
                animate={{ x: "130%", opacity: [0, 0.7, 0] }}
                transition={{ delay: streakDelay, duration: 0.85, ease: "easeInOut" }}
                style={{
                  position: "absolute", top: 0, left: 0,
                  width: "45%", height: "100%", zIndex: 5,
                  background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.09), transparent)",
                  transform: "skewX(-18deg)", pointerEvents: "none",
                }}
              />

              {/* SAURABH — white */}
              <div style={{
                fontFamily: "'Poppins', 'Inter', sans-serif",
                fontWeight: 900,
                fontSize: "clamp(2.8rem, 9vw, 5.5rem)",
                color: "#e8f0fe",
                letterSpacing: "-1.5px", lineHeight: 1.02,
              }}>
                {first.split("").map((ch, i) => (
                  <RevealLetter key={`f${i}`} char={ch} delay={letterDelay + i * 0.065} />
                ))}
              </div>

              {/* PRAJAPATI — teal gradient */}
              <div style={{
                fontFamily: "'Poppins', 'Inter', sans-serif",
                fontWeight: 900,
                fontSize: "clamp(2.8rem, 9vw, 5.5rem)",
                background: "linear-gradient(135deg, #00d4aa 0%, #00b4d8 100%)",
                WebkitBackgroundClip: "text", backgroundClip: "text",
                WebkitTextFillColor: "transparent",
                letterSpacing: "-1.5px", lineHeight: 1.02,
                filter: "drop-shadow(0 0 22px rgba(0,212,170,0.45))",
              }}>
                {last.split("").map((ch, i) => (
                  <RevealLetter key={`l${i}`} char={ch} delay={lastStart + i * 0.065} />
                ))}
              </div>

              {/* Glowing underline */}
              <motion.div
                initial={{ scaleX: 0, opacity: 0 }}
                animate={{ scaleX: 1, opacity: 1 }}
                transition={{ delay: underlineDelay, duration: 0.9, ease: [0.4, 0, 0.2, 1] }}
                style={{
                  marginTop: "0.55rem", height: "2.5px",
                  background: "linear-gradient(90deg, transparent 0%, #00d4aa 30%, #00b4d8 70%, transparent 100%)",
                  borderRadius: "2px",
                  boxShadow: "0 0 12px #00d4aa, 0 0 30px rgba(0,212,170,0.45)",
                  transformOrigin: "center",
                }}
              />
            </div>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: taglineDelay, duration: 0.55 }}
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "0.75rem", color: "rgba(122,139,160,0.85)",
                letterSpacing: "5px", textTransform: "uppercase",
                marginTop: "1.4rem", marginBottom: "2.4rem", fontWeight: 500,
              }}
            >
              MERN Stack Developer
            </motion.p>

            {/* ─── ORBITAL ATOM ANIMATION ─── */}
            <motion.div
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: orbitalDelay, duration: 0.6, ease: "backOut" }}
              style={{ display: "flex", justifyContent: "center" }}
            >
              <OrbitalLoader />
            </motion.div>
          </div>

          {/* Bottom cyan line */}
          <div style={{
            position: "absolute", bottom: 0, left: 0, right: 0, height: "2px",
            background: "linear-gradient(90deg, transparent, #00d4aa 40%, #00b4d8 60%, transparent)",
            opacity: 0.5,
          }} />

          {/* Corner brackets */}
          {[
            { top: 20, left: 20 },
            { top: 20, right: 20 },
            { bottom: 20, left: 20 },
            { bottom: 20, right: 20 },
          ].map((pos, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 + i * 0.08 }}
              style={{
                position: "absolute", ...pos,
                width: 18, height: 18,
                borderTop:    i < 2   ? "1.5px solid rgba(0,212,170,0.5)" : "none",
                borderBottom: i >= 2  ? "1.5px solid rgba(0,212,170,0.5)" : "none",
                borderLeft:   i % 2 === 0 ? "1.5px solid rgba(0,212,170,0.5)" : "none",
                borderRight:  i % 2 !== 0 ? "1.5px solid rgba(0,212,170,0.5)" : "none",
              }}
            />
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
}