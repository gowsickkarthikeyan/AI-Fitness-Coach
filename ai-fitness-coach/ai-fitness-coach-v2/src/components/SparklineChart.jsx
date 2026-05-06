import { useEffect, useRef } from "react";

export default function SparklineChart({ data }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || data.length < 2) return;
    const ctx  = canvas.getContext("2d");
    const W    = canvas.width, H = canvas.height;
    const vals = data.map(d => d.weight);
    const min  = Math.min(...vals) - 0.5, max = Math.max(...vals) + 0.5;
    const xStep  = W / (vals.length - 1);
    const yScale = v => H - ((v - min) / (max - min)) * H * 0.85 - H * 0.05;

    ctx.clearRect(0, 0, W, H);

    // Gradient fill
    const grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, "rgba(251,146,60,0.35)");
    grad.addColorStop(1, "rgba(251,146,60,0)");
    ctx.beginPath();
    vals.forEach((v, i) => { const x = i * xStep, y = yScale(v); i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); });
    ctx.lineTo((vals.length - 1) * xStep, H);
    ctx.lineTo(0, H);
    ctx.closePath();
    ctx.fillStyle = grad;
    ctx.fill();

    // Line
    ctx.beginPath();
    vals.forEach((v, i) => { const x = i * xStep, y = yScale(v); i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); });
    ctx.strokeStyle = "#fb923c"; ctx.lineWidth = 2.5; ctx.lineJoin = "round"; ctx.stroke();

    // Dots
    vals.forEach((v, i) => {
      ctx.beginPath();
      ctx.arc(i * xStep, yScale(v), 3.5, 0, Math.PI * 2);
      ctx.fillStyle = i === vals.length - 1 ? "#fb923c" : "#1e1e2e";
      ctx.strokeStyle = "#fb923c"; ctx.lineWidth = 2;
      ctx.fill(); ctx.stroke();
    });
  }, [data]);

  return (
    <div style={{ width: "100%", overflowX: "auto" }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
        {data.map((d, i) => (
          <span key={i} style={{ fontSize: 9, color: "#64748b", textTransform: "uppercase", letterSpacing: 1 }}>{d.date}</span>
        ))}
      </div>
      <canvas ref={canvasRef} width={600} height={120} style={{ width: "100%", height: 120 }} />
    </div>
  );
}
