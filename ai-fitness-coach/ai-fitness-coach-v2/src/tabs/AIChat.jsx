import { useState, useRef, useEffect } from "react";
import ChatBubble from "../components/ChatBubble";
import { useAuth } from "../context/AuthContext";
import { askGemini } from "../utils/gemini";
import { calcBMI, getBMICategory } from "../utils/bmi";
import { KEYWORD_RESPONSES } from "../data/mockData";

const SUGGESTIONS = ["What's my BMI?", "Give me diet advice", "Workout tips", "How's my progress?"];

export default function AIChat({ progressData }) {
  const { user } = useAuth();
  const bmi = calcBMI(user.weight, user.height);
  const { cat: bmiCat } = getBMICategory(parseFloat(bmi));
  const weightLost = (user.weight - (progressData[progressData.length - 1]?.weight ?? user.weight)).toFixed(1);

  const [chatMsgs,  setChatMsgs]  = useState([
    { text: `Hey ${user.name || user.username}! I'm your AI Fitness Coach${user.geminiKey ? " powered by Gemini 🤖✨" : ""}. Ask me anything about your BMI, diet, workout plan, or progress! 💪`, isAI: true },
  ]);
  const [chatInput,  setChatInput]  = useState("");
  const [isTyping,   setIsTyping]   = useState(false);
  const [apiError,   setApiError]   = useState("");
  const bottomRef = useRef(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [chatMsgs, isTyping]);

  // ── Build Gemini system prompt from real user data ──────────────────────────
  const systemPrompt = `
You are a professional AI fitness coach. Here is the user's profile:
- Name: ${user.name || user.username}
- Age: ${user.age}
- Height: ${user.height} cm
- Weight: ${user.weight} kg
- BMI: ${bmi} (${bmiCat})
- Fitness Goal: ${user.goal === "weight_loss" ? "Weight Loss" : "Muscle Gain"}
- Member since: ${user.joined}
- Weight logged entries: ${progressData.length}
- Total weight change since joining: ${weightLost} kg

Give personalised, actionable fitness, nutrition, and wellness advice based on this profile. Be encouraging, specific, and concise (under 200 words per reply). Use emojis sparingly for friendliness.
`.trim();

  // ── Keyword fallback (no API key) ───────────────────────────────────────────
  function keywordReply(q) {
    if (q.includes("bmi") || q.includes("weight"))                                              return KEYWORD_RESPONSES.bmi(bmi, bmiCat, user.name || user.username);
    if (q.includes("diet") || q.includes("food") || q.includes("eat") || q.includes("calor")) return KEYWORD_RESPONSES.diet(user.name || user.username);
    if (q.includes("workout") || q.includes("exercise") || q.includes("gym") || q.includes("train")) return KEYWORD_RESPONSES.workout();
    if (q.includes("progress") || q.includes("result") || q.includes("goal"))                  return KEYWORD_RESPONSES.progress(Math.abs(weightLost));
    return "I'm not sure about that. Try asking about your BMI, diet, workout, or progress!";
  }

  const sendChat = async () => {
    const text = chatInput.trim();
    if (!text || isTyping) return;
    setApiError("");
    setChatInput("");
    setChatMsgs(m => [...m, { text, isAI: false }]);
    setIsTyping(true);

    try {
      let reply;
      if (user.geminiKey) {
        reply = await askGemini(user.geminiKey, systemPrompt, chatMsgs, text);
      } else {
        await new Promise(r => setTimeout(r, 600)); // simulate thinking
        reply = keywordReply(text.toLowerCase());
      }
      setChatMsgs(m => [...m, { text: reply, isAI: true }]);
    } catch (err) {
      setApiError(`Gemini error: ${err.message}`);
      setChatMsgs(m => [...m, { text: `⚠ Couldn't reach Gemini: ${err.message}`, isAI: true }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div style={{ display: "grid", gap: 16 }}>
      {/* Title + key badge */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 10 }}>
        <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 28, letterSpacing: 2, color: "#fb923c" }}>AI COACH CHAT</div>
        <div style={{
          padding: "5px 12px", borderRadius: 20, fontSize: 11, fontWeight: 600, letterSpacing: 1,
          background: user.geminiKey ? "#34d39918" : "#1e293b",
          border: `1px solid ${user.geminiKey ? "#34d39944" : "#334155"}`,
          color: user.geminiKey ? "#34d399" : "#475569",
        }}>
          {user.geminiKey ? "⚡ Gemini AI Connected" : "🔑 No API Key — Keyword Mode"}
        </div>
      </div>

      {!user.geminiKey && (
        <div style={{ background: "#fbbf2412", border: "1px solid #fbbf2433", borderRadius: 10, padding: "10px 14px", fontSize: 12, color: "#fbbf24" }}>
          💡 Add your Gemini API key to your profile to enable real AI responses. Currently using built-in keyword matching.
        </div>
      )}

      {/* Messages */}
      <div style={{ background: "#111827", border: "1px solid #1e293b", borderRadius: 16, height: 420, overflowY: "auto", padding: "20px" }}>
        {chatMsgs.map((m, i) => <ChatBubble key={i} msg={m.text} isAI={m.isAI} />)}
        {isTyping && (
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
            <div style={{ width: 28, height: 28, borderRadius: "50%", background: "linear-gradient(135deg,#fb923c,#f43f5e)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13 }}>🤖</div>
            <div style={{ background: "#1e293b", padding: "10px 16px", borderRadius: "4px 16px 16px 16px", display: "flex", gap: 5, alignItems: "center" }}>
              {[0,1,2].map(i => (
                <div key={i} style={{ width: 6, height: 6, borderRadius: "50%", background: "#fb923c", animation: `pulse-ring 1.2s ${i * 0.2}s ease-in-out infinite` }}/>
              ))}
            </div>
          </div>
        )}
        <div ref={bottomRef}/>
      </div>

      {/* Input */}
      <div style={{ display: "flex", gap: 10 }}>
        <input
          value={chatInput}
          onChange={e => setChatInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && sendChat()}
          placeholder="Ask about your BMI, diet, workouts, progress…"
          disabled={isTyping}
          style={{ flex: 1, background: "#111827", border: "1px solid #1e293b", borderRadius: 10, padding: "12px 16px", color: "#f1f5f9", fontSize: 14, opacity: isTyping ? 0.6 : 1 }}
        />
        <button className="send-btn" onClick={sendChat} disabled={isTyping} style={{
          background: "linear-gradient(135deg,#fb923c,#f43f5e)", border: "none", borderRadius: 10,
          padding: "12px 20px", color: "#fff", fontWeight: 700, cursor: isTyping ? "not-allowed" : "pointer",
          fontSize: 14, opacity: isTyping ? 0.6 : 1, transition: "opacity 0.2s",
        }}>Send ↑</button>
      </div>

      {/* Suggestions */}
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        {SUGGESTIONS.map(s => (
          <button key={s} onClick={() => !isTyping && setChatInput(s)} style={{
            padding: "6px 12px", borderRadius: 20, border: "1px solid #1e293b",
            background: "#0f172a", color: "#64748b", fontSize: 12, cursor: "pointer",
          }}>{s}</button>
        ))}
      </div>
    </div>
  );
}
