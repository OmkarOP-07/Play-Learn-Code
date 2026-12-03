import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, CheckCircle2, Code, Lightbulb, RotateCcw, Trophy } from "lucide-react";
import { useJavaPoints } from "../JavaPointsContext";
import { GameTopBar, LockedChallengeView } from "../GameHeader";

const LEVELS = [
  {
    title: "The Storage Vault: Introducing Variables",
    description:
      "In Java, variables are containers that hold your data. Before using any data, declare the variable type and name.",
    challenge: "Declare an integer variable named 'score' in Java:",
    correctAnswer: "int score;",
    hint: "Use 'int' followed by the variable name 'score' and a semicolon: int score;",
  },
  {
    title: "Variable Types: Strings for Text",
    description:
      "Java uses int for whole numbers, double for decimals, String for text, and boolean for true/false values.",
    challenge: "Declare a String variable named 'playerName' and assign it the value \"Coder\":",
    correctAnswer: 'String playerName = "Coder";',
    hint: 'String values must use double quotes: String playerName = "Coder";',
  },
  {
    title: "Variable Assignment: Boolean Flags",
    description:
      "Use the assignment operator (=) to store a boolean true or false value without quotes.",
    challenge: "Declare a boolean variable named 'isGameOver' and set it to false:",
    correctAnswer: "boolean isGameOver = false;",
    hint: "Boolean values are written without quotes: boolean isGameOver = false;",
  },
];

const normalizeJavaStmt = (str) =>
  str
    .trim()
    .replace(/\s*=\s*/g, " = ")
    .replace(/\s*;\s*$/g, ";")
    .replace(/\s+/g, " ");

