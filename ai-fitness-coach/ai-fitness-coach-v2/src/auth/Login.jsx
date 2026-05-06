import { useState } from "react";
import { useAuth } from "../context/AuthContext";

const FIELD_STYLE = {
  width: "100%",
  background: "#0f172a",
  border: "1px solid #1e293b",
  borderRadius: 10,
  padding: "13px 16px",
  color: "#f1f5f9",
  fontSize: 14,
  transition: "border-color 0.2s",
};

const LABEL_STYLE = {
  display: "block",
  fontSize: 11,
  color: "#64748b",
  letterSpacing: 2,
  textTransform: "uppercase",
  marginBottom: 6,
  fontWeight: 600,
};

export default function Login({ onSwitchToRegister }) {
  const { login } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error,    setError]    = useState("");
  const [loading,  setLoading]  = useState(false);

  const handleLogin = async () => {
    setError("");
    if (!username || !password) return setError("Please enter username and password.");
    setLoading(true);
    await new Promise(r => setTimeout(r, 500));
    const result = login(username, password);
    setLoading(false);
    if (!result.ok) setError(result.error);
  };

  return (
    <div style={{
      minHeight: "100vh", background: "#0a0a0f",
      display: "flex", alignItems: "center", justifyContent: "center",
      padding: "32px 16px",
    }}>
      {/* Ambient glow */}
      <div style={{ position: "fixed", top: "20%", left: "50%", transform: "translateX(-50%)", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle,#fb923c0a,transparent 70%)", pointerEvents: "none" }}/>

      <div style={{ width: "100%", maxWidth: 420 }}>
        {/* Logo */}
        <div className="fade-up" style={{ textAlign: "center", marginBottom: 40 }}>
          <div style={{ width: 64, height: 64, borderRadius: 20, background: "linear-gradient(135deg,#fb923c,#f43f5e)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 30, margin: "0 auto 16px", animation: "pulse-ring 2s infinite" }}>⚡</div>
          <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 32, letterSpacing: 3, color: "#fb923c", lineHeight: 1 }}>AI FITNESS COACH</div>
          <div style={{ fontSize: 13, color: "#475569", marginTop: 8, letterSpacing: 1 }}>Sign in to your account</div>
        </div>

        <div style={{ background: "#111827", borderRadius: 20, border: "1px solid #1e293b", padding: "36px 32px", display: "flex", flexDirection: "column", gap: 20 }}>
          {/* Username */}
          <div className="fade-up-1">
            <label style={LABEL_STYLE}>Username</label>
            <input
              value={username}
              onChange={e => setUsername(e.target.value)}
              onKeyDown={e => e.key === "Enter" && handleLogin()}
              placeholder="your_username"
              autoComplete="username"
              style={FIELD_STYLE}
            />
          </div>

          {/* Password */}
          <div className="fade-up-2">
            <label style={LABEL_STYLE}>Password</label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              onKeyDown={e => e.key === "Enter" && handleLogin()}
              placeholder="••••••••"
              autoComplete="current-password"
              style={FIELD_STYLE}
            />
          </div>

          {/* Error */}
          {error && (
            <div style={{ background: "#f43f5e18", border: "1px solid #f43f5e44", borderRadius: 10, padding: "10px 14px", fontSize: 13, color: "#f87171" }}>
              ⚠ {error}
            </div>
          )}

          {/* Submit */}
          <button onClick={handleLogin} disabled={loading} style={{
            width: "100%", padding: "14px", borderRadius: 12, border: "none",
            background: "linear-gradient(135deg,#fb923c,#f43f5e)",
            color: "#fff", fontWeight: 700, fontSize: 15, cursor: loading ? "not-allowed" : "pointer",
            opacity: loading ? 0.8 : 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 10,
            transition: "opacity 0.2s",
          }}>
            {loading ? <><span className="spinner"/> Signing in…</> : "Sign In →"}
          </button>

          <div style={{ textAlign: "center", fontSize: 13, color: "#475569" }}>
            New here?{" "}
            <button className="auth-link" onClick={onSwitchToRegister} style={{
              background: "none", border: "none", color: "#94a3b8", cursor: "pointer",
              fontWeight: 600, fontSize: 13, transition: "color 0.15s",
            }}>Create an account</button>
          </div>
        </div>

        {/* Demo hint */}
        <div className="fade-up-3" style={{ marginTop: 16, textAlign: "center", fontSize: 12, color: "#334155" }}>
          Accounts are stored locally in your browser.
        </div>
      </div>
    </div>
  );
}
