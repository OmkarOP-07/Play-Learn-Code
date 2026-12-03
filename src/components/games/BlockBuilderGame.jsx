import React, { useEffect, useMemo, useState } from "react";
import confetti from "canvas-confetti";
import { CheckCircle2, Play, RotateCcw, Undo2, XCircle } from "lucide-react";

/**
 * Interactive drag-or-click code block builder for multi-level challenges.
 */
const BlockBuilderGame = ({ game, onComplete }) => {
  const levels = useMemo(() => game.levels || [], [game.levels]);
  const [levelIdx, setLevelIdx] = useState(0);
  const current = levels[levelIdx];

  const [placed, setPlaced] = useState({});
  const [available, setAvailable] = useState(current.cards || []);
  const [history, setHistory] = useState([]);
  const [draggedCard, setDraggedCard] = useState(null);
  const [selectedCard, setSelectedCard] = useState(null);
  const [outputLines, setOutputLines] = useState([]);
  const [status, setStatus] = useState(null); // "success" | "error" | null

  useEffect(() => {
    const lvl = levels[levelIdx];
    setPlaced({});
    setAvailable([...(lvl?.cards || [])].sort(() => Math.random() - 0.5));
    setHistory([]);
    setDraggedCard(null);
    setSelectedCard(null);
    setOutputLines([]);
    setStatus(null);
  }, [levelIdx, levels]);

  const placeIntoSlot = (slotId) => {
    const card = draggedCard || selectedCard;
    if (!card || status === "success") return;

    const slotDef = current.slots.find((s) => s.id === slotId);
    if (!slotDef) return;
    if (slotDef.acceptType && card.type !== slotDef.acceptType) {
      setStatus("error");
      setOutputLines([`Slot "${slotDef.label}" expects a ${slotDef.acceptType} block.`]);
      setDraggedCard(null);
      return;
    }

    setHistory((prev) => [...prev, { placed, available }]);

    const previousInSlot = placed[slotId];
    const nextAvailable = available.filter((c) => c.id !== card.id);
    if (previousInSlot) nextAvailable.push(previousInSlot);

    setPlaced((prev) => ({ ...prev, [slotId]: card }));
    setAvailable(nextAvailable);
    setDraggedCard(null);
    setSelectedCard(null);
    setStatus(null);
  };

  const handleUndo = () => {
    if (history.length === 0) return;
    const prev = history[history.length - 1];
    setPlaced(prev.placed);
    setAvailable(prev.available);
    setHistory((h) => h.slice(0, -1));
    setStatus(null);
  };

  const handleReset = () => {
    setPlaced({});
    setAvailable([...current.cards].sort(() => Math.random() - 0.5));
    setHistory([]);
    setSelectedCard(null);
    setOutputLines([]);
    setStatus(null);
  };

  const handleRun = () => {
    const allFilled = current.slots.every((s) => Boolean(placed[s.id]));
    if (!allFilled) {
      setStatus("error");
      setOutputLines(["Fill every dashed slot before running your code."]);
      return;
    }

    const isCorrect = current.slots.every((s) => placed[s.id]?.text === current.solution[s.id]);
    if (isCorrect) {
      setStatus("success");
      setOutputLines(current.expectedOutput || ["Execution succeeded!"]);
      confetti({ particleCount: 90, spread: 65, origin: { y: 0.65 } });
    } else {
      setStatus("error");
      setOutputLines([
        current.wrongHint || "Output did not match expected behavior. Check your placed blocks!",
      ]);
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
            Level {levelIdx + 1} of {levels.length}
          </span>
          <span className="text-xs px-2.5 py-1 rounded-full bg-white/10 text-purple-200">
            Task: {current.task}
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white">{current.title}</h2>
        <p className="text-sm text-purple-200 mt-1">{current.description}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Code Template Area */}
        <div className="lg:col-span-7 bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-purple-200">
              Code Workspace
            </h3>
            <span className="text-xs text-purple-300">
              Drag or click a block, then click a slot
            </span>
          </div>

          <div className="bg-slate-950/90 border border-white/10 rounded-xl p-4 font-mono text-xs sm:text-sm space-y-2.5 overflow-x-auto">
            {current.lines.map((line, i) => (
              <div
                key={i}
                className="flex flex-wrap items-center gap-2 text-emerald-300"
                style={{ paddingLeft: `${(line.indent || 0) * 18}px` }}
              >
                {line.prefix && <span className="text-purple-200">{line.prefix}</span>}
                {line.slotId && (
                  <button
                    type="button"
                    onClick={() => placeIntoSlot(line.slotId)}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => {
                      e.preventDefault();
                      placeIntoSlot(line.slotId);
                    }}
                    className={`min-w-[9rem] px-3 py-1.5 rounded-lg border-2 border-dashed text-left font-mono transition-all ${
                      placed[line.slotId]
                        ? "border-emerald-400/70 bg-emerald-500/15 text-amber-300"
                        : selectedCard
                        ? "border-indigo-400 bg-indigo-500/20 text-indigo-200"
                        : "border-white/25 bg-white/5 text-purple-300/70 hover:border-purple-400"
                    }`}
                  >
                    {placed[line.slotId]
                      ? placed[line.slotId].text
                      : current.slots.find((s) => s.id === line.slotId)?.label || "drop here"}
                  </button>
                )}
                {line.suffix && <span className="text-purple-200">{line.suffix}</span>}
              </div>
            ))}
          </div>

          {/* Output Console */}
          {outputLines.length > 0 && (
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
                    <span>Output Verified</span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-4 h-4 text-rose-400" />
                    <span>Check Result</span>
                  </>
                )}
              </div>
              {outputLines.map((line, idx) => (
                <div key={idx}>{line}</div>
              ))}
            </div>
          )}

          {/* Controls */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={handleRun}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white text-sm font-semibold shadow-lg transition-all"
            >
              <Play className="w-4 h-4" />
              <span>Run &amp; Check</span>
            </button>
            <button
              type="button"
              onClick={handleUndo}
              disabled={history.length === 0}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 disabled:opacity-40 border border-white/15 text-sm font-medium transition-colors"
            >
              <Undo2 className="w-4 h-4" />
              <span>Undo</span>
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-sm font-medium transition-colors"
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
        </div>

        {/* Available Blocks */}
        <div className="lg:col-span-5 bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-5 space-y-3">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-purple-200">
            Available Code Blocks
          </h3>
          <div className="space-y-2.5">
            {available.length === 0 ? (
              <p className="text-xs text-purple-300 py-4 text-center">
                All blocks placed! Click Run &amp; Check.
              </p>
            ) : (
              available.map((card) => (
                <button
                  key={card.id}
                  type="button"
                  draggable
                  onDragStart={() => setDraggedCard(card)}
                  onClick={() => setSelectedCard((prev) => (prev?.id === card.id ? null : card))}
                  className={`w-full text-left p-3 rounded-xl border transition-all font-mono text-xs sm:text-sm ${
                    selectedCard?.id === card.id
                      ? "bg-indigo-600/40 border-indigo-300 text-white shadow-lg"
                      : "bg-slate-950/75 border-white/15 hover:border-purple-400/60 text-emerald-300"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="break-all">{card.text}</span>
                    <span className="shrink-0 text-[10px] uppercase font-sans px-2 py-0.5 rounded bg-white/10 text-purple-200">
                      {card.type}
                    </span>
                  </div>
                </button>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlockBuilderGame;
