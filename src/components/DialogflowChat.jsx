import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Maximize2, RotateCcw, Send, X } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useJavaPoints } from "../Java/JavaPointsContext";
import { sendChatMessage } from "../utils/chatService";
import ChatMessageContent from "./ChatMessageContent";
import chatbotLogo from "../assets/chatbot-logo.png";

const DialogflowChat = () => {
  const { currentUser } = useAuth();
  const { points } = useJavaPoints();
  const location = useLocation();
  const isChatbotPage = location.pathname === "/chatbot";

  const displayName =
    currentUser?.username || currentUser?.displayName || currentUser?.email?.split("@")[0] || "Coder";

  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [quizState, setQuizState] = useState(null);
  const [messages, setMessages] = useState([
    {
      id: "mini-welcome",
      sender: "bot",
      text: `Hi **${displayName}**! Need help with Java, Python, or debugging? Ask below or open the full-page chat.`,
      links: [],
    },
  ]);

  const scrollRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el || !isOpen) return;
    el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [messages, isSending, isOpen]);

  if (!currentUser || isChatbotPage) return null;

  const handleSend = async (e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    const trimmed = input.trim();
    if (!trimmed || isSending) return;

    const userMsg = {
      id: `mini-user-${Date.now()}`,
      sender: "user",
      text: trimmed,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput("");
    setIsSending(true);

    try {
      const res = await sendChatMessage({
        message: trimmed,
        history: nextHistory,
        userContext: { username: displayName, points },
        quizState,
      });

      setQuizState(res.quizState ?? null);
      setMessages((prev) => [
        ...prev,
        {
          id: `mini-bot-${Date.now()}`,
          sender: "bot",
          text: res.reply,
          topicId: res.topicId,
          links: res.links || [],
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `mini-err-${Date.now()}`,
          sender: "bot",
          text: "Couldn't reach the assistant right now. Please try again.",
          links: [],
        },
      ]);
    } finally {
      setIsSending(false);
      inputRef.current?.focus({ preventScroll: true });
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-[9990]">
      {!isOpen ? (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="w-14 h-14 rounded-2xl overflow-hidden shadow-xl shadow-purple-900/50 border border-white/25 flex items-center justify-center transition-transform hover:scale-105 active:scale-95 bg-indigo-600"
          aria-label="Open CodeQuest AI Assistant"
          title="Open CodeQuest AI Assistant"
        >
          <img
            src={chatbotLogo}
            alt="CodeQuest AI Assistant"
            className="w-full h-full object-cover"
          />
        </button>
      ) : (
        <div className="w-[360px] max-w-[calc(100vw-2rem)] h-[480px] max-h-[calc(100dvh-6rem)] rounded-2xl bg-indigo-950/95 backdrop-blur-xl border border-purple-400/30 shadow-2xl shadow-purple-950/60 flex flex-col overflow-hidden text-white">
          {/* Header */}
          <div className="shrink-0 flex items-center justify-between px-4 py-3 bg-gradient-to-r from-indigo-600/80 to-purple-700/80 border-b border-white/10">
            <div className="flex items-center gap-2.5 min-w-0">
              <img
                src={chatbotLogo}
                alt="CodeQuest Assistant"
                className="w-8 h-8 rounded-lg object-cover shrink-0 shadow-sm"
              />
              <div className="min-w-0">
                <p className="text-sm font-semibold truncate">CodeQuest Assistant</p>
                <p className="text-[11px] text-purple-200 truncate">Online · Coding Tutor</p>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <Link
                to="/chatbot"
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-lg hover:bg-white/15 text-purple-100 hover:text-white transition-colors"
                title="Open full-page chatbot"
              >
                <Maximize2 className="w-4 h-4" />
              </Link>
              <button
                type="button"
                onClick={() => {
                  setQuizState(null);
                  setMessages([
                    {
                      id: "mini-welcome",
                      sender: "bot",
                      text: `Hi **${displayName}**! Need help with Java, Python, or debugging? Ask below or open the full-page chat.`,
                      links: [],
                    },
                  ]);
                }}
                className="p-1.5 rounded-lg hover:bg-white/15 text-purple-100 hover:text-white transition-colors"
                title="Reset chat"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-lg hover:bg-white/15 text-purple-100 hover:text-white transition-colors"
                aria-label="Close chat"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div
            ref={scrollRef}
            data-lenis-prevent
            className="flex-1 min-h-0 overflow-y-auto p-3.5 space-y-3"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm ${
                    msg.sender === "user"
                      ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-br-sm"
                      : "bg-white/10 border border-white/10 text-purple-100 rounded-bl-sm"
                  }`}
                >
                  {msg.sender === "user" ? (
                    <p className="whitespace-pre-wrap break-words">{msg.text}</p>
                  ) : (
                    <ChatMessageContent text={msg.text} links={msg.links} />
                  )}
                </div>
              </div>
            ))}

            {isSending && (
              <div className="flex justify-start">
                <div className="bg-white/10 border border-white/10 rounded-2xl rounded-bl-sm px-3.5 py-2 text-xs text-purple-200">
                  Thinking...
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <form onSubmit={handleSend} className="shrink-0 p-3 border-t border-white/10 bg-black/25 flex items-center gap-2">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  e.stopPropagation();
                  handleSend();
                }
              }}
              placeholder="Ask a coding question..."
              className="flex-1 min-w-0 bg-white/10 border border-white/15 focus:border-purple-400 rounded-xl px-3 py-2 text-sm text-white placeholder-purple-300/70 focus:outline-none"
            />
            <button
              type="submit"
              disabled={isSending || !input.trim()}
              className="w-9 h-9 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 disabled:opacity-40 flex items-center justify-center shrink-0"
              aria-label="Send message"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default DialogflowChat;
