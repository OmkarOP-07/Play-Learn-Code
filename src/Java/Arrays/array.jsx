"use client";

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDrag, useDrop } from "react-dnd";
import { Sparkles, ChevronRight, RotateCcw, CheckCircle2 } from "lucide-react";
import { useJavaPoints } from "../JavaPointsContext";
import { GameTopBar, LockedChallengeView } from "../GameHeader";

const arrayTypes = [
  { type: "int", syntax: "int[] arr = {1, 2, 3, 4};", values: [1, 2, 3, 4] },
  { type: "char", syntax: "char[] arr = {'A', 'B', 'C'};", values: ["A", "B", "C"] },
  { type: "boolean", syntax: "boolean[] arr = {true, false, true};", values: [true, false, true] },
];

export default function ArrayGamePage() {
  const navigate = useNavigate();
  const [droppedArray, setDroppedArray] = useState(null);
  const [testedTypes, setTestedTypes] = useState([]);
  const { points, addPoints, getGameStatus, markGameAsCompleted } = useJavaPoints();

  const gameStatus = getGameStatus("array");

  const handleSelectOrDrop = (typeName) => {
    const found = arrayTypes.find((arr) => arr.type === typeName);
    if (!found) return;
    setDroppedArray(found);
    setTestedTypes((prev) => (prev.includes(typeName) ? prev : [...prev, typeName]));
    addPoints(10, "array");
    markGameAsCompleted("array");
  };

  const ArrayDragItem = ({ type, syntax }) => {
    const [{ isDragging }, drag] = useDrag(() => ({
      type: "ARRAY",
      item: { type, syntax },
      collect: (monitor) => ({
        isDragging: monitor.isDragging(),
      }),
    }));

    return (
      <div
        ref={drag}
        onClick={() => handleSelectOrDrop(type)}
        className={`flex-1 min-w-[140px] bg-white/10 hover:bg-white/20 border border-white/20 rounded-xl p-4 flex flex-col items-center justify-center cursor-pointer transition-all ${
          isDragging ? "opacity-50 scale-95" : "opacity-100"
        } ${droppedArray?.type === type ? "ring-2 ring-emerald-400 bg-emerald-500/15" : ""}`}
      >
        <span className="text-base font-bold text-white">{type}[] Array</span>
        <span className="text-xs text-purple-200 mt-1">Drag or click</span>
      </div>
    );
  };

  const [{ isOver }, drop] = useDrop(() => ({
    accept: "ARRAY",
    drop: (item) => handleSelectOrDrop(item.type),
    collect: (monitor) => ({
      isOver: monitor.isOver(),
    }),
  }));

  if (!gameStatus.isUnlocked) {
    return (
      <LockedChallengeView
        title="Array Basics"
        requiredPoints={100}
        currentPoints={points}
        tip="Tip: Complete the Exception Handling challenge to reach 100 points and unlock Array Basics."
      />
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-900 to-violet-950 text-white pt-20 pb-12 px-4">
      <div className="max-w-4xl mx-auto">
        <GameTopBar
          title="Array Basics Explorer"
          points={points}
          badgeText={`${testedTypes.length}/${arrayTypes.length} Explored`}
          icon={<Sparkles className="h-6 w-6 text-purple-300" />}
        />

        <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-6 sm:p-8 shadow-xl space-y-6">
          <div>
            <h2 className="text-xl font-bold text-white">Mission: Learn How Arrays Are Indexed</h2>
            <p className="text-sm text-purple-200 mt-1">
              Drag (or click) an array type into the memory zone to inspect how Java stores zero-indexed elements.
            </p>
          </div>

          <div className="flex flex-wrap gap-4">
            {arrayTypes.map((array) => (
              <ArrayDragItem key={array.type} type={array.type} syntax={array.syntax} />
            ))}
          </div>

          <div
            ref={drop}
            className={`w-full min-h-[180px] border-2 border-dashed rounded-2xl p-6 flex items-center justify-center transition-colors ${
              isOver
                ? "border-emerald-400 bg-emerald-500/15"
                : "border-white/25 bg-black/30"
            }`}
          >
            {droppedArray ? (
              <div className="text-center space-y-4">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-xs font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Array Loaded (+10 track points awarded once)</span>
                </div>
                <p className="text-lg font-mono font-bold text-emerald-300">{droppedArray.syntax}</p>
                <div className="flex flex-wrap justify-center gap-3">
                  {droppedArray.values.map((el, index) => (
                    <div key={index} className="flex flex-col items-center">
                      <div className="w-14 h-14 rounded-xl bg-white/10 border border-purple-400/40 flex items-center justify-center font-mono font-bold text-white">
                        {el.toString()}
                      </div>
                      <span className="mt-1.5 text-xs font-mono text-purple-300">[{index}]</span>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <p className="text-purple-200 text-sm">Drop or click an array card above to visualize its memory slots</p>
            )}
          </div>

          <div className="flex flex-wrap justify-between gap-3 pt-2">
            <button
              type="button"
              onClick={() => setDroppedArray(null)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-sm font-semibold transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reset View</span>
            </button>

            {droppedArray && (
              <button
                type="button"
                onClick={() => navigate("/Java/OOPS/ClassesAndObjects")}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500 text-white text-sm font-semibold shadow-lg transition-all"
              >
                <span>Next: Classes &amp; Objects</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
