import React, { useEffect, useMemo, useState } from "react";
import confetti from "canvas-confetti";
import { CheckCircle2, Eye, Palette, RotateCcw, XCircle } from "lucide-react";

/**
 * Interactive Web Design Studio game for CSS Box Model, Flexbox, CSS Grid,
 * and UI Design principles (Contrast, Typography, Spacing, Hierarchy).
 */
const WebDesignStudioGame = ({ game, onComplete }) => {
  const levels = useMemo(() => game.levels || [], [game.levels]);
  const [levelIdx, setLevelIdx] = useState(0);
  const current = levels[levelIdx];

  const [values, setValues] = useState(current.initial || {});
  const [status, setStatus] = useState(null);

  useEffect(() => {
    const lvl = levels[levelIdx];
    setValues(lvl?.initial || {});
    setStatus(null);
  }, [levelIdx, levels]);

  const handleChange = (key, val) => {
    setValues((prev) => ({ ...prev, [key]: val }));
    setStatus(null);
  };

  const handleCheck = () => {
    const ok = Object.entries(current.target || {}).every(([k, expected]) => values[k] === expected);
    if (ok) {
      setStatus("success");
      confetti({ particleCount: 90, spread: 65, origin: { y: 0.65 } });
    } else {
      setStatus("error");
    }
  };

  const handleNext = () => {
    if (levelIdx < levels.length - 1) {
      setLevelIdx((i) => i + 1);
    } else {
      onComplete();
    }
  };

  const renderPreview = (mode, state) => {
    if (mode === "box-model") {
      return (
        <div className="bg-slate-900 rounded-xl p-6 flex items-center justify-center min-h-[210px] border border-white/10">
          <div
            style={{
              margin: `${state.margin}px`,
              borderWidth: `${state.border}px`,
              padding: `${state.padding}px`,
              boxSizing: state.boxSizing,
            }}
            className="border-amber-400 bg-indigo-500/30 rounded-lg transition-all duration-300"
          >
            <div className="bg-emerald-500 text-slate-950 font-bold text-xs px-4 py-2 rounded">
              Card Content
            </div>
          </div>
        </div>
      );
    }

    if (mode === "flexbox") {
      return (
        <div
          style={{
            display: "flex",
            flexDirection: state.flexDirection,
            justifyContent: state.justifyContent,
            alignItems: state.alignItems,
            gap: `${state.gap}px`,
          }}
          className="bg-slate-900 rounded-xl p-4 h-56 border border-white/10 transition-all duration-300"
        >
          {["Nav", "Hero", "CTA"].map((item, idx) => (
            <div
              key={item}
              className={`px-4 py-2.5 rounded-lg font-bold text-xs shadow ${
                idx === 0
                  ? "bg-indigo-500 text-white"
                  : idx === 1
                  ? "bg-purple-500 text-white"
                  : "bg-emerald-400 text-slate-950"
              }`}
            >
              {item}
            </div>
          ))}
        </div>
      );
    }

    if (mode === "grid") {
      return (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: state.columns,
            gap: `${state.gap}px`,
          }}
          className="bg-slate-900 rounded-xl p-4 min-h-[210px] border border-white/10 transition-all duration-300"
        >
          {["Analytics", "Users", "Revenue", "Tasks", "Logs", "Alerts"].map((item) => (
            <div
              key={item}
              className="bg-gradient-to-br from-indigo-500/40 to-purple-500/40 border border-white/20 rounded-lg p-3 flex items-center justify-center text-xs font-semibold text-white"
            >
              {item}
            </div>
          ))}
        </div>
      );
    }

    // UI Design Principles (Contrast, Typography, Radius, Spacing)
    const themeMap = {
      low: { bg: "#475569", text: "#64748b", btn: "#94a3b8", btnText: "#cbd5e1", badge: "Low Contrast (Fail)" },
      high: { bg: "#0f172a", text: "#f8fafc", btn: "#6366f1", btnText: "#ffffff", badge: "WCAG AA Pass" },
    };
    const palette = themeMap[state.contrast] || themeMap.low;

    return (
      <div className="bg-slate-950/70 rounded-xl p-5 min-h-[210px] flex items-center justify-center border border-white/10">
        <div
          style={{
            backgroundColor: palette.bg,
            color: palette.text,
            borderRadius: `${state.radius}px`,
            padding: `${state.padding}px`,
          }}
          className="w-full max-w-sm border border-white/15 shadow-xl transition-all duration-300 space-y-2.5"
        >
          <span className="inline-block text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded bg-white/10">
            {palette.badge}
          </span>
          <h4 style={{ fontSize: `${state.headingSize}px` }} className="font-bold leading-tight">
            Upgrade Your Skills
          </h4>
          <p className="text-xs opacity-90">
            Clear hierarchy, generous spacing, and accessible contrast make UI effortless to scan.
          </p>
          <button
            type="button"
            style={{ backgroundColor: palette.btn, color: palette.btnText }}
            className="px-4 py-2 rounded-lg text-xs font-semibold"
          >
            Get Started
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-purple-300">
            Design Challenge {levelIdx + 1} of {levels.length}
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full bg-white/10 text-purple-200">
            <Palette className="w-3.5 h-3.5" />
            <span>Web Design Studio</span>
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white">{current.title}</h2>
        <p className="text-sm text-purple-200 mt-1">{current.goal}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Controls Panel */}
        <div className="lg:col-span-5 bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-5 space-y-4">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-purple-200">
            CSS / Design Controls
          </h3>

          <div className="space-y-4">
            {current.controls.map((ctrl) => (
              <div key={ctrl.key} className="space-y-1.5">
                <label className="flex items-center justify-between text-xs font-semibold text-purple-100">
                  <span>{ctrl.label}</span>
                  <code className="text-emerald-300 font-mono">
                    {values[ctrl.key]}
                    {ctrl.unit || ""}
                  </code>
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {ctrl.options.map((opt) => (
                    <button
                      key={String(opt)}
                      type="button"
                      onClick={() => handleChange(ctrl.key, opt)}
                      className={`px-2.5 py-1.5 rounded-lg text-xs font-mono border transition-colors ${
                        values[ctrl.key] === opt
                          ? "bg-indigo-500 border-indigo-300 text-white"
                          : "bg-black/30 border-white/15 text-purple-200 hover:bg-white/10"
                      }`}
                    >
                      {String(opt)}
                      {ctrl.unit || ""}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {status === "success" && (
            <div className="p-3.5 rounded-xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-200 text-sm flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>Spot on! Your layout matches the design spec.</span>
            </div>
          )}

          {status === "error" && (
            <div className="p-3.5 rounded-xl bg-rose-500/20 border border-rose-400/40 text-rose-200 text-sm flex items-center gap-2">
              <XCircle className="w-4 h-4 shrink-0" />
              <span>{current.hint || "Compare Your Live Preview with Target Preview and adjust!"}</span>
            </div>
          )}

          <div className="flex flex-wrap gap-2.5 pt-2">
            <button
              type="button"
              onClick={handleCheck}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white text-sm font-semibold shadow-lg"
            >
              Verify Design
            </button>
            <button
              type="button"
              onClick={() => {
                setValues(current.initial || {});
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
                className="ml-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500 text-white text-sm font-semibold shadow-lg"
              >
                {levelIdx < levels.length - 1 ? "Next Level →" : "Finish Challenge →"}
              </button>
            )}
          </div>
        </div>

        {/* Live vs Target Previews */}
        <div className="lg:col-span-7 space-y-5">
          <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-5 space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-300">
              <Eye className="w-4 h-4" />
              <span>Your Live Design</span>
            </div>
            {renderPreview(current.mode, values)}
          </div>

          <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-5 space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-300">
              <Eye className="w-4 h-4" />
              <span>Target Reference</span>
            </div>
            {renderPreview(current.mode, current.target)}
          </div>
        </div>
      </div>
    </div>
  );
};

export default WebDesignStudioGame;
