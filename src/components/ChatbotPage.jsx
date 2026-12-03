import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Bot,
  Check,
  Code2,
  Copy,
  Lightbulb,
  PanelLeftClose,
  PanelLeftOpen,
  RotateCcw,
  Send,
  Sparkles,
  Trophy,
  Zap,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useJavaPoints } from "../Java/JavaPointsContext";
import { sendChatMessage } from "../utils/chatService";
import ChatMessageContent from "./ChatMessageContent";

const QUICK_PROMPTS = [
  { icon: Code2, label: "Recursion in Java", prompt: "Explain recursion in Java" },
  { icon: Lightbulb, label: "4 Pillars of OOP", prompt: "What is OOP?" },
  { icon: Sparkles, label: "Debug NullPointer", prompt: "Debug a NullPointerException" },
  { icon: Zap, label: "Java Loops Quiz", prompt: "Java loops quiz" },
  { icon: Code2, label: "HashMap vs ArrayList", prompt: "Explain HashMap and ArrayList in Java" },
  { icon: Trophy, label: "My Certificate Progress", prompt: "How many points do I need for the certificate?" },
];

const buildWelcomeMessage = (username) => ({
  id: "welcome",
  sender: "bot",
  text: `Hi **${username}**! I'm your **CodeQuest AI Assistant**.\n\nAsk me anything about **Java**, **OOP**, **Python**, **data structures**, paste an error to debug, or try a quick interactive quiz!`,
  links: [],
  timestamp: new Date().toISOString(),
});

