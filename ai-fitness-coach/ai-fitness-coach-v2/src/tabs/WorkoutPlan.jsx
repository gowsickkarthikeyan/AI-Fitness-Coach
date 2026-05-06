import { useState } from "react";

export default function WorkoutPlan({ plan, goal }) {
  const todayPlanIdx = (() => {
    const d = new Date().getDay(); // 0=Sun
    return d === 0 ? 6 : d - 1;
  })();
  const [selectedIdx, setSelectedIdx] = useState(todayPlanIdx);

  return (
    <div style={{ display: "grid", gap: 20 }}>
      <div>
        <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 28, letterSpacing: 2, color: "#fb923c" }}>WEEKLY WORKOUT SPLIT</div>
        <div style={{ fontSize: 13, color: "#64748b" }}>{goal === "weight_loss" ? "Fat Loss Protocol · 5 Training Days" : "Hypertrophy Protocol · 5 Training Days"}</div>
      </div>
      <div style={{ display: "grid", gap: 10 }}>
        {plan.map((p, i) => (
          <div key={i} className="workout-day" onClick={() => setSelectedIdx(i)} style={{
            background: i === selectedIdx ? "linear-gradient(135deg,#1a1f2e,#1e1a2e)" : "#111827",
            border: `1px solid ${i === selectedIdx ? "#fb923c44" : "#1e293b"}`,
            borderRadius: 12, padding: "16px 20px", cursor: "pointer", transition: "all 0.2s",
            display: "grid", gridTemplateColumns: "60px 140px 1fr", gap: 16, alignItems: "center",
          }}>
            <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 22, letterSpacing: 2, color: i === selectedIdx ? "#fb923c" : "#475569" }}>{p.day}</div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: i === selectedIdx ? "#f1f5f9" : "#94a3b8", marginBottom: 2 }}>{p.focus}</div>
              <div style={{ fontSize: 11, color: "#475569" }}>{p.exercises.length} exercises{i === todayPlanIdx ? " · Today" : ""}</div>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {p.exercises.map((ex, j) => (
                <span key={j} style={{ fontSize: 11, padding: "3px 8px", borderRadius: 20, background: i === selectedIdx ? "#fb923c18" : "#0f172a", color: i === selectedIdx ? "#fb923c" : "#64748b", border: `1px solid ${i === selectedIdx ? "#fb923c33" : "#1e293b"}` }}>{ex}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