const JavaVariablesGame = () => {
  const navigate = useNavigate();
  const [currentLevel, setCurrentLevel] = useState(0);
  const [score, setScore] = useState(0);
  const [showWinMessage, setShowWinMessage] = useState(false);
  const [userInput, setUserInput] = useState("");
  const [feedback, setFeedback] = useState("");
  const [isCorrectFeedback, setIsCorrectFeedback] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [isAdvancing, setIsAdvancing] = useState(false);

  const { points, addPoints, getGameStatus, markGameAsCompleted } = useJavaPoints();
  const gameStatus = getGameStatus("variables");

  // Award points and mark completed as soon as the player finishes all levels
  useEffect(() => {
    if (showWinMessage) {
      addPoints(10, "variables");
      markGameAsCompleted("variables");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showWinMessage]);

  if (!gameStatus.isUnlocked) {
    return (
      <LockedChallengeView
        title="Variables"
        requiredPoints={20}
        currentPoints={points}
        tip="Tip: Complete the Printing Output and Basic Syntax challenges to unlock Variables."
      />
    );
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isAdvancing) return;

    const currentLevelData = LEVELS[currentLevel];
    const normalizedInput = normalizeJavaStmt(userInput);
    const normalizedExpected = normalizeJavaStmt(currentLevelData.correctAnswer);

    if (normalizedInput === normalizedExpected) {
      const pointsEarned = Math.max(5 - attempts, 1);
      setScore((prev) => prev + pointsEarned);
      setIsCorrectFeedback(true);
      setFeedback(`Correct! +${pointsEarned} challenge points`);
      setIsAdvancing(true);

      setTimeout(() => {
        if (currentLevel < LEVELS.length - 1) {
          setCurrentLevel((prev) => prev + 1);
          setUserInput("");
          setFeedback("");
          setAttempts(0);
        } else {
          setShowWinMessage(true);
        }
        setIsAdvancing(false);
      }, 900);
    } else {
      setAttempts((prev) => prev + 1);
      setIsCorrectFeedback(false);
      setFeedback("Not quite right. Check spelling, capitalization, and the trailing semicolon (;).");
    }
  };

  const handleReplay = () => {
    setCurrentLevel(0);
    setScore(0);
    setUserInput("");
    setFeedback("");
    setAttempts(0);
    setShowWinMessage(false);
  };

  const handleNextLevel = async () => {
    await addPoints(10, "variables");
    markGameAsCompleted("variables");
    navigate("/Java/Variables/data-types");
  };

  if (showWinMessage) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-900 to-violet-950 text-white pt-24 pb-12 px-4 flex items-center justify-center">
        <div className="w-full max-w-xl bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-8 text-center shadow-2xl">
          <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-amber-500/20 border border-amber-400/30 flex items-center justify-center">
            <Trophy className="w-9 h-9 text-amber-400" />
          </div>
          <h1 className="text-3xl font-bold mb-3">Variables Mastered!</h1>
          <p className="text-purple-200 mb-6">
            You completed all {LEVELS.length} Java variable challenges and earned your track points.
          </p>
          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="p-4 rounded-xl bg-black/25 border border-white/10">
              <p className="text-xs uppercase tracking-wider text-purple-300">Challenge Score</p>
              <p className="text-2xl font-bold text-white mt-1">{score}</p>
            </div>
            <div className="p-4 rounded-xl bg-black/25 border border-white/10">
              <p className="text-xs uppercase tracking-wider text-purple-300">Track Points</p>
              <p className="text-2xl font-bold text-emerald-300 mt-1">{points} / 170</p>
            </div>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={handleReplay}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 font-semibold transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Play Again</span>
            </button>
            <button
              type="button"
              onClick={handleNextLevel}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500 font-semibold shadow-lg shadow-indigo-500/30 transition-all"
            >
              <span>Next: Data Types</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  const currentLevelData = LEVELS[currentLevel];
  const progressPct = Math.round(((currentLevel + 1) / LEVELS.length) * 100);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-900 to-violet-950 text-white pt-20 pb-12 px-4">
      <div className="max-w-4xl mx-auto">
        <GameTopBar
          title="Java Variables Challenge"
          points={points}
          badgeText={`Level ${currentLevel + 1}/${LEVELS.length}`}
          icon={<Code className="w-6 h-6 text-purple-300" />}
        />

        {/* Progress Bar */}
        <div className="w-full h-2.5 bg-white/10 rounded-full overflow-hidden mb-6">
          <div
            className="h-full bg-gradient-to-r from-indigo-400 to-emerald-400 rounded-full transition-all duration-500"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        {/* Main Challenge Card */}
        <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-6 sm:p-8 shadow-xl mb-6">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <h2 className="text-xl sm:text-2xl font-bold text-white">{currentLevelData.title}</h2>
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-white/10 text-purple-200">
              Score: {score}
            </span>
          </div>

          <p className="text-purple-100 mb-4 leading-relaxed">{currentLevelData.description}</p>

          <div className="p-3.5 bg-slate-950/80 rounded-xl border-l-4 border-indigo-400 font-mono text-sm text-indigo-200 mb-6">
            // Remember: Declare the type, variable name, and end with a semicolon (;)
          </div>

          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-purple-300 mb-1">
                Your Challenge
              </h3>
              <p className="text-base sm:text-lg font-medium text-amber-300">
                {currentLevelData.challenge}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                placeholder="Type your Java statement here..."
                className="flex-1 px-4 py-3 rounded-xl bg-slate-950/90 border border-white/20 focus:border-purple-400 focus:outline-none text-emerald-300 font-mono text-sm sm:text-base placeholder-purple-300/40"
                disabled={isAdvancing}
              />
              <button
                type="submit"
                disabled={isAdvancing || !userInput.trim()}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 disabled:opacity-50 text-white font-semibold transition-all shrink-0"
              >
                Submit
              </button>
            </form>

            {feedback && (
              <div
                className={`p-3.5 rounded-xl border text-sm font-medium flex items-center gap-2 ${
                  isCorrectFeedback
                    ? "bg-emerald-500/20 border-emerald-400/40 text-emerald-200"
                    : "bg-rose-500/20 border-rose-400/40 text-rose-200"
                }`}
              >
                {isCorrectFeedback && <CheckCircle2 className="w-4 h-4 shrink-0" />}
                <span>{feedback}</span>
              </div>
            )}

            <button
              type="button"
              onClick={() => {
                setIsCorrectFeedback(false);
                setFeedback(`Hint: ${currentLevelData.hint}`);
              }}
              className="inline-flex items-center gap-1.5 text-sm text-purple-200 hover:text-white underline underline-offset-4"
            >
              <Lightbulb className="w-4 h-4 text-amber-300" />
              <span>Need a hint?</span>
            </button>
          </div>
        </div>

        {/* Variable Type Quick Reference */}
        <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-6 shadow-xl">
          <h3 className="text-base font-semibold text-white mb-4">Java Variable Quick Reference</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="border border-blue-400/40 bg-blue-500/10 rounded-xl p-4 text-center">
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-300">int</p>
              <p className="text-lg font-mono font-bold text-white mt-1">42</p>
              <p className="text-xs text-purple-200 mt-1">Whole numbers</p>
            </div>
            <div className="border border-emerald-400/40 bg-emerald-500/10 rounded-xl p-4 text-center">
              <p className="text-xs font-semibold uppercase tracking-wider text-emerald-300">String</p>
              <p className="text-lg font-mono font-bold text-white mt-1">"Text"</p>
              <p className="text-xs text-purple-200 mt-1">Text data</p>
            </div>
            <div className="border border-purple-400/40 bg-purple-500/10 rounded-xl p-4 text-center">
              <p className="text-xs font-semibold uppercase tracking-wider text-purple-300">boolean</p>
              <p className="text-lg font-mono font-bold text-white mt-1">true / false</p>
              <p className="text-xs text-purple-200 mt-1">Logical values</p>
            </div>
            <div className="border border-amber-400/40 bg-amber-500/10 rounded-xl p-4 text-center">
              <p className="text-xs font-semibold uppercase tracking-wider text-amber-300">double</p>
              <p className="text-lg font-mono font-bold text-white mt-1">3.14</p>
              <p className="text-xs text-purple-200 mt-1">Decimal numbers</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JavaVariablesGame;
