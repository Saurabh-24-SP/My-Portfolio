import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function Cursor() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const outerX = useSpring(mouseX, { stiffness: 140, damping: 20 });
  const outerY = useSpring(mouseY, { stiffness: 140, damping: 20 });
  const innerX = useSpring(mouseX, { stiffness: 600, damping: 30 });
  const innerY = useSpring(mouseY, { stiffness: 600, damping: 30 });

  const outerRef = useRef(null);

  useEffect(() => {
    const move = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const handleOver = (e) => {
      const el = e.target.closest("a, button, [role='button'], input, textarea, select, label");
      if (el && outerRef.current) {
        outerRef.current.style.width = "52px";
        outerRef.current.style.height = "52px";
        outerRef.current.style.borderColor = "var(--primary)";
        outerRef.current.style.boxShadow = "var(--neon2)";
        outerRef.current.style.background = "rgba(0,212,170,0.08)";
      }
    };

    const handleOut = () => {
      if (outerRef.current) {
        outerRef.current.style.width = "36px";
        outerRef.current.style.height = "36px";
        outerRef.current.style.borderColor = "rgba(0,212,170,0.5)";
        outerRef.current.style.boxShadow = "none";
        outerRef.current.style.background = "transparent";
      }
    };

    window.addEventListener("mousemove", move);
    document.addEventListener("mouseover", handleOver);
    document.addEventListener("mouseout", handleOut);

    return () => {
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseover", handleOver);
      document.removeEventListener("mouseout", handleOut);
    };
  }, [mouseX, mouseY]);

  return (
    <>
      {/* Outer ring */}
      <motion.div
        ref={outerRef}
        style={{
          position: "fixed",
          left: outerX,
          top: outerY,
          width: "36px",
          height: "36px",
          borderRadius: "50%",
          border: "1.5px solid rgba(0,212,170,0.5)",
          pointerEvents: "none",
          zIndex: 99998,
          transform: "translate(-50%, -50%)",
          transition: "width 0.2s, height 0.2s, border-color 0.2s, box-shadow 0.2s, background 0.2s",
        }}
      />
      {/* Inner dot */}
      <motion.div
        style={{
          position: "fixed",
          left: innerX,
          top: innerY,
          width: "7px",
          height: "7px",
          borderRadius: "50%",
          background: "var(--primary)",
          pointerEvents: "none",
          zIndex: 99999,
          transform: "translate(-50%, -50%)",
          boxShadow: "0 0 10px rgba(0,212,170,0.8)",
        }}
      />
    </>
  );
}