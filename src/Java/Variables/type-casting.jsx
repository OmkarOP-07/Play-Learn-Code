"use client";

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Award, ChevronRight, Heart, Home, RefreshCw } from "lucide-react";
import { useJavaPoints } from "../JavaPointsContext";
import { GameTopBar, LockedChallengeView } from "../GameHeader";

const LEVELS = [
  {
    type: "multiple-choice",
    question: "What happens when you cast an int to a byte in Java?",
    options: [
      "The value is truncated if it's too large",
      "The value is automatically rounded",
      "A compilation error occurs",
      "The value remains unchanged",
    ],
    correctAnswer: 0,
    explanation:
      "When casting from int to byte, higher bits are truncated to fit within the byte range (-128 to 127).",
  },
  {
    type: "drag-drop",
    question: "Select the matching Java type for this literal:",
    sourceValue: "3.14159",
    targets: [
      { type: "int", result: "3", correct: false },
      { type: "double", result: "3.14159", correct: true },
      { type: "String", result: '"3.14159"', correct: false },
      { type: "char", result: "Invalid conversion", correct: false },
    ],
    explanation: "3.14159 is a double literal by default in Java.",
  },
  {
    type: "multiple-choice",
    question: "Which of these is an example of widening conversion?",
    options: ["double to int", "int to byte", "byte to int", "float to int"],
    correctAnswer: 2,
    explanation:
      "Widening conversions go from smaller to larger data types (byte -> int). No data loss occurs.",
  },
  {
    type: "drag-drop",
    question: "Convert this char to the appropriate type to get its numeric code:",
    sourceValue: "'A'",
    targets: [
      { type: "int", result: "65", correct: true },
      { type: "boolean", result: "Invalid conversion", correct: false },
      { type: "String", result: '"A"', correct: false },
      { type: "double", result: "65.0", correct: false },
    ],
    explanation: "Converting a char to int produces its ASCII/Unicode value (65 for 'A').",
  },
  {
    type: "multiple-choice",
    question: "What is the result of casting (byte) -150 in Java?",
    options: ["150", "-150", "106", "Error"],
    correctAnswer: 2,
    explanation:
      "-150 wraps modulo 256 into signed byte range (-128 to 127): -150 + 256 = 106.",
  },
];

