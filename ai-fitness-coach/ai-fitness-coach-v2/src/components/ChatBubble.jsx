export default function ChatBubble({ msg, isAI }) {
  return (
    <div style={{ display: "flex", justifyContent: isAI ? "flex-start" : "flex-end", marginBottom: 12 }}>
      {isAI && (
        <div style={{ width: 28, height: 28, borderRadius: "50%", background: "linear-gradient(135deg,#fb923c,#f43f5e)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, marginRight: 8, flexShrink: 0, marginTop: 2 }}>🤖</div>
      )}
      <div style={{
        maxWidth: "75%", padding: "10px 14px",
        borderRadius: isAI ? "4px 16px 16px 16px" : "16px 4px 16px 16px",
        background: isAI ? "#1e293b" : "linear-gradient(135deg,#fb923c,#f43f5e)",
        color: "#f1f5f9", fontSize: 13, lineHeight: 1.65, fontFamily: "'Crimson Pro', serif",
        whiteSpace: "pre-wrap",
      }}>{msg}</div>
    </div>
  );
}
