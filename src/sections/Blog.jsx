import { motion } from "framer-motion";

export default function Blog() {
    return (
        <section id="blog">
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
                <p className="sec-label">— Blog</p>
                <h2 className="sec-title">My <span>Writings</span></h2>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="glass"
                    style={{
                        padding: "6rem 2rem", borderRadius: "24px",
                        display: "flex", flexDirection: "column",
                        alignItems: "center", justifyContent: "center", textAlign: "center",
                    }}
                >
                    <div style={{ fontSize: "3.5rem", marginBottom: "1.5rem", animation: "float 3s ease-in-out infinite" }}>✍️</div>
                    <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: "2rem", fontWeight: 800, marginBottom: "1rem", background: "linear-gradient(135deg, var(--primary), var(--primary3))", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                        Coming Soon
                    </h3>
                    <p style={{ fontSize: "0.92rem", color: "var(--muted)", lineHeight: 1.8, maxWidth: "460px", marginBottom: "2rem" }}>
                        I will soon start sharing my thoughts, tutorials and experiences about web development. Stay tuned!
                    </p>
                    <div style={{ display: "flex", gap: "0.6rem", flexWrap: "wrap", justifyContent: "center" }}>
                        {["React Tips", "Node.js", "MERN Stack", "Web Dev"].map(tag => (
                            <span key={tag} style={{
                                padding: "0.35rem 1rem", borderRadius: "100px",
                                background: "rgba(0,212,170,0.08)", border: "1px solid rgba(0,212,170,0.2)",
                                fontSize: "0.75rem", color: "var(--primary)", fontWeight: 500,
                            }}>
                                {tag}
                            </span>
                        ))}
                    </div>
                    <style>{`@keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-10px)} }`}</style>
                </motion.div>
            </motion.div>
        </section>
    );
}