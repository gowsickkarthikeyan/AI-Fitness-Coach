import { useAuth } from "../context/AuthContext";

export default function Header({ goal, setGoal }) {
  const { user, logout } = useAuth();

  return (
    <header style={{
      borderBottom: "1px solid #1e293b", padding: "0 24px",
      display: "flex", alignItems: "center", justifyContent: "space-between",
      height: 64, position: "sticky", top: 0,
      background: "#0a0a0fee", backdropFilter: "blur(12px)", zIndex: 100,
    }}>
      {/* Logo */}
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{ width: 36, height: 36, borderRadius: 10, background: "linear-gradient(135deg,#fb923c,#f43f5e)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>⚡</div>
        <div>
          <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 18, letterSpacing: 2, color: "#fb923c", lineHeight: 1 }}>AI FITNESS COACH</div>
          <div style={{ fontSize: 9, color: "#475569", letterSpacing: 3, textTransform: "uppercase" }}>v3 · gemini powered</div>
        </div>
      </div>

      {/* Right side */}
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontSize: 13, fontWeight: 600 }}>{user?.name || user?.username}</div>
          <div style={{ fontSize: 11, color: "#64748b" }}>
            {goal === "weight_loss" ? "🔥 Weight Loss" : "💪 Muscle Gain"}
          </div>
        </div>
        <div style={{ width: 36, height: 36, borderRadius: "50%", background: "linear-gradient(135deg,#334155,#1e293b)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>👤</div>
        <button onClick={logout} className="btn-ghost" style={{
          padding: "6px 12px", borderRadius: 8, border: "1px solid #1e293b",
          background: "transparent", color: "#64748b", fontSize: 12, cursor: "pointer",
          transition: "background 0.15s",
        }}>Sign out</button>
      </div>
    </header>
  );
}
