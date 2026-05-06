import { useState } from "react";
import { useAuth } from "../context/AuthContext";

const FIELD_STYLE = {
  width: "100%",
  background: "#0f172a",
  border: "1px solid #1e293b",
  borderRadius: 10,
  padding: "12px 16px",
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

function Field({ label, delay, children }) {
  return (
    <div className={`fade-up-${delay}`} style={{ display: "flex", flexDirection: "column" }}>
      <label style={LABEL_STYLE}>{label}</label>
      {children}
    </div>
  );
}

export default function Register({ onSwitchToLogin }) {
  const { register } = useAuth();
  const [form, setForm]     = useState({
    name: "", username: "", password: "", confirmPassword: "",
    age: "", height: "", weight: "", goal: "weight_loss", geminiKey: "",
  });
  const [error,   setError]   = useState("");
  const [loading, setLoading] = useState(false);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = async () => {
    setError("");
    if (!form.name || !form.username || !form.password || !form.age || !form.height || !form.weight) {
      return setError("Please fill in all required fields.");
    }
    if (form.password !== form.confirmPassword) return setError("Passwords do not match.");
    if (form.password.length < 6) return setError("Password must be at least 6 characters.");
    if (Number(form.age) < 10 || Number(form.age) > 100) return setError("Enter a valid age (10–100).");

    setLoading(true);
    await new Promise(r => setTimeout(r, 600)); // simulate async
    const result = register(form);
    setLoading(false);
    if (!result.ok) setError(result.error);
  };

  return (
    <div style={{
      minHeight: "100vh", background: "#0a0a0f",
      display: "flex", alignItems: "center", justifyContent: "center",
      padding: "32px 16px",
    }}>
      {/* Background glow */}
      <div style={{ position: "fixed", top: "10%", left: "50%", transform: "translateX(-50%)", width: 600, height: 600, borderRadius: "50%", background: "radial-gradient(circle,#fb923c08,transparent 65%)", pointerEvents: "none" }}/>

      <div style={{ width: "100%", maxWidth: 540 }}>
        {/* Logo */}
        <div className="fade-up" style={{ textAlign: "center", marginBottom: 40 }}>
          <div style={{ width: 56, height: 56, borderRadius: 16, background: "linear-gradient(135deg,#fb923c,#f43f5e)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, margin: "0 auto 16px" }}>⚡</div>
          <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 28, letterSpacing: 3, color: "#fb923c" }}>CREATE YOUR ACCOUNT</div>
          <div style={{ fontSize: 13, color: "#475569", marginTop: 4 }}>Set up your fitness profile to get started</div>
        </div>

        <div style={{ background: "#111827", borderRadius: 20, border: "1px solid #1e293b", padding: "36px 32px", display: "flex", flexDirection: "column", gap: 20 }}>

          {/* ── Personal Info ── */}
          <div className="fade-up-1" style={{ fontSize: 11, color: "#fb923c", letterSpacing: 3, textTransform: "uppercase", fontWeight: 700, paddingBottom: 8, borderBottom: "1px solid #1e293b" }}>
            Personal Info
          </div>

          <Field label="Full Name *" delay="1">
            <input value={form.name} onChange={e => set("name", e.target.value)}
              placeholder="e.g. Alex Johnson" style={FIELD_STYLE} />
          </Field>

          <div className="fade-up-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            <div>
              <label style={LABEL_STYLE}>Age *</label>
              <input type="number" value={form.age} onChange={e => set("age", e.target.value)}
                placeholder="26" min="10" max="100" style={FIELD_STYLE} />
            </div>
            <div>
              <label style={LABEL_STYLE}>Goal *</label>
              <select value={form.goal} onChange={e => set("goal", e.target.value)}
                style={{ ...FIELD_STYLE, cursor: "pointer" }}>
                <option value="weight_loss">🔥 Weight Loss</option>
                <option value="muscle_gain">💪 Muscle Gain</option>
              </select>
            </div>
          </div>

          <div className="fade-up-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            <div>
              <label style={LABEL_STYLE}>Height (cm) *</label>
              <input type="number" value={form.height} onChange={e => set("height", e.target.value)}
                placeholder="178" style={FIELD_STYLE} />
            </div>
            <div>
              <label style={LABEL_STYLE}>Weight (kg) *</label>
              <input type="number" value={form.weight} onChange={e => set("weight", e.target.value)}
                placeholder="82.0" step="0.1" style={FIELD_STYLE} />
            </div>
          </div>

          {/* ── Account ── */}
          <div className="fade-up-3" style={{ fontSize: 11, color: "#fb923c", letterSpacing: 3, textTransform: "uppercase", fontWeight: 700, paddingBottom: 8, borderBottom: "1px solid #1e293b", marginTop: 4 }}>
            Account
          </div>

          <Field label="Username *" delay="3">
            <input value={form.username} onChange={e => set("username", e.target.value)}
              placeholder="alex_fit" autoComplete="username" style={FIELD_STYLE} />
          </Field>

          <div className="fade-up-4" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            <div>
              <label style={LABEL_STYLE}>Password *</label>
              <input type="password" value={form.password} onChange={e => set("password", e.target.value)}
                placeholder="min 6 chars" autoComplete="new-password" style={FIELD_STYLE} />
            </div>
            <div>
              <label style={LABEL_STYLE}>Confirm Password *</label>
              <input type="password" value={form.confirmPassword} onChange={e => set("confirmPassword", e.target.value)}
                placeholder="repeat password" autoComplete="new-password" style={FIELD_STYLE} />
            </div>
          </div>

          {/* ── Gemini API Key ── */}
          <div className="fade-up-4" style={{ fontSize: 11, color: "#fb923c", letterSpacing: 3, textTransform: "uppercase", fontWeight: 700, paddingBottom: 8, borderBottom: "1px solid #1e293b", marginTop: 4 }}>
            AI Coach (Optional)
          </div>

          <Field label="Gemini API Key" delay="5">
            <input value={form.geminiKey} onChange={e => set("geminiKey", e.target.value)}
              placeholder="AIza..." type="password" autoComplete="off" style={FIELD_STYLE} />
            <div style={{ fontSize: 11, color: "#475569", marginTop: 6, lineHeight: 1.5 }}>
              Get a free key at{" "}
              <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noreferrer"
                style={{ color: "#fb923c", textDecoration: "none" }}>aistudio.google.com</a>.
              Without it, the AI chat uses built-in keyword responses.
            </div>
          </Field>

          {/* Error */}
          {error && (
            <div style={{ background: "#f43f5e18", border: "1px solid #f43f5e44", borderRadius: 10, padding: "10px 14px", fontSize: 13, color: "#f87171" }}>
              ⚠ {error}
            </div>
          )}

          {/* Submit */}
          <button onClick={handleSubmit} disabled={loading} style={{
            width: "100%", padding: "14px", borderRadius: 12, border: "none",
            background: "linear-gradient(135deg,#fb923c,#f43f5e)",
            color: "#fff", fontWeight: 700, fontSize: 15, cursor: loading ? "not-allowed" : "pointer",
            opacity: loading ? 0.8 : 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 10,
            transition: "opacity 0.2s", marginTop: 4,
          }}>
            {loading ? <><span className="spinner"/> Creating account…</> : "Create Account →"}
          </button>

          <div style={{ textAlign: "center", fontSize: 13, color: "#475569" }}>
            Already have an account?{" "}
            <button className="auth-link" onClick={onSwitchToLogin} style={{
              background: "none", border: "none", color: "#94a3b8", cursor: "pointer", fontWeight: 600, fontSize: 13, transition: "color 0.15s",
            }}>Sign in</button>
          </div>
        </div>
      </div>
    </div>
  );
}
