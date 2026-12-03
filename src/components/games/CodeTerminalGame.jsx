import React, { useEffect, useMemo, useState } from "react";
import confetti from "canvas-confetti";
import { CheckCircle2, Eye, Lightbulb, Monitor, Play, RotateCcw, Smartphone, Tablet, XCircle } from "lucide-react";

/**
 * Interactive code editor + output / live DOM preview sandbox game.
 */
const CodeTerminalGame = ({ game, onComplete }) => {
  const levels = useMemo(() => game.levels || [], [game.levels]);
  const [levelIdx, setLevelIdx] = useState(0);
  const current = levels[levelIdx];

  const [code, setCode] = useState(current.starterCode || "");
  const [output, setOutput] = useState([]);
  const [status, setStatus] = useState(null);
  const [showHint, setShowHint] = useState(false);
  const [viewport, setViewport] = useState("desktop");

  useEffect(() => {
    const lvl = levels[levelIdx];
    setCode(lvl?.starterCode || "");
    setOutput([]);
    setStatus(null);
    setShowHint(false);
  }, [levelIdx, levels]);

  const handleRun = () => {
    const normalized = code.replace(/\r\n/g, "\n").trim();
    const checks = current.checks || [];
    const failed = checks.find((chk) => {
      if (chk.regex) return !new RegExp(chk.regex, chk.flags || "m").test(normalized);
      if (chk.includes) return !normalized.includes(chk.includes);
      return false;
    });

    if (!failed) {
      setStatus("success");
      setOutput(current.successOutput || ["All checks passed!"]);
      confetti({ particleCount: 90, spread: 65, origin: { y: 0.65 } });
    } else {
      setStatus("error");
      setOutput([failed.message || "Your code doesn't meet the challenge requirements yet."]);
    }
  };

  const handleNext = () => {
    if (levelIdx < levels.length - 1) {
      setLevelIdx((i) => i + 1);
    } else {
      onComplete();
    }
  };

  const viewportWidth =
    viewport === "mobile" ? "340px" : viewport === "tablet" ? "580px" : "100%";

  return (
    <div className="space-y-6">
      <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-purple-300">
            Level {levelIdx + 1} of {levels.length}
          </span>
          <span className="text-xs px-2.5 py-1 rounded-full bg-white/10 text-purple-200">
            {current.goalBadge || "Code Lab"}
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white">{current.title}</h2>
        <p className="text-sm text-purple-200 mt-1">{current.prompt}</p>
      </div>

      <div className={`grid grid-cols-1 ${current.previewMode ? "lg:grid-cols-2" : ""} gap-6`}>
        {/* Editor Pane */}
        <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono uppercase tracking-wider text-purple-200">
              {current.filename || "main.py"}
            </span>
            <button
              type="button"
              onClick={() => setShowHint((v) => !v)}
              className="inline-flex items-center gap-1.5 text-xs text-amber-300 hover:text-amber-200"
            >
              <Lightbulb className="w-3.5 h-3.5" />
              <span>{showHint ? "Hide Hint" : "Show Hint"}</span>
            </button>
          </div>

          {showHint && current.hint && (
            <div className="p-3 rounded-xl bg-amber-500/15 border border-amber-400/30 text-xs text-amber-100">
              {current.hint}
            </div>
          )}

          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            rows={10}
            spellCheck={false}
            className="w-full p-4 rounded-xl bg-slate-950/90 border border-white/15 focus:border-purple-400 focus:outline-none font-mono text-xs sm:text-sm text-emerald-300 leading-relaxed resize-y"
          />

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleRun}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white text-sm font-semibold shadow-lg"
            >
              <Play className="w-4 h-4" />
              <span>Run Code</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setCode(current.starterCode || "");
                setOutput([]);
                setStatus(null);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-sm font-medium"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reset</span>
            </button>

            {status === "success" && (
              <button
                type="button"
                onClick={handleNext}
                className="ml-auto inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500 text-white text-sm font-semibold shadow-lg"
              >
                <span>{levelIdx < levels.length - 1 ? "Next Level →" : "Finish Challenge →"}</span>
              </button>
            )}
          </div>

          {output.length > 0 && (
            <div
              className={`rounded-xl p-4 border font-mono text-xs sm:text-sm space-y-1 ${
                status === "success"
                  ? "bg-emerald-950/60 border-emerald-400/40 text-emerald-200"
                  : "bg-rose-950/60 border-rose-400/40 text-rose-200"
              }`}
            >
              <div className="flex items-center gap-2 font-sans font-semibold text-xs uppercase tracking-wider mb-1">
                {status === "success" ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>Passed</span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-4 h-4 text-rose-400" />
                    <span>Needs Adjustment</span>
                  </>
                )}
              </div>
              {output.map((line, i) => (
                <div key={i}>{line}</div>
              ))}
            </div>
          )}
        </div>

        {/* Live Web Sandbox Preview (for HTML/CSS/Responsive Web games) */}
        {current.previewMode && (
          <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-5 flex flex-col space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-purple-200">
                <Eye className="w-4 h-4" />
                <span>Live Browser Preview</span>
              </div>
              <div className="flex items-center gap-1 bg-black/30 p-1 rounded-lg border border-white/10">
                {[
                  { id: "mobile", icon: Smartphone, label: "Mobile" },
                  { id: "tablet", icon: Tablet, label: "Tablet" },
                  { id: "desktop", icon: Monitor, label: "Desktop" },
                ].map(({ id, icon, label }) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setViewport(id)}
                    title={label}
                    className={`p-1.5 rounded-md transition-colors ${
                      viewport === id
                        ? "bg-indigo-500 text-white"
                        : "text-purple-300 hover:text-white"
                    }`}
                  >
                    {React.createElement(icon, { className: "w-3.5 h-3.5" })}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex-1 min-h-[280px] bg-slate-950/80 rounded-xl border border-white/10 p-3 flex justify-center overflow-x-auto">
              <iframe
                title="Live Web Preview"
                sandbox="allow-scripts"
                style={{ width: viewportWidth, transition: "width 0.25s ease" }}
                className="h-72 bg-white rounded-lg border border-white/20"
                srcDoc={
                  current.previewMode === "css"
                    ? `<!doctype html><html><head><style>body{font-family:system-ui,sans-serif;margin:16px;background:#0f172a;color:#f8fafc}${code}</style></head><body>${current.previewHtml || ""}</body></html>`
                    : code
                }
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CodeTerminalGame;
