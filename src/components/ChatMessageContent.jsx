import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Check, Copy, ArrowUpRight } from "lucide-react";

/**
 * Renders inline markdown (**bold**, `code`) within a text line.
 */
function renderInline(text) {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return (
        <strong key={idx} className="font-semibold text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
      return (
        <code
          key={idx}
          className="px-1.5 py-0.5 mx-0.5 rounded bg-indigo-950/80 border border-purple-400/25 text-purple-200 font-mono text-[0.85em]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

function CodeBlock({ language, code }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  return (
    <div className="my-3 rounded-xl overflow-hidden border border-purple-400/20 bg-slate-950/90 shadow-inner">
      <div className="flex items-center justify-between px-3.5 py-1.5 bg-white/5 border-b border-white/10 text-xs text-purple-300">
        <span className="font-mono uppercase tracking-wider">{language || "code"}</span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md hover:bg-white/10 text-purple-200 hover:text-white transition-colors"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          <span>{copied ? "Copied" : "Copy"}</span>
        </button>
      </div>
      <pre className="p-3.5 overflow-x-auto text-xs sm:text-sm font-mono text-emerald-300 leading-relaxed">
        <code>{code}</code>
      </pre>
    </div>
  );
}

/**
 * Formats assistant markdown replies (headings, lists, fenced code blocks,
 * inline formatting) and optional clickable CodeQuest lesson links.
 */
const ChatMessageContent = ({ text, links = [] }) => {
  const segments = (text || "").split(/(```[\s\S]*?```)/g);

  return (
    <div className="space-y-2 text-sm sm:text-[15px] leading-relaxed text-purple-100 break-words">
      {segments.map((segment, segIdx) => {
        if (segment.startsWith("```") && segment.endsWith("```")) {
          const inner = segment.slice(3, -3);
          const firstNewline = inner.indexOf("\n");
          const language = firstNewline !== -1 ? inner.slice(0, firstNewline).trim() : "";
          const code = (firstNewline !== -1 ? inner.slice(firstNewline + 1) : inner).trim();
          return <CodeBlock key={segIdx} language={language} code={code} />;
        }

        const lines = segment.split("\n");
        return (
          <div key={segIdx} className="space-y-1.5">
            {lines.map((line, lineIdx) => {
              const trimmed = line.trim();
              if (!trimmed) return <div key={lineIdx} className="h-1" />;

              if (trimmed === "---") {
                return <hr key={lineIdx} className="border-white/10 my-2" />;
              }

              if (trimmed.startsWith("### ")) {
                return (
                  <h3 key={lineIdx} className="text-base font-bold text-white pt-1">
                    {renderInline(trimmed.slice(4))}
                  </h3>
                );
              }

              if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
                return (
                  <div key={lineIdx} className="flex items-start gap-2 pl-1">
                    <span className="text-purple-400 mt-1.5 w-1.5 h-1.5 rounded-full bg-purple-400 shrink-0" />
                    <span className="flex-1">{renderInline(trimmed.slice(2))}</span>
                  </div>
                );
              }

              return <p key={lineIdx}>{renderInline(line)}</p>;
            })}
          </div>
        );
      })}

      {links.length > 0 && (
        <div className="pt-2 flex flex-wrap gap-2">
          {links.map((item) => (
            <Link
              key={item.to + item.label}
              to={item.to}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium bg-indigo-500/25 hover:bg-indigo-500/40 border border-indigo-400/30 text-indigo-100 transition-colors"
            >
              <span>{item.label}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default ChatMessageContent;
