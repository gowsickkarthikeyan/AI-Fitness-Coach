import SparklineChart from "../components/SparklineChart";
import { useAuth } from "../context/AuthContext";

export default function Progress({ progressData, setProgressData, newWeight, setNewWeight }) {
  const { user } = useAuth();

  const logWeight = () => {
    if (!newWeight || isNaN(newWeight)) return;
    const today = new Date().toLocaleDateString("en-US", { month: "short", day: "numeric" });
    const entry = { date: today, weight: parseFloat(newWeight) };
    setProgressData(d => [...d, entry]);
    setNewWeight("");
  };

  const start   = progressData[0]?.weight   ?? user.weight;
  const current = progressData[progressData.length - 1]?.weight ?? user.weight;
  const lost    = (start - current).toFixed(1);

  const summaryStats = [
    { label: "Starting",    value: `${start} kg`,   color: "#94a3b8" },
    { label: "Current",     value: `${current} kg`, color: "#fb923c" },
    { label: "Change",      value: `${lost > 0 ? "−" : "+"}${Math.abs(lost)} kg`, color: lost > 0 ? "#34d399" : "#f87171" },
    { label: "Entries",     value: progressData.length, color: "#60a5fa" },
  ];

  return (
    <div style={{ display: "grid", gap: 20 }}>
      <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 28, letterSpacing: 2, color: "#fb923c" }}>WEIGHT PROGRESS</div>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 14 }}>
        {summaryStats.map((s, i) => (
          <div key={i} style={{ background: "#111827", borderRadius: 12, padding: "16px 18px", border: "1px solid #1e293b" }}>
            <div style={{ fontSize: 10, color: "#475569", letterSpacing: 2, textTransform: "uppercase", marginBottom: 6 }}>{s.label}</div>
            <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 26, color: s.color, letterSpacing: 1 }}>{s.value}</div>
          </div>
        ))}
      </div>

      {/* Chart */}
      {progressData.length >= 2 ? (
        <div style={{ background: "#111827", borderRadius: 14, padding: "22px", border: "1px solid #1e293b" }}>
          <div style={{ fontSize: 11, color: "#475569", letterSpacing: 2, textTransform: "uppercase", marginBottom: 18 }}>Weight Trend (kg)</div>
          <SparklineChart data={progressData} />
        </div>
      ) : (
        <div style={{ background: "#111827", borderRadius: 14, padding: "22px", border: "1px solid #1e293b", textAlign: "center", color: "#475569", fontSize: 13 }}>
          Log at least 2 weights to see your trend chart 📈
        </div>
      )}

      {/* Log weight */}
      <div style={{ background: "#111827", borderRadius: 14, padding: "22px", border: "1px solid #1e293b" }}>
        <div style={{ fontSize: 11, color: "#475569", letterSpacing: 2, textTransform: "uppercase", marginBottom: 16 }}>Log Today's Weight</div>
        <div style={{ display: "flex", gap: 10 }}>
          <input
            value={newWeight}
            onChange={e => setNewWeight(e.target.value)}
            onKeyDown={e => e.key === "Enter" && logWeight()}
            type="number" step="0.1" placeholder="e.g. 78.1"
            style={{ flex: 1, background: "#0f172a", border: "1px solid #1e293b", borderRadius: 10, padding: "12px 16px", color: "#f1f5f9", fontSize: 14 }}
          />
          <button onClick={logWeight} style={{ background: "linear-gradient(135deg,#fb923c,#f43f5e)", border: "none", borderRadius: 10, padding: "12px 20px", color: "#fff", fontWeight: 700, cursor: "pointer", fontSize: 14 }}>Log Weight</button>
        </div>
      </div>

      {/* History */}
      <div style={{ background: "#111827", borderRadius: 14, padding: "22px", border: "1px solid #1e293b" }}>
        <div style={{ fontSize: 11, color: "#475569", letterSpacing: 2, textTransform: "uppercase", marginBottom: 14 }}>History</div>
        <div style={{ display: "grid", gap: 8 }}>
          {[...progressData].reverse().map((d, i) => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 14px", background: "#0f172a", borderRadius: 8, border: "1px solid #1e293b" }}>
              <span style={{ fontSize: 13, color: "#64748b" }}>{d.date}</span>
              <span style={{ fontSize: 14, fontWeight: 600, color: i === 0 ? "#fb923c" : "#94a3b8" }}>{d.weight} kg</span>
            </div>
          ))}
          {progressData.length === 0 && (
            <div style={{ textAlign: "center", color: "#334155", fontSize: 13, padding: 20 }}>No entries yet. Log your first weight above!</div>
          )}
        </div>
      </div>
    </div>
  );
}
