import { getBMICategory } from "../utils/bmi";

export default function BMIGauge({ bmi }) {
  const { cat, color } = getBMICategory(parseFloat(bmi));
  const pct   = Math.min(Math.max((parseFloat(bmi) - 15) / (40 - 15), 0), 1);
  const angle = -135 + pct * 270;

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
      <div style={{ position: "relative", width: 120, height: 70 }}>
        <svg width="120" height="70" viewBox="0 0 120 70">
          <path d="M10,65 A55,55 0 0,1 110,65" fill="none" stroke="#1e293b" strokeWidth="10" strokeLinecap="round"/>
          <path d="M10,65 A55,55 0 0,1 110,65" fill="none" stroke={color} strokeWidth="10" strokeLinecap="round"
            strokeDasharray={`${pct * 172} 172`} style={{ transition: "stroke-dasharray 1s ease" }}/>
          <g transform={`rotate(${angle},60,65)`}>
            <line x1="60" y1="65" x2="60" y2="22" stroke={color} strokeWidth="2.5" strokeLinecap="round"/>
            <circle cx="60" cy="65" r="4" fill={color}/>
          </g>
        </svg>
      </div>
      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: 28, fontWeight: 800, color, fontFamily: "'Bebas Neue', sans-serif", letterSpacing: 2 }}>{bmi}</div>
        <div style={{ fontSize: 11, color: "#94a3b8", fontWeight: 600, letterSpacing: 2, textTransform: "uppercase" }}>{cat}</div>
      </div>
    </div>
  );
}
