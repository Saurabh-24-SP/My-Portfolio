import { useTheme } from "../context/ThemeContext";

export default function ThemeToggle() {
    const { theme, toggleTheme } = useTheme();

    return (
        <button
            onClick={toggleTheme}
            title="Toggle theme"
            style={{ background: "none", border: "none", cursor: "pointer", padding: 0 }}
        >
            <div style={{
                width: "52px", height: "28px", borderRadius: "100px",
                border: "1px solid var(--border2)",
                background: "var(--glass)",
                backdropFilter: "blur(12px)",
                display: "flex", alignItems: "center", padding: "3px",
                transition: "all 0.4s ease",
                boxShadow: theme === "light" ? "var(--neon)" : "none",
            }}>
                <div style={{
                    width: "22px", height: "22px", borderRadius: "50%",
                    background: "linear-gradient(135deg, var(--primary), var(--primary3))",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "0.7rem",
                    transform: theme === "light" ? "translateX(24px)" : "translateX(0)",
                    transition: "transform 0.4s cubic-bezier(0.34,1.56,0.64,1)",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.3)",
                }}>
                    {theme === "dark" ? "🌙" : "☀️"}
                </div>
            </div>
        </button>
    );
}