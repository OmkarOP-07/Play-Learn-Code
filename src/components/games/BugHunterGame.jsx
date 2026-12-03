import React, { useEffect, useMemo, useState } from "react";
import confetti from "canvas-confetti";
import { Bug, CheckCircle2, Search, XCircle } from "lucide-react";

/**
 * Bug Hunter & Live Regex Detective game.
 * Supports "bug" mode (spot & fix buggy code) and "regex" mode (live regex matcher).
 */
const BugHunterGame = ({ game, onComplete }) => {
  const levels = useMemo(() => game.levels || [], [game.levels]);
  const [levelIdx, setLevelIdx] = useState(0);
  const current = levels[levelIdx];

  const [selectedOption, setSelectedOption] = useState(null);
  const [regexInput, setRegexInput] = useState(current.starterPattern || "");
  const [status, setStatus] = useState(null);

  useEffect(() => {
    const lvl = levels[levelIdx];
    setSelectedOption(null);
    setRegexInput(lvl?.starterPattern || "");
    setStatus(null);
  }, [levelIdx, levels]);

  const regexMatches = useMemo(() => {
    if (current.kind !== "regex" || !regexInput) return { valid: true, matches: [] };
    try {
      const re = new RegExp(regexInput, current.flags || "g");
      const results = (current.samples || []).map((sample) => {
        re.lastIndex = 0;
        const m = sample.match(re);
        return { sample, matched: m ? m.join(", ") : null };
      });
      return { valid: true, matches: results };
    } catch (e) {
      return { valid: false, error: e.message, matches: [] };
    }
  }, [current, regexInput]);

  const handleCheck = () => {
    if (current.kind === "regex") {
      if (!regexMatches.valid || !regexInput.trim()) {
        setStatus("error");
        return;
      }
      try {
        const re = new RegExp(regexInput, current.flags || "");
        const allOk =
          (current.shouldMatch || []).every((s) => {
            re.lastIndex = 0;
            return re.test(s);
          }) &&
          (current.shouldNotMatch || []).every((s) => {
            re.lastIndex = 0;
            return !re.test(s);
          });
        if (allOk) {
          setStatus("success");
          confetti({ particleCount: 90, spread: 65, origin: { y: 0.65 } });
        } else {
          setStatus("error");
        }
      } catch {
        setStatus("error");
      }
      return;
    }

    if (selectedOption === current.correctIndex) {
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

  return (
    <div className="space-y-6">
      <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-purple-300">
            Case {levelIdx + 1} of {levels.length}
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full bg-white/10 text-purple-200">
            {current.kind === "regex" ? <Search className="w-3.5 h-3.5" /> : <Bug className="w-3.5 h-3.5" />}
            <span>{current.kind === "regex" ? "Regex Detective" : "Bug Hunt"}</span>
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white">{current.title}</h2>
        <p className="text-sm text-purple-200 mt-1">{current.prompt}</p>
      </div>

      {current.kind === "regex" ? (
        <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-6 space-y-5">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-purple-200 mb-2">
              Your Regular Expression Pattern
            </label>
            <input
              type="text"
              value={regexInput}
              onChange={(e) => {
                setRegexInput(e.target.value);
                setStatus(null);
              }}
              placeholder="e.g. \\d{4} or ^[a-z]+@"
              className="w-full px-4 py-3 rounded-xl bg-slate-950/90 border border-white/20 focus:border-purple-400 focus:outline-none font-mono text-sm text-emerald-300"
            />
            {!regexMatches.valid && (
              <p className="text-xs text-rose-300 mt-1.5">Regex error: {regexMatches.error}</p>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-400/25 space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-emerald-300">
                Should Match
              </p>
              {(current.shouldMatch || []).map((str) => {
                let matched = false;
                try {
                  if (regexInput) matched = new RegExp(regexInput, current.flags || "").test(str);
                } catch {
                  matched = false;
                }
                return (
                  <div key={str} className="flex items-center justify-between font-mono text-xs bg-black/30 px-3 py-2 rounded-lg">
                    <span className="text-white">{str}</span>
                    <span className={matched ? "text-emerald-400" : "text-purple-300/60"}>
                      {matched ? "✓ Match" : "No match"}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-400/25 space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-rose-300">
                Should NOT Match
              </p>
              {(current.shouldNotMatch || []).map((str) => {
                let matched = false;
                try {
                  if (regexInput) matched = new RegExp(regexInput, current.flags || "").test(str);
                } catch {
                  matched = false;
                }
                return (
                  <div key={str} className="flex items-center justify-between font-mono text-xs bg-black/30 px-3 py-2 rounded-lg">
                    <span className="text-white">{str}</span>
                    <span className={!matched ? "text-emerald-400" : "text-rose-400"}>
                      {!matched ? "✓ Ignored" : "✗ Matched"}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleCheck}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white text-sm font-semibold shadow-lg"
            >
              Verify Pattern
            </button>
            {status === "success" && (
              <button
                type="button"
                onClick={handleNext}
                className="ml-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-sm font-semibold shadow-lg"
              >
                {levelIdx < levels.length - 1 ? "Next Case →" : "Finish Challenge →"}
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-6 space-y-5">
          <pre className="p-4 rounded-xl bg-slate-950/90 border border-white/10 font-mono text-xs sm:text-sm text-amber-300 overflow-x-auto leading-relaxed">
            <code>{current.snippet}</code>
          </pre>

          <div className="space-y-2.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-purple-200">
              Choose the correct fix:
            </p>
            {(current.options || []).map((opt, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  setSelectedOption(idx);
                  setStatus(null);
                }}
                className={`w-full text-left p-3.5 rounded-xl border font-mono text-xs sm:text-sm transition-all ${
                  selectedOption === idx
                    ? "bg-indigo-600/40 border-indigo-300 text-white"
                    : "bg-black/25 border-white/15 hover:border-purple-400/50 text-purple-100"
                }`}
              >
                {opt}
              </button>
            ))}
          </div>

          {status === "success" && (
            <div className="p-3.5 rounded-xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-200 text-sm flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{current.explanation}</span>
            </div>
          )}

          {status === "error" && (
            <div className="p-3.5 rounded-xl bg-rose-500/20 border border-rose-400/40 text-rose-200 text-sm flex items-center gap-2">
              <XCircle className="w-4 h-4 shrink-0" />
              <span>{current.hint || "Not quite — inspect the snippet carefully and try another fix."}</span>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              disabled={selectedOption === null}
              onClick={handleCheck}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 disabled:opacity-50 text-white text-sm font-semibold shadow-lg"
            >
              Apply Fix
            </button>
            {status === "success" && (
              <button
                type="button"
                onClick={handleNext}
                className="ml-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-sm font-semibold shadow-lg"
              >
                {levelIdx < levels.length - 1 ? "Next Case →" : "Finish Challenge →"}
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default BugHunterGame;
