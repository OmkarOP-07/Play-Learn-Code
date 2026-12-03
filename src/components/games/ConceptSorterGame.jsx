import React, { useEffect, useMemo, useState } from "react";
import confetti from "canvas-confetti";
import { ArrowLeftRight, CheckCircle2, RotateCcw, XCircle } from "lucide-react";

/**
 * Dual-mode Concept Classifier & Interactive Bubble-Sort Swap Arena.
 */
const ConceptSorterGame = ({ game, onComplete }) => {
  const levels = useMemo(() => game.levels || [], [game.levels]);
  const [levelIdx, setLevelIdx] = useState(0);
  const current = levels[levelIdx];

  // Classifier state
  const [remaining, setRemaining] = useState(current.items || []);
  const [selectedItem, setSelectedItem] = useState(null);
  const [feedback, setFeedback] = useState("");
  const [isError, setIsError] = useState(false);

  // Sort arena state
  const [arr, setArr] = useState(current.initialArray || []);
  const [selectedIdx, setSelectedIdx] = useState(null);
  const [swaps, setSwaps] = useState(0);
  const [sortedDone, setSortedDone] = useState(false);

  useEffect(() => {
    const lvl = levels[levelIdx];
    setRemaining([...(lvl?.items || [])].sort(() => Math.random() - 0.5));
    setSelectedItem(null);
    setFeedback("");
    setIsError(false);
    setArr([...(lvl?.initialArray || [])]);
    setSelectedIdx(null);
    setSwaps(0);
    setSortedDone(false);
  }, [levelIdx, levels]);

  const handleAssignBucket = (bucketId) => {
    if (!selectedItem) return;
    if (selectedItem.bucket === bucketId) {
      const next = remaining.filter((i) => i.id !== selectedItem.id);
      setRemaining(next);
      setSelectedItem(null);
      setIsError(false);
      setFeedback(`Correct! "${selectedItem.label}" belongs here.`);
      if (next.length === 0) {
        confetti({ particleCount: 90, spread: 65, origin: { y: 0.65 } });
      }
    } else {
      setIsError(true);
      setFeedback(`Not quite — "${selectedItem.label}" doesn't belong in that category.`);
    }
  };

  const handleBarClick = (idx) => {
    if (sortedDone) return;
    if (selectedIdx === null) {
      setSelectedIdx(idx);
      return;
    }
    if (selectedIdx === idx) {
      setSelectedIdx(null);
      return;
    }
    if (Math.abs(selectedIdx - idx) !== 1) {
      setIsError(true);
      setFeedback("In Bubble Sort, swap two adjacent elements!");
      setSelectedIdx(idx);
      return;
    }

    const next = [...arr];
    [next[selectedIdx], next[idx]] = [next[idx], next[selectedIdx]];
    setArr(next);
    setSwaps((s) => s + 1);
    setSelectedIdx(null);
    setIsError(false);
    setFeedback("");

    const isAscending = next.every((val, i) => i === 0 || next[i - 1] <= val);
    if (isAscending) {
      setSortedDone(true);
      setFeedback(`Sorted in ${swaps + 1} swaps!`);
      confetti({ particleCount: 90, spread: 65, origin: { y: 0.65 } });
    }
  };

  const handleNext = () => {
    if (levelIdx < levels.length - 1) {
      setLevelIdx((i) => i + 1);
    } else {
      onComplete();
    }
  };

  const levelPassed = current.kind === "sort" ? sortedDone : remaining.length === 0;

  return (
    <div className="space-y-6">
      <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-purple-300">
            Stage {levelIdx + 1} of {levels.length}
          </span>
          <span className="text-xs px-2.5 py-1 rounded-full bg-white/10 text-purple-200">
            {current.kind === "sort" ? `Swaps: ${swaps}` : `${remaining.length} Left`}
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white">{current.title}</h2>
        <p className="text-sm text-purple-200 mt-1">{current.prompt}</p>
      </div>

      {current.kind === "sort" ? (
        <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-6 space-y-6">
          <div className="flex flex-wrap items-end justify-center gap-3 sm:gap-4 h-56 bg-black/25 rounded-xl p-6 border border-white/10">
            {arr.map((val, idx) => {
              const maxVal = Math.max(...arr, 1);
              const heightPct = Math.max(25, Math.round((val / maxVal) * 100));
              const isSelected = selectedIdx === idx;
              return (
                <button
                  key={`${idx}-${val}`}
                  type="button"
                  onClick={() => handleBarClick(idx)}
                  style={{ height: `${heightPct}%` }}
                  className={`w-12 sm:w-16 rounded-t-xl flex flex-col items-center justify-end pb-2 font-bold text-sm transition-all border ${
                    sortedDone
                      ? "bg-emerald-500/80 border-emerald-300 text-slate-950"
                      : isSelected
                      ? "bg-amber-400 border-amber-200 text-slate-950 -translate-y-2 shadow-lg"
                      : "bg-indigo-500/80 hover:bg-indigo-400 border-indigo-300 text-white"
                  }`}
                >
                  <span>{val}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between text-xs text-purple-200">
            <span className="inline-flex items-center gap-1.5">
              <ArrowLeftRight className="w-4 h-4 text-purple-300" />
              Click two adjacent bars to swap them into ascending order.
            </span>
            <button
              type="button"
              onClick={() => {
                setArr([...current.initialArray]);
                setSelectedIdx(null);
                setSwaps(0);
                setSortedDone(false);
                setFeedback("");
              }}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-5 space-y-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-purple-200">
              1. Pick an Item
            </h3>
            <div className="space-y-2.5">
              {remaining.length === 0 ? (
                <p className="text-sm text-emerald-300 py-4 text-center font-semibold">
                  All items classified!
                </p>
              ) : (
                remaining.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedItem((prev) => (prev?.id === item.id ? null : item))}
                    className={`w-full text-left p-3 rounded-xl border transition-all ${
                      selectedItem?.id === item.id
                        ? "bg-indigo-600/40 border-indigo-300 text-white shadow-lg"
                        : "bg-slate-950/75 border-white/15 hover:border-purple-400/50 text-emerald-300"
                    }`}
                  >
                    <div className="font-mono text-xs sm:text-sm">{item.label}</div>
                    {item.note && <div className="text-[11px] text-purple-200 mt-1">{item.note}</div>}
                  </button>
                ))
              )}
            </div>
          </div>

          <div className="lg:col-span-7 bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-5 space-y-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-purple-200">
              2. Drop into Matching Category
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {(current.buckets || []).map((bucket) => (
                <button
                  key={bucket.id}
                  type="button"
                  onClick={() => handleAssignBucket(bucket.id)}
                  className={`p-4 rounded-xl border-2 border-dashed text-left transition-all ${
                    selectedItem
                      ? "border-indigo-400 bg-indigo-500/15 hover:bg-indigo-500/25 cursor-pointer"
                      : "border-white/20 bg-black/25 cursor-default"
                  }`}
                >
                  <p className="font-bold text-white text-base">{bucket.title}</p>
                  <p className="text-xs text-purple-200 mt-1">{bucket.hint}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {feedback && (
        <div
          className={`p-3.5 rounded-xl border text-sm flex items-center gap-2 ${
            isError
              ? "bg-rose-500/20 border-rose-400/40 text-rose-200"
              : "bg-emerald-500/20 border-emerald-400/40 text-emerald-200"
          }`}
        >
          {isError ? <XCircle className="w-4 h-4 shrink-0" /> : <CheckCircle2 className="w-4 h-4 shrink-0" />}
          <span>{feedback}</span>
        </div>
      )}

      {levelPassed && (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={handleNext}
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500 text-white text-sm font-semibold shadow-lg"
          >
            {levelIdx < levels.length - 1 ? "Next Stage →" : "Finish Challenge →"}
          </button>
        </div>
      )}
    </div>
  );
};

export default ConceptSorterGame;
