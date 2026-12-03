import React, { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, CheckCircle2, Database, RotateCcw } from "lucide-react";
import { useJavaPoints } from "../JavaPointsContext";
import { GameTopBar, LockedChallengeView } from "../GameHeader";

const QUESTIONS = [
  {
    id: 1,
    category: "Integer Types",
    title: "byte",
    description: "8-bit integer (-128 to 127)",
    memorySize: "1 byte",
    defaultValue: "0",
    correctAnswer: "byte temperature = 23;",
    useCase: "Memory-sensitive number storage",
    hint: "Good for small whole numbers",
  },
  {
    id: 2,
    category: "Integer Types",
    title: "short",
    description: "16-bit integer (-32,768 to 32,767)",
    memorySize: "2 bytes",
    defaultValue: "0",
    correctAnswer: "short population = 12000;",
    useCase: "Small to medium range numbers",
    hint: "Used when int is too large",
  },
  {
    id: 3,
    category: "Integer Types",
    title: "int",
    description: "32-bit integer",
    memorySize: "4 bytes",
    defaultValue: "0",
    correctAnswer: "int count = 1000000;",
    useCase: "Most common integer type",
    hint: "Standard choice for whole numbers",
  },
  {
    id: 4,
    category: "Integer Types",
    title: "long",
    description: "64-bit integer",
    memorySize: "8 bytes",
    defaultValue: "0L",
    correctAnswer: "long population = 8000000000L;",
    useCase: "Very large numbers",
    hint: "For numbers beyond int range",
  },
  {
    id: 5,
    category: "Floating Point",
    title: "float",
    description: "32-bit floating point",
    memorySize: "4 bytes",
    defaultValue: "0.0f",
    correctAnswer: "float price = 19.99f;",
    useCase: "Decimal numbers (lower precision)",
    hint: "Use when memory is a concern",
  },
  {
    id: 6,
    category: "Floating Point",
    title: "double",
    description: "64-bit floating point",
    memorySize: "8 bytes",
    defaultValue: "0.0d",
    correctAnswer: "double pi = 3.14159265359;",
    useCase: "Precise decimal calculations",
    hint: "Standard choice for decimals",
  },
  {
    id: 7,
    category: "Other Primitives",
    title: "boolean",
    description: "True/false value",
    memorySize: "1 bit",
    defaultValue: "false",
    correctAnswer: "boolean isActive = true;",
    useCase: "Logical conditions",
    hint: "For yes/no decisions",
  },
  {
    id: 8,
    category: "Other Primitives",
    title: "char",
    description: "16-bit Unicode character",
    memorySize: "2 bytes",
    defaultValue: "\\u0000",
    correctAnswer: "char grade = 'A';",
    useCase: "Single character storage",
    hint: "For individual characters",
  },
  {
    id: 9,
    category: "Object Types",
    title: "String",
    description: "Text sequence",
    memorySize: "Varies",
    defaultValue: "null",
    correctAnswer: 'String name = "John";',
    useCase: "Text handling",
    hint: "For text of any length",
  },
  {
    id: 10,
    category: "Object Types",
    title: "Array",
    description: "Fixed-size collection",
    memorySize: "Varies",
    defaultValue: "null",
    correctAnswer: "int[] numbers = new int[5];",
    useCase: "Storing multiple values",
    hint: "For collections of same type",
  },
  {
    id: 11,
    category: "Object Types",
    title: "Class",
    description: "Custom object type",
    memorySize: "Varies",
    defaultValue: "null",
    correctAnswer: "Student student = new Student();",
    useCase: "Complex data structures",
    hint: "For custom objects",
  },
  {
    id: 12,
    category: "Object Types",
    title: "Interface",
    description: "Abstract type definition",
    memorySize: "N/A",
    defaultValue: "N/A",
    correctAnswer: "List<String> items;",
    useCase: "Defining contracts",
    hint: "For implementing contracts",
  },
];

