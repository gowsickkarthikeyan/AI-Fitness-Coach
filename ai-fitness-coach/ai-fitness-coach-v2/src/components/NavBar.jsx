const TABS = [
  { id: "dashboard", label: "Dashboard",    icon: "◈" },
  { id: "workout",   label: "Workout Plan", icon: "⚡" },
  { id: "chat",      label: "AI Coach",     icon: "🤖" },
  { id: "progress",  label: "Progress",     icon: "📈" },
];

export default function NavBar({ tab, setTab }) {
  return (
    <nav style={{ display: "flex", gap: 4, padding: "12px 24px", borderBottom: "1px solid #0f172a" }}>
      {TABS.map(t => (
        <button key={t.id} className="tab-btn" onClick={() => setTab(t.id)} style={{
          padding: "8px 16px", border: "none", borderRadius: 8, cursor: "pointer",
          fontSize: 13, fontWeight: 500,
          background:   tab === t.id ? "linear-gradient(135deg,#fb923c22,#f43f5e11)" : "transparent",
          color:        tab === t.id ? "#fb923c" : "#64748b",
          borderBottom: tab === t.id ? "2px solid #fb923c" : "2px solid transparent",
          transition: "all 0.15s", display: "flex", alignItems: "center", gap: 6,
        }}>{t.icon} {t.label}</button>
      ))}
    </nav>
  );
}
