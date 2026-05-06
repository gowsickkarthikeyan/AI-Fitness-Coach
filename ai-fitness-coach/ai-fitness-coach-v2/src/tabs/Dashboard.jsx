import { useAuth } from "../context/AuthContext";
import BMIGauge from "../components/BMIGauge";
import { calcBMI, getBMICategory } from "../utils/bmi";

const DAYS = ["SUN","MON","TUE","WED","THU","FRI","SAT"];

export default function Dashboard({ plan, goal, setGoal }) {
  const { user } = useAuth();
  const todayIdx = new Date().getDay(); // 0=Sun … 6=Sat
  // Map JS day-of-week to plan index (plan starts MON=0)
  const planIdx  = todayIdx === 0 ? 6 : todayIdx - 1;

  const bmi = calcBMI(user.weight, user.height);
  const { cat: bmiCat, color: bmiColor } = getBMICategory(parseFloat(bmi));

  const today    = new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" });
  const dayName  = new Date().toLocaleDateString("en-US", { weekday: "long" });

  const stats = [
    { label: "Current Weight", value: `${user.weight} kg`, sub: "Starting weight", color: "#34d399" },
    { label: "Height",         value: `${user.height} cm`, sub: `${(user.height / 30.48).toFixed(1)} ft`, color: "#60a5fa" },
    { label: "Age",            value: user.age,             sub: "years old",  color: "#a78bfa" },
    { label: "Member Since",   value: user.joined,          sub: "Keep going!", color: "#fb923c" },
  ];

  return (
    <div style={{ display: "grid", gap: 20 }}>
      {/* Greeting */}
      <div style={{ background: "linear-gradient(135deg,#1e1a2e,#1a1f2e)", borderRadius: 16, padding: "24px 28px", border: "1px solid #1e293b", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: -20, right: -20, width: 140, height: 140, borderRadius: "50%", background: "radial-gradient(circle,#fb923c18,transparent)", pointerEvents: "none" }}/>
        <div style={{ fontSize: 11, color: "#64748b", letterSpacing: 3, textTransform: "uppercase", marginBottom: 6 }}>{today}</div>
        <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 32, letterSpacing: 2, lineHeight: 1.1, marginBottom: 8 }}>
          GOOD {new Date().getHours() < 12 ? "MORNING" : new Date().getHours() < 17 ? "AFTERNOON" : "EVENING"},{" "}
          <span style={{ color: "#fb923c" }}>{(user.name || user.username).toUpperCase()}</span>
        </div>
        <div style={{ fontSize: 14, color: "#94a3b8" }}>
          Today is <strong style={{ color: "#f1f5f9" }}>{dayName}</strong> — {plan[planIdx]?.focus} day 🔥
        </div>
      </div>

      {/* Stats row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 16 }}>
        {stats.map((s, i) => (
          <div key={i} className="card" style={{ background: "#111827", borderRadius: 14, padding: "18px 20px", border: "1px solid #1e293b", transition: "transform 0.2s, box-shadow 0.2s" }}>
            <div style={{ fontSize: 11, color: "#475569", letterSpacing: 2, textTransform: "uppercase", marginBottom: 8 }}>{s.label}</div>
            <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 28, color: s.color, letterSpacing: 1 }}>{s.value}</div>
            <div style={{ fontSize: 12, color: "#64748b", marginTop: 4 }}>{s.sub}</div>
          </div>
        ))}
      </div>

      {/* BMI + Today's Workout */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1.6fr", gap: 16 }}>
        <div style={{ background: "#111827", borderRadius: 14, padding: "22px", border: "1px solid #1e293b", display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
          <div style={{ fontSize: 11, color: "#475569", letterSpacing: 2, textTransform: "uppercase", alignSelf: "flex-start" }}>BMI Index</div>
          <BMIGauge bmi={bmi} />
          <div style={{ width: "100%", display: "flex", justifyContent: "space-between", fontSize: 10, color: "#475569" }}>
            <span>Under</span><span>Normal</span><span>Over</span><span>Obese</span>
          </div>
          <div style={{ fontSize: 12, color: "#64748b", textAlign: "center" }}>
            BMI of <strong style={{ color: bmiColor }}>{bmi}</strong> — <span style={{ color: bmiColor }}>{bmiCat}</span>
          </div>
        </div>

        <div style={{ background: "#111827", borderRadius: 14, padding: "22px", border: "1px solid #1e293b" }}>
          <div style={{ fontSize: 11, color: "#475569", letterSpacing: 2, textTransform: "uppercase", marginBottom: 16 }}>Today · {plan[planIdx]?.focus}</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {plan[planIdx]?.exercises.map((ex, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 14px", background: "#0f172a", borderRadius: 10, border: "1px solid #1e293b" }}>
                <div style={{ width: 22, height: 22, borderRadius: "50%", background: "linear-gradient(135deg,#fb923c,#f43f5e)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 700, flexShrink: 0 }}>{i + 1}</div>
                <span style={{ fontSize: 13, fontWeight: 500 }}>{ex}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Goal Toggle */}
      <div style={{ background: "#111827", borderRadius: 14, padding: "20px 22px", border: "1px solid #1e293b", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div>
          <div style={{ fontSize: 11, color: "#475569", letterSpacing: 2, textTransform: "uppercase", marginBottom: 4 }}>Fitness Goal</div>
          <div style={{ fontSize: 15, fontWeight: 600 }}>{goal === "weight_loss" ? "🔥 Weight Loss" : "💪 Muscle Gain"}</div>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          {["weight_loss", "muscle_gain"].map(g => (
            <button key={g} onClick={() => setGoal(g)} style={{
              padding: "8px 14px", borderRadius: 8, border: "1px solid #1e293b", cursor: "pointer",
              fontSize: 12, fontWeight: 600,
              background: goal === g ? "linear-gradient(135deg,#fb923c,#f43f5e)" : "#0f172a",
              color: goal === g ? "#fff" : "#64748b", transition: "all 0.2s",
            }}>{g === "weight_loss" ? "Weight Loss" : "Muscle Gain"}</button>
          ))}
        </div>
      </div>
    </div>
  );
}