const ChatbotPage = () => {
  const { currentUser } = useAuth();
  const { points } = useJavaPoints();
  const displayName =
    currentUser?.username || currentUser?.displayName || currentUser?.email?.split("@")[0] || "Coder";
  const storageKey = currentUser ? `codequest_chat_${currentUser.email || currentUser._id || "user"}` : null;

  const [messages, setMessages] = useState(() => {
    if (!storageKey) return [];
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Ignore corrupt saved history
    }
    return [buildWelcomeMessage(displayName)];
  });

  const [quizState, setQuizState] = useState(null);
  const [input, setInput] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [copiedId, setCopiedId] = useState(null);

  const messagesContainerRef = useRef(null);
  const textareaRef = useRef(null);

  // Reset messages if logged-in user changes
  useEffect(() => {
    if (!currentUser) return;
    if (storageKey) {
      try {
        const saved = localStorage.getItem(storageKey);
        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed) && parsed.length > 0) {
            setMessages(parsed);
            return;
          }
        }
      } catch {
        // Ignore
      }
    }
    setMessages([buildWelcomeMessage(displayName)]);
  }, [currentUser, storageKey, displayName]);

  // Persist conversation per user
  useEffect(() => {
    if (!storageKey || messages.length === 0) return;
    try {
      localStorage.setItem(storageKey, JSON.stringify(messages.slice(-40)));
    } catch {
      // Ignore storage quota errors
    }
  }, [messages, storageKey]);

  // Ensure page stays pinned to top and remove any legacy df-messenger nodes
  useEffect(() => {
    window.scrollTo(0, 0);
    document.querySelectorAll("df-messenger").forEach((el) => el.remove());
  }, []);

  // Scroll ONLY the internal chat message container (never the outer window)
  useEffect(() => {
    const container = messagesContainerRef.current;
    if (!container) return;
    container.scrollTo({
      top: container.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, isSending]);

  // Auto-resize textarea cleanly up to 128px
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 128)}px`;
  }, [input]);

  const sendMessage = async (rawText) => {
    const trimmed = (rawText ?? input).trim();
    if (!trimmed || isSending) return;

    const userMsg = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: trimmed,
      timestamp: new Date().toISOString(),
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    if (rawText === undefined) setInput("");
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
          id: `bot-${Date.now()}`,
          sender: "bot",
          text: res.reply,
          topicId: res.topicId,
          links: res.links || [],
          timestamp: new Date().toISOString(),
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `bot-err-${Date.now()}`,
          sender: "bot",
          text: "Something went wrong while generating a reply. Please try again!",
          links: [],
          timestamp: new Date().toISOString(),
        },
      ]);
    } finally {
      setIsSending(false);
      // Keep focus in input without letting browser scroll the outer page
      textareaRef.current?.focus({ preventScroll: true });
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    sendMessage();
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      e.stopPropagation();
      sendMessage();
    }
  };

  const handleClearChat = () => {
    const fresh = [buildWelcomeMessage(displayName)];
    setMessages(fresh);
    setQuizState(null);
    if (storageKey) {
      localStorage.setItem(storageKey, JSON.stringify(fresh));
    }
  };

  const handleCopyMessage = async (id, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Ignore clipboard errors
    }
  };

  if (!currentUser) {
    return (
      <div className="fixed inset-0 pt-16 bg-gradient-to-br from-indigo-950 via-purple-900 to-violet-950 text-white flex items-center justify-center px-4">
        <div className="text-center bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-10 max-w-md w-full shadow-2xl">
          <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
            <Bot className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold mb-3 bg-clip-text text-transparent bg-gradient-to-r from-white to-purple-200">
            Login Required
          </h1>
          <p className="text-purple-200 mb-7 text-sm">
            Sign in to chat with your full-page CodeQuest AI coding assistant.
          </p>
          <Link
            to="/login"
            className="inline-block px-8 py-3.5 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl font-bold text-base shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/50 transition-all hover:-translate-y-0.5"
          >
            Login to Continue
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 pt-16 bg-gradient-to-br from-indigo-950 via-purple-900 to-violet-950 text-white flex flex-col overflow-hidden">
      {/* Subtle ambient glow */}
      <div className="pointer-events-none absolute top-20 -right-24 w-96 h-96 bg-purple-500 rounded-full filter blur-3xl opacity-15" />
      <div className="pointer-events-none absolute -bottom-32 -left-24 w-96 h-96 bg-indigo-500 rounded-full filter blur-3xl opacity-15" />

      {/* Unified Full-Page Chat Header */}
      <header className="relative z-10 shrink-0 flex items-center justify-between gap-3 px-4 sm:px-6 py-3 bg-black/25 backdrop-blur-xl border-b border-white/10">
        <div className="flex items-center gap-3 min-w-0">
          <Link
            to="/"
            className="flex items-center justify-center w-9 h-9 rounded-xl bg-white/10 border border-white/10 hover:bg-white/20 transition-colors shrink-0"
            title="Back to Home"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>

          <button
            type="button"
            onClick={() => setSidebarOpen((v) => !v)}
            className="hidden lg:flex items-center justify-center w-9 h-9 rounded-xl bg-white/10 border border-white/10 hover:bg-white/20 transition-colors shrink-0"
            title={sidebarOpen ? "Hide prompts sidebar" : "Show prompts sidebar"}
          >
            {sidebarOpen ? <PanelLeftClose className="w-4 h-4" /> : <PanelLeftOpen className="w-4 h-4" />}
          </button>

          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-md shadow-indigo-500/30 shrink-0">
            <Bot className="w-5 h-5 text-white" />
          </div>

          <div className="min-w-0">
            <h1 className="text-base sm:text-lg font-bold truncate bg-clip-text text-transparent bg-gradient-to-r from-white to-purple-200">
              CodeQuest AI Assistant
            </h1>
            <p className="text-xs text-purple-300 truncate">
              Java, OOP, Python, Data Structures &amp; Debugging
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 border border-white/10 text-xs text-purple-100">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-medium text-emerald-300">Online</span>
          </div>

          <button
            type="button"
            onClick={handleClearChat}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/10 text-xs sm:text-sm text-purple-100 transition-colors"
            title="Start a new chat"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">New Chat</span>
          </button>
        </div>
      </header>

      {/* Main Full-Page Body */}
      <div className="relative z-10 flex-1 min-h-0 flex overflow-hidden">
        {/* Optional Desktop Sidebar */}
        {sidebarOpen && (
          <aside
            data-lenis-prevent
            className="hidden lg:flex w-72 shrink-0 flex-col border-r border-white/10 bg-black/20 backdrop-blur-md p-4 overflow-y-auto"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-purple-300 mb-3 px-1">
              Quick Prompts
            </p>
            <div className="space-y-2">
              {QUICK_PROMPTS.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  disabled={isSending}
                  onClick={() => sendMessage(item.prompt)}
                  className="w-full flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 hover:border-purple-400/40 text-left transition-all disabled:opacity-50 group"
                >
                  <span className="w-8 h-8 rounded-lg bg-purple-500/25 flex items-center justify-center shrink-0 text-purple-300 group-hover:text-white">
                    {React.createElement(item.icon, { className: "w-4 h-4" })}
                  </span>
                  <span className="text-sm font-medium text-purple-100 group-hover:text-white leading-snug">
                    {item.label}
                  </span>
                </button>
              ))}
            </div>

            <div className="mt-auto pt-4">
              <div className="p-3.5 rounded-xl bg-indigo-500/15 border border-indigo-400/20 text-xs text-purple-200 space-y-1.5">
                <p className="font-semibold text-white">Your Progress</p>
                <p>
                  Java Track: <span className="font-bold text-purple-100">{points} / 170 pts</span>
                </p>
                <p className="text-purple-300">
                  Tip: Press <kbd className="px-1.5 py-0.5 rounded bg-white/10 font-mono">Enter</kbd> to send,{" "}
                  <kbd className="px-1.5 py-0.5 rounded bg-white/10 font-mono">Shift+Enter</kbd> for a new line.
                </p>
              </div>
            </div>
          </aside>
        )}

        {/* Single Full-Height Chat Column */}
        <main className="flex-1 min-w-0 min-h-0 flex flex-col">
          {/* Scrollable Messages Area */}
          <div
            ref={messagesContainerRef}
            data-lenis-prevent
            className="flex-1 min-h-0 overflow-y-auto px-4 sm:px-8 py-6 space-y-5"
          >
            <div className="max-w-4xl mx-auto space-y-5">
              {messages.map((msg) => {
                const isUser = msg.sender === "user";
                return (
                  <div
                    key={msg.id}
                    className={`flex gap-3 ${isUser ? "justify-end" : "justify-start"}`}
                  >
                    {!isUser && (
                      <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shrink-0 mt-1 shadow">
                        <Bot className="w-4 h-4 text-white" />
                      </div>
                    )}

                    <div
                      className={`relative group max-w-[85%] sm:max-w-[78%] rounded-2xl px-4 py-3 shadow-lg ${
                        isUser
                          ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-br-sm"
                          : "bg-white/10 backdrop-blur-md border border-white/15 text-purple-100 rounded-bl-sm"
                      }`}
                    >
                      {!isUser && (
                        <div className="flex items-center justify-between gap-4 mb-1.5 pb-1.5 border-b border-white/10">
                          <span className="text-xs font-semibold text-purple-200 flex items-center gap-1.5">
                            <Sparkles className="w-3.5 h-3.5 text-purple-300" />
                            CodeQuest Assistant
                          </span>
                          <button
                            type="button"
                            onClick={() => handleCopyMessage(msg.id, msg.text)}
                            className="p-1 rounded-md hover:bg-white/10 text-purple-300 hover:text-white transition-colors"
                            aria-label="Copy response"
                          >
                            {copiedId === msg.id ? (
                              <Check className="w-3.5 h-3.5 text-emerald-400" />
                            ) : (
                              <Copy className="w-3.5 h-3.5" />
                            )}
                          </button>
                        </div>
                      )}

                      {isUser ? (
                        <p className="text-sm sm:text-[15px] whitespace-pre-wrap break-words leading-relaxed">
                          {msg.text}
                        </p>
                      ) : (
                        <ChatMessageContent text={msg.text} links={msg.links} />
                      )}
                    </div>
                  </div>
                );
              })}

              {isSending && (
                <div className="flex gap-3 justify-start">
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shrink-0 shadow">
                    <Bot className="w-4 h-4 text-white" />
                  </div>
                  <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl rounded-bl-sm px-4 py-3 flex items-center gap-2 text-sm text-purple-200">
                    <span className="w-2 h-2 rounded-full bg-purple-300 animate-bounce" />
                    <span className="w-2 h-2 rounded-full bg-purple-300 animate-bounce [animation-delay:150ms]" />
                    <span className="w-2 h-2 rounded-full bg-purple-300 animate-bounce [animation-delay:300ms]" />
                    <span className="ml-1">Thinking...</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Pinned Input Bar */}
          <div className="shrink-0 border-t border-white/10 bg-black/30 backdrop-blur-xl px-4 sm:px-8 py-3.5">
            <div className="max-w-4xl mx-auto space-y-2.5">
              {/* Compact suggestion chips (visible on smaller screens or when sidebar collapsed) */}
              <div className={`${sidebarOpen ? "lg:hidden" : ""} flex gap-2 overflow-x-auto pb-1`}>
                {QUICK_PROMPTS.slice(0, 4).map(({ label, prompt }) => (
                  <button
                    key={label}
                    type="button"
                    disabled={isSending}
                    onClick={() => sendMessage(prompt)}
                    className="shrink-0 px-3 py-1.5 text-xs font-medium rounded-full bg-white/10 hover:bg-white/20 border border-white/10 text-purple-100 transition-colors disabled:opacity-50"
                  >
                    {label}
                  </button>
                ))}
              </div>

              <form onSubmit={handleFormSubmit} className="flex items-end gap-2.5">
                <div className="flex-1 bg-white/10 border border-white/15 focus-within:border-purple-400/70 focus-within:ring-2 focus-within:ring-purple-500/25 rounded-2xl px-4 py-2.5 transition-all">
                  <textarea
                    ref={textareaRef}
                    rows={1}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Ask anything about Java, OOP, Python, or paste an error to debug..."
                    className="w-full bg-transparent text-white placeholder-purple-300/70 text-sm sm:text-[15px] resize-none focus:outline-none leading-relaxed max-h-32"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSending || !input.trim()}
                  className="h-11 px-4 sm:px-5 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500 disabled:opacity-40 disabled:cursor-not-allowed text-white font-semibold flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/25 transition-all shrink-0"
                  aria-label="Send message"
                >
                  <Send className="w-4 h-4" />
                  <span className="hidden sm:inline text-sm">Send</span>
                </button>
              </form>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default ChatbotPage;