function DataTypesGame() {
  const navigate = useNavigate();
  const [score, setScore] = useState(0);
  const [draggedItem, setDraggedItem] = useState(null);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [completedItems, setCompletedItems] = useState([]);
  const [correctlyMatchedItems, setCorrectlyMatchedItems] = useState([]);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showError, setShowError] = useState(false);
  const [wrongAttempt, setWrongAttempt] = useState(null);
  const [recentlyCompleted, setRecentlyCompleted] = useState(null);
  const [shuffledAnswers, setShuffledAnswers] = useState([]);

  const { points, addPoints, getGameStatus, markGameAsCompleted } = useJavaPoints();
  const gameStatus = getGameStatus("data-types");

  const shuffleAnswers = useCallback(() => {
    const answers = QUESTIONS.map((q) => q.correctAnswer);
    setShuffledAnswers([...answers].sort(() => Math.random() - 0.5));
  }, []);

  useEffect(() => {
    shuffleAnswers();
  }, [shuffleAnswers]);

  const isGameComplete = completedItems.length === QUESTIONS.length;

  useEffect(() => {
    if (isGameComplete) {
      addPoints(10, "data-types");
      markGameAsCompleted("data-types");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isGameComplete]);

  if (!gameStatus.isUnlocked) {
    return (
      <LockedChallengeView
        title="Data Types"
        requiredPoints={30}
        currentPoints={points}
        tip="Tip: Complete the Variables challenge to reach 30 points and unlock Data Types."
      />
    );
  }

  const attemptMatch = (questionId, candidateAnswer) => {
    if (!candidateAnswer || completedItems.includes(questionId)) return;

    const question = QUESTIONS.find((q) => q.id === questionId);
    if (question && question.correctAnswer === candidateAnswer) {
      setScore((prev) => prev + 1);
      setRecentlyCompleted(questionId);
      setShowSuccess(true);
      setCorrectlyMatchedItems((prev) => [...prev, candidateAnswer]);
      setCompletedItems((prev) => [...prev, questionId]);
      setTimeout(() => {
        setRecentlyCompleted(null);
        setShowSuccess(false);
      }, 1000);
    } else {
      setWrongAttempt(questionId);
      setShowError(true);
      setTimeout(() => {
        setWrongAttempt(null);
        setShowError(false);
      }, 1500);
    }
    setDraggedItem(null);
    setSelectedAnswer(null);
  };

  const resetGame = () => {
    setScore(0);
    setCompletedItems([]);
    setDraggedItem(null);
    setSelectedAnswer(null);
    setShowError(false);
    setWrongAttempt(null);
    setCorrectlyMatchedItems([]);
    shuffleAnswers();
  };

  const handleNext = async () => {
    await addPoints(10, "data-types");
    markGameAsCompleted("data-types");
    navigate("/Java/Variables/type-casting");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-900 to-violet-950 text-white pt-20 pb-12 px-4">
      <div className="max-w-7xl mx-auto">
        <GameTopBar
          title="Java Data Types Match"
          points={points}
          badgeText={`${score} / ${QUESTIONS.length} Matched`}
          icon={<Database className="w-6 h-6 text-purple-300" />}
        />

        {/* Progress & Controls Bar */}
        <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-4 sm:p-5 mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <p className="text-sm text-purple-100">
              Drag a declaration card (or click a declaration, then click its matching data type) to solve all 12 types.
            </p>
            <div className="mt-2.5 flex items-center gap-3">
              <div className="w-48 h-2.5 bg-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-indigo-400 to-emerald-400 rounded-full transition-all duration-300"
                  style={{ width: `${(score / QUESTIONS.length) * 100}%` }}
                />
              </div>
              <span className="text-xs font-semibold text-purple-200">
                {score} / {QUESTIONS.length}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={resetGame}
            className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-sm font-semibold transition-colors shrink-0"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset Game</span>
          </button>
        </div>

        {isGameComplete ? (
          <div className="bg-white/10 backdrop-blur-md border border-emerald-400/30 rounded-2xl p-8 sm:p-10 text-center max-w-2xl mx-auto shadow-2xl">
            <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-emerald-500/20 flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8 text-emerald-400" />
            </div>
            <h2 className="text-3xl font-bold text-white mb-3">All Data Types Matched!</h2>
            <p className="text-purple-200 mb-6">
              You've completed all 12 Java primitive and reference data type challenges.
            </p>
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white font-semibold shadow-lg transition-all"
            >
              <span>Next: Type Casting</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Questions Grid */}
            <div className="lg:col-span-7">
              <h2 className="text-lg font-bold text-white mb-3">Data Types</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {QUESTIONS.map(
                  (question) =>
                    !correctlyMatchedItems.includes(question.correctAnswer) && (
                      <div
                        key={question.id}
                        className={`rounded-xl p-4 bg-white/10 backdrop-blur-sm border transition-all duration-200 ${
                          recentlyCompleted === question.id
                            ? "border-emerald-400 bg-emerald-500/20"
                            : wrongAttempt === question.id
                            ? "border-rose-400 bg-rose-500/20 shake"
                            : "border-white/15 hover:border-purple-400/50"
                        }`}
                      >
                        <div className="flex justify-between items-start gap-2 mb-1.5">
                          <h3 className="font-bold text-white text-base">{question.title}</h3>
                          <span className="text-[11px] px-2 py-0.5 rounded-full bg-white/10 text-purple-200">
                            {question.category}
                          </span>
                        </div>
                        <p className="text-purple-200 text-xs mb-2">{question.description}</p>
                        <div className="text-[11px] text-purple-300 space-y-0.5 mb-3">
                          <p>Memory: {question.memorySize} · Default: {question.defaultValue}</p>
                          <p>Use: {question.useCase}</p>
                        </div>

                        <div
                          onClick={() => selectedAnswer && attemptMatch(question.id, selectedAnswer)}
                          onDragOver={(e) => e.preventDefault()}
                          onDrop={(e) => {
                            e.preventDefault();
                            attemptMatch(question.id, draggedItem);
                          }}
                          className={`h-11 border-2 border-dashed rounded-lg flex items-center justify-center px-2 text-xs font-medium relative group transition-colors ${
                            selectedAnswer ? "cursor-pointer border-indigo-400 bg-indigo-500/15" : ""
                          } ${
                            recentlyCompleted === question.id
                              ? "border-emerald-400 bg-emerald-500/20 text-emerald-200"
                              : wrongAttempt === question.id
                              ? "border-rose-400 bg-rose-500/20 text-rose-200"
                              : "border-white/25 text-purple-200 hover:border-purple-400 hover:bg-black/25"
                          }`}
                        >
                          {recentlyCompleted === question.id ? (
                            <span>✓ Correct!</span>
                          ) : wrongAttempt === question.id ? (
                            <span>✗ Wrong match</span>
                          ) : (
                            <>
                              <span>{selectedAnswer ? "Click to place here" : "Drop or click declaration"}</span>
                              <div className="pointer-events-none opacity-0 group-hover:opacity-100 absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap bg-slate-900 text-purple-100 text-[11px] rounded-md px-2.5 py-1 transition-opacity border border-white/15 shadow-lg z-10">
                                Hint: {question.hint}
                              </div>
                            </>
                          )}
                        </div>
                      </div>
                    )
                )}
              </div>
            </div>

            {/* Answers List */}
            <div className="lg:col-span-5">
              <h2 className="text-lg font-bold text-white mb-3">Variable Declarations</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
                {shuffledAnswers.map(
                  (answer, index) =>
                    !correctlyMatchedItems.includes(answer) && (
                      <div
                        key={index}
                        draggable
                        onDragStart={() => setDraggedItem(answer)}
                        onClick={() =>
                          setSelectedAnswer((prev) => (prev === answer ? null : answer))
                        }
                        className={`rounded-xl p-3 cursor-pointer border transition-all ${
                          selectedAnswer === answer
                            ? "bg-indigo-600/40 border-indigo-300 shadow-lg"
                            : "bg-slate-950/75 border-white/15 hover:border-purple-400/60"
                        }`}
                      >
                        <code className="font-mono text-xs sm:text-sm text-emerald-300 break-all">
                          {answer}
                        </code>
                      </div>
                    )
                )}
              </div>
            </div>
          </div>
        )}

        {showSuccess && (
          <div className="fixed bottom-6 right-6 bg-emerald-600 text-white px-4 py-2.5 rounded-xl shadow-xl text-sm font-semibold z-50">
            ✓ Correct match!
          </div>
        )}

        {showError && (
          <div className="fixed bottom-6 right-6 bg-rose-600 text-white px-4 py-2.5 rounded-xl shadow-xl text-sm font-semibold z-50">
            ✗ Not a match — try another slot!
          </div>
        )}

        <style>{`
          @keyframes shake {
            0%, 100% { transform: translateX(0); }
            25% { transform: translateX(-5px); }
            75% { transform: translateX(5px); }
          }
          .shake {
            animation: shake 0.4s ease-in-out;
          }
        `}</style>
      </div>
    </div>
  );
}

export default DataTypesGame;
