import { generateBotReply } from "./chatbotEngine";

const RAW_BASE_URL =
  import.meta.env.VITE_API_URL || "https://play-learn-code-backend.onrender.com/api";
const API_BASE = RAW_BASE_URL.replace(/\/+$/, "");

/**
 * Sends a chat message to the backend /api/chat endpoint when available,
 * and seamlessly falls back to the built-in CodeQuest coding tutor engine
 * if the backend route is unavailable or unconfigured.
 */
export async function sendChatMessage({ message, history = [], userContext = {}, quizState = null }) {
  // Keep quiz turns handled deterministically by the local interactive quiz engine
  if (quizState?.waitingForAnswer || /\bquiz\b|\btest me\b|\bpractice question/i.test(message)) {
    return generateBotReply({ message, history, userContext, quizState });
  }

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8000);

    const response = await fetch(`${API_BASE}/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: controller.signal,
      body: JSON.stringify({
        message,
        history: history.slice(-10).map((m) => ({
          role: m.sender === "user" ? "user" : "assistant",
          text: m.text
        })),
        userContext
      })
    });

    clearTimeout(timeoutId);

    if (response.ok) {
      const data = await response.json();
      if (data && typeof data.reply === "string" && data.reply.trim()) {
        return {
          reply: data.reply,
          quizState: null,
          links: Array.isArray(data.links) ? data.links : [],
          source: data.source || "server"
        };
      }
    }
  } catch {
    // Fall back to built-in coding tutor engine below
  }

  return {
    ...generateBotReply({ message, history, userContext, quizState }),
    source: "local"
  };
}