export default function TypeCastingGame() {
  const navigate = useNavigate();
  const [gameState, setGameState] = useState("start");
  const [currentLevel, setCurrentLevel] = useState(0);
  const [lives, setLives] = useState(3);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState("");
  const [showFeedback, setShowFeedback] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isChecking, setIsChecking] = useState(false);

  const { points, addPoints, getGameStatus, markGameAsCompleted } = useJavaPoints();
  const gameStatus = getGameStatus("type-casting");

  useEffect(() => {
    if (gameState === "complete") {
      addPoints(10, "type-casting");
      markGameAsCompleted("type-casting");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gameState]);

  if (!gameStatus.isUnlocked) {
    return (
      <LockedChallengeView
        title="Type Casting"
        requiredPoints={40}
        currentPoints={points}
        tip="Tip: Complete Variables and Data Types to reach 40 points and unlock Type Casting."
      />
    );
  }

  const handleStart = () => {
    setCurrentLevel(0);
    setLives(3);
    setScore(0);
    setSelectedAnswer(null);
    setFeedback("");
    setShowFeedback(false);
    setIsChecking(false);
    setGameState("playing");
  };

  const handleComplete = async () => {
    await addPoints(10, "type-casting");
    markGameAsCompleted("type-casting");
    navigate("/Java/Conditionals/if-else");
  };

  const checkAnswer = (answer) => {
    if (isChecking) return;
    const currentQuestion = LEVELS[currentLevel];
    const isCorrect =
      currentQuestion.type === "multiple-choice"
        ? answer === currentQuestion.correctAnswer
        : Boolean(currentQuestion.targets[answer]?.correct);

    setIsChecking(true);

    if (isCorrect) {
      setScore((prev) => prev + 100);
      setFeedback("Correct! " + currentQuestion.explanation);
      setShowFeedback(true);
      setTimeout(() => {
        setShowFeedback(false);
        setSelectedAnswer(null);
        setIsChecking(false);
        if (currentLevel < LEVELS.length - 1) {
          setCurrentLevel((prev) => prev + 1);
        } else {
          setGameState("complete");
        }
      }, 1500);
    } else {
      const nextLives = lives - 1;
      setLives(nextLives);
      setFeedback("Incorrect. " + currentQuestion.explanation);
      setShowFeedback(true);
      setTimeout(() => {
        setShowFeedback(false);
        setSelectedAnswer(null);
        setIsChecking(false);
        if (nextLives <= 0) {
          setGameState("failure");
        }
      }, 1500);
    }
  };

  const handleSubmit = () => {
    if (selectedAnswer !== null) {
      checkAnswer(selectedAnswer);
    }
  };

  const renderQuestion = () => {
    const currentQuestion = LEVELS[currentLevel];

    if (currentQuestion.type === "multiple-choice") {
      return (
        <div className="w-full max-w-2xl mx-auto">
          <h3 className="text-xl font-bold mb-4 text-white">{currentQuestion.question}</h3>
          <div className="space-y-3">
            {currentQuestion.options.map((option, index) => (
              <button
                key={index}
                type="button"
                onClick={() => !isChecking && setSelectedAnswer(index)}
                className={`w-full text-left p-4 rounded-xl border-2 transition-all ${
                  selectedAnswer === index
                    ? "border-purple-400 bg-purple-600/30 text-white"
                    : "border-white/15 bg-white/5 hover:border-purple-400/50 text-purple-100"
                }`}
              >
                {option}
              </button>
            ))}
          </div>
          <button
            type="button"
            disabled={selectedAnswer === null || isChecking}
            onClick={handleSubmit}
            className="mt-6 px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500 rounded-xl font-bold disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            Submit Answer
          </button>
        </div>
      );
    }

    return (
      <div className="w-full max-w-2xl mx-auto">
        <h3 className="text-xl font-bold mb-4 text-white">{currentQuestion.question}</h3>

        <div className="flex justify-center mb-6">
          <div className="text-2xl font-mono bg-indigo-900/80 border border-indigo-400/30 px-6 py-3 rounded-xl text-emerald-300">
            {currentQuestion.sourceValue}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {currentQuestion.targets.map((target, index) => (
            <button
              key={index}
              type="button"
              onClick={() => !isChecking && setSelectedAnswer(index)}
              className={`text-left p-4 rounded-xl border-2 transition-all ${
                selectedAnswer === index
                  ? "border-purple-400 bg-purple-600/30 text-white"
                  : "border-white/15 bg-white/5 hover:border-purple-400/50 text-purple-100"
              }`}
            >
              <div className="font-bold mb-1">{target.type}</div>
              <div className="font-mono text-sm text-purple-200">{target.result}</div>
            </button>
          ))}
        </div>

        <button
          type="button"
          disabled={selectedAnswer === null || isChecking}
          onClick={handleSubmit}
          className="mt-6 px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500 rounded-xl font-bold disabled:opacity-50 disabled:cursor-not-allowed transition-all"
        >
          Submit Answer
        </button>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-900 to-violet-950 text-white pt-20 pb-16 px-4">
      <div className="max-w-4xl mx-auto">
        <GameTopBar
          title="Java Type Casting"
          points={points}
          badgeText={`Score: ${score}`}
          icon={<Award className="w-6 h-6 text-purple-300" />}
        />

        {/* Lives Bar */}
        {gameState === "playing" && (
          <div className="flex items-center justify-between mb-4 px-1">
            <span className="text-sm font-medium text-purple-200">
              Level {currentLevel + 1} of {LEVELS.length}
            </span>
            <div className="flex items-center gap-1">
              {[...Array(3)].map((_, i) => (
                <Heart
                  key={i}
                  className="w-5 h-5"
                  fill={i < lives ? "#ec4899" : "none"}
                  stroke={i < lives ? "#ec4899" : "#6b7280"}
                />
              ))}
            </div>
          </div>
        )}

        <main className="p-6 sm:p-8 bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl shadow-xl">
          {gameState === "start" && (
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="text-3xl font-bold mb-3">Type Conversion Challenge</h2>
              <p className="text-purple-200 mb-6">
                Test your knowledge of widening and narrowing conversions in Java.
              </p>
              <div className="bg-black/25 border border-white/10 p-6 rounded-xl mb-6 text-left">
                <h3 className="text-lg font-bold mb-3">How to Play</h3>
                <ul className="space-y-2 text-sm text-purple-100">
                  <li className="flex items-start gap-2">
                    <ChevronRight className="w-4 h-4 mt-0.5 text-purple-300 shrink-0" />
                    <span>Answer questions about implicit widening and explicit narrowing casts.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ChevronRight className="w-4 h-4 mt-0.5 text-purple-300 shrink-0" />
                    <span>You have 3 lives to complete all 5 levels.</span>
                  </li>
                </ul>
              </div>
              <button
                type="button"
                onClick={handleStart}
                className="px-8 py-3.5 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500 rounded-xl text-lg font-bold shadow-lg transition-all"
              >
                Start Game
              </button>
            </div>
          )}

          {gameState === "playing" && (
            <div className="space-y-6">
              {renderQuestion()}

              {showFeedback && (
                <div
                  className={`p-4 rounded-xl text-sm font-medium border ${
                    feedback.startsWith("Correct")
                      ? "bg-emerald-500/20 border-emerald-400/40 text-emerald-200"
                      : "bg-rose-500/20 border-rose-400/40 text-rose-200"
                  }`}
                >
                  {feedback}
                </div>
              )}

              <div className="w-full bg-white/10 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-indigo-400 to-purple-400 h-2 rounded-full transition-all"
                  style={{ width: `${((currentLevel + 1) / LEVELS.length) * 100}%` }}
                />
              </div>
            </div>
          )}

          {gameState === "failure" && (
            <div className="text-center max-w-xl mx-auto">
              <h2 className="text-3xl font-bold mb-3">Out of Lives!</h2>
              <p className="text-purple-200 mb-6">
                You reached level {currentLevel + 1} with a score of {score}. Give it another shot!
              </p>
              <div className="flex justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setGameState("start")}
                  className="px-5 py-2.5 bg-white/10 hover:bg-white/20 rounded-xl font-semibold inline-flex items-center gap-2"
                >
                  <Home className="w-4 h-4" />
                  <span>Menu</span>
                </button>
                <button
                  type="button"
                  onClick={handleStart}
                  className="px-6 py-2.5 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl font-semibold inline-flex items-center gap-2"
                >
                  <RefreshCw className="w-4 h-4" />
                  <span>Try Again</span>
                </button>
              </div>
            </div>
          )}

          {gameState === "complete" && (
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="text-3xl font-bold mb-3">Type Casting Mastered!</h2>
              <p className="text-purple-200 mb-6">
                Final Score: <strong>{score}</strong> · Lives Remaining: <strong>{lives}</strong>
              </p>

              <div className="bg-black/25 border border-white/10 p-6 rounded-xl mb-6 text-left space-y-2 text-sm text-purple-100">
                <p>
                  <ArrowRight className="inline w-4 h-4 mr-1 text-emerald-300" />
                  <strong>Widening (Implicit):</strong> Smaller to larger types (`byte → int → double`) happen automatically.
                </p>
                <p>
                  <ArrowRight className="inline w-4 h-4 mr-1 text-amber-300" />
                  <strong>Narrowing (Explicit):</strong> Larger to smaller types require explicit `(type)` cast and may truncate.
                </p>
              </div>

              <div className="flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={handleStart}
                  className="px-5 py-2.5 bg-white/10 hover:bg-white/20 rounded-xl font-semibold inline-flex items-center gap-2"
                >
                  <RefreshCw className="w-4 h-4" />
                  <span>Play Again</span>
                </button>
                <button
                  type="button"
                  onClick={handleComplete}
                  className="px-6 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-xl font-semibold inline-flex items-center gap-2"
                >
                  <span>Next: If-Else Conditionals</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
