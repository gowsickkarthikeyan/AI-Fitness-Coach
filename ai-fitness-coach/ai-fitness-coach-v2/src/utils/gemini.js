/**
 * gemini.js — thin wrapper around Google Gemini API (gemini-1.5-flash)
 *
 * Usage:
 *   import { askGemini } from "../utils/gemini";
 *   const reply = await askGemini(apiKey, systemPrompt, conversationHistory);
 */

const GEMINI_MODEL = "gemini-1.5-flash";
const GEMINI_URL   = (key) =>
  `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${key}`;

/**
 * @param {string}   apiKey  - Gemini API key (starts with "AIza…")
 * @param {string}   system  - System / context prompt injected as first user turn
 * @param {Array}    history - [{ role: "user"|"model", text: string }, …]
 * @param {string}   userMsg - Latest message from the user
 * @returns {Promise<string>} AI reply text
 */
export async function askGemini(apiKey, system, history, userMsg) {
  // Gemini uses "contents" array with role "user" / "model"
  const contents = [];

  // Inject system context as a preamble user-model exchange
  contents.push({ role: "user",  parts: [{ text: system }] });
  contents.push({ role: "model", parts: [{ text: "Understood. I'm your personal AI fitness coach. How can I help?" }] });

  // Append conversation history (skip the initial greeting bubble)
  for (const msg of history) {
    if (!msg.text || msg.text.startsWith("Hey")) continue; // skip first bot greeting
    contents.push({
      role:  msg.isAI ? "model" : "user",
      parts: [{ text: msg.text }],
    });
  }

  // Append current user message
  contents.push({ role: "user", parts: [{ text: userMsg }] });

  const res = await fetch(GEMINI_URL(apiKey), {
    method:  "POST",
    headers: { "Content-Type": "application/json" },
    body:    JSON.stringify({
      contents,
      generationConfig: { temperature: 0.7, maxOutputTokens: 512 },
    }),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    const msg = err?.error?.message || `HTTP ${res.status}`;
    throw new Error(msg);
  }

  const data = await res.json();
  return data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim()
    ?? "Sorry, I couldn't generate a response. Please try again.";
}
