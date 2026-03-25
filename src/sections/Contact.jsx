import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { personalInfo } from "../data/portfolioData";
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaLinkedin, FaGithub, FaInstagram, FaPaperPlane, FaCheckCircle } from "react-icons/fa";


function FloatingInput({ label, type = "text", value, onChange, required, rows }) {
  const [focused, setFocused] = useState(false);
  const hasValue = value && value.length > 0;
  const isActive = focused || hasValue;
  const Tag = rows ? "textarea" : "input";

  return (
    <div style={{ position: "relative", marginBottom: "1.4rem" }}>
      <Tag
        type={type}
        value={value}
        onChange={onChange}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        required={required}
        rows={rows}
        style={{
          width: "100%",
          background: focused ? "rgba(0,212,170,0.06)" : "var(--glass)",
          border: "1px solid",
          borderColor: focused ? "var(--primary)" : "var(--border)",
          borderRadius: "14px",
          padding: rows ? "1.5rem 1.2rem 0.8rem" : "1.4rem 1.2rem 0.6rem",
          color: "var(--text)",
          fontSize: "0.92rem",
          fontFamily: "'Inter', sans-serif",
          outline: "none",
          resize: rows ? "vertical" : undefined,
          transition: "border-color 0.25s, background 0.25s, box-shadow 0.25s",
          boxShadow: focused ? "var(--neon)" : "none",
          minHeight: rows ? "120px" : undefined,
        }}
      />
      <label style={{
        position: "absolute",
        left: "1.2rem",
        top: isActive ? "0.45rem" : "50%",
        transform: rows ? (isActive ? "none" : "translateY(10px)") : `translateY(${isActive ? "0" : "-50%"})`,
        fontSize: isActive ? "0.68rem" : "0.88rem",
        color: focused ? "var(--primary)" : "var(--muted)",
        fontWeight: isActive ? 600 : 400,
        letterSpacing: isActive ? "0.5px" : "0",
        textTransform: isActive ? "uppercase" : "none",
        transition: "all 0.22s cubic-bezier(0.4,0,0.2,1)",
        pointerEvents: "none",
        background: "transparent",
      }}>
        {label}
      </label>
    </div>
  );
}

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const set = (field) => (e) => setForm(f => ({ ...f, [field]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    await new Promise(r => setTimeout(r, 1800)); // simulate
    const subject = encodeURIComponent(form.subject || "Portfolio Contact");
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`);
    window.open(`mailto:${personalInfo.email}?subject=${subject}&body=${body}`);
    setSending(false);
    setSent(true);
    setForm({ name: "", email: "", subject: "", message: "" });
    setTimeout(() => setSent(false), 5000);
  };

  const infoItems = [
    { icon: <FaEnvelope size={15} />, label: "Email", val: personalInfo.email, href: `mailto:${personalInfo.email}`, color: "#e74c3c" },
    { icon: <FaPhoneAlt size={14} />, label: "Phone", val: personalInfo.phone, href: `tel:${personalInfo.phone}`, color: "var(--primary)" },
    { icon: <FaMapMarkerAlt size={15} />, label: "Location", val: personalInfo.location, href: null, color: "#3b82f6" },
  ];


  return (
    <section id="contact">
      <motion.div className="section-header"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}>
        <p className="sec-label">Get in Touch</p>
        <h2 className="sec-title">Let's <span>Connect</span></h2>
      </motion.div>

      <div style={{
        display: "grid",
        gridTemplateColumns: "1fr 1.4fr",
        gap: "3rem", alignItems: "start",
        maxWidth: "1000px", margin: "0 auto",
      }} className="contact-grid">

        {/* LEFT — Info */}
        <motion.div
          initial={{ opacity: 0, x: -32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ display: "flex", flexDirection: "column", gap: "1.8rem" }}
        >
          <div>
            <h3 style={{ fontFamily: "'Poppins', 'Inter', sans-serif", fontSize: "1.4rem", fontWeight: 800, color: "var(--text)", marginBottom: "0.8rem" }}>
              Ready to collaborate?
            </h3>
            <p style={{ fontSize: "0.92rem", color: "var(--muted)", lineHeight: 1.85 }}>
              Open to full-time roles, freelance projects, and exciting collaborations. Let's build something great together!
            </p>
          </div>

          {/* Contact cards */}
          <div style={{ display: "flex", flexDirection: "column", gap: "0.8rem" }}>
            {infoItems.map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ x: 6 }}
                onClick={() => item.href && window.open(item.href)}
                style={{
                  display: "flex", alignItems: "center", gap: "1rem",
                  padding: "1rem 1.2rem", borderRadius: "14px",
                  border: "1px solid var(--border)", background: "var(--glass)",
                  backdropFilter: "blur(16px)", transition: "var(--transition)",
                  cursor: item.href ? "pointer" : "default",
                }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--border2)"; e.currentTarget.style.boxShadow = "var(--neon)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.boxShadow = "none"; }}
              >
                <div style={{
                  width: "44px", height: "44px", borderRadius: "12px",
                  background: `${item.color}22`,
                  border: `1px solid ${item.color}44`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: item.color, fontSize: "1rem", flexShrink: 0,
                }}>
                  {item.icon}
                </div>
                <div>
                  <div style={{ fontSize: "0.67rem", color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "2px" }}>{item.label}</div>
                  <div style={{ fontSize: "0.85rem", fontWeight: 600, color: "var(--text)" }}>{item.val}</div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Social */}
          <div>
            <p style={{ fontSize: "0.8rem", color: "var(--muted)", marginBottom: "0.9rem", textTransform: "uppercase", letterSpacing: "1.5px" }}>Follow Me</p>
            <div style={{ display: "flex", gap: "0.8rem" }}>
              {[
                { icon: <FaLinkedin size={17} />, href: personalInfo.linkedin },
                { icon: <FaGithub size={17} />, href: personalInfo.github },
                { icon: <FaInstagram size={17} />, href: personalInfo.instagram || "https://instagram.com" },
                { icon: <FaEnvelope size={17} />, href: `mailto:${personalInfo.email}` },
              ].map((s, i) => (
                <motion.a
                  key={i}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ y: -4, scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  style={{
                    width: "46px", height: "46px", borderRadius: "12px",
                    background: "var(--glass)", border: "1px solid var(--border)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    color: "var(--muted)", fontSize: "1.05rem",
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
        </motion.div>

        {/* RIGHT — Form */}
        <motion.div
          initial={{ opacity: 0, x: 32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{
            background: "var(--glass)",
            border: "1px solid var(--border)",
            borderRadius: "24px", padding: "2.2rem",
            backdropFilter: "blur(20px)",
          }}
        >
          <AnimatePresence mode="wait">
            {sent ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                style={{
                  textAlign: "center", padding: "3rem 1rem",
                  display: "flex", flexDirection: "column", alignItems: "center", gap: "1rem",
                }}
              >
                <motion.div
                  animate={{ scale: [0.8, 1.1, 1] }}
                  transition={{ duration: 0.5 }}
                  style={{ fontSize: "3.5rem", color: "var(--primary)" }}
                >
                  <FaCheckCircle />
                </motion.div>
                <h3 style={{ fontFamily: "'Poppins', 'Inter', sans-serif", fontSize: "1.3rem", fontWeight: 800, color: "var(--text)" }}>
                  Message Sent! ✨
                </h3>
                <p style={{ fontSize: "0.88rem", color: "var(--muted)", lineHeight: 1.8 }}>
                  Thanks for reaching out! I'll get back to you within 24 hours.
                </p>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                onSubmit={handleSubmit}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <h3 style={{ fontFamily: "'Poppins', 'Inter', sans-serif", fontSize: "1.2rem", fontWeight: 800, color: "var(--text)", marginBottom: "1.8rem" }}>
                  Send a Message
                </h3>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 1rem" }}>
                  <FloatingInput label="Your Name" value={form.name} onChange={set("name")} required />
                  <FloatingInput label="Email Address" type="email" value={form.email} onChange={set("email")} required />
                </div>

                <FloatingInput label="Subject" value={form.subject} onChange={set("subject")} />
                <FloatingInput label="Your Message" value={form.message} onChange={set("message")} required rows={5} />

                <motion.button
                  type="submit"
                  disabled={sending}
                  className="btn-primary"
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  style={{
                    width: "100%", justifyContent: "center",
                    fontSize: "0.92rem", padding: "0.95rem",
                    opacity: sending ? 0.8 : 1,
                    cursor: sending ? "not-allowed" : "pointer",
                  }}
                >
                  {sending ? (
                    <>
                      <motion.span
                        animate={{ rotate: 360 }}
                        transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
                        style={{ display: "inline-block" }}
                      >⚙️</motion.span>
                      Sending...
                    </>
                  ) : (
                    <><FaPaperPlane /> Send Message</>
                  )}
                </motion.button>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 800px) {
          .contact-grid {
            grid-template-columns: 1fr !important;
          }
        }
        @media (max-width: 480px) {
          .contact-grid > div:last-child form > div:first-of-type {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}