"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Lock,
  Menu,
  Play,
  Sparkles,
  Trophy,
  X,
} from "lucide-react";
import { useJavaPoints } from "../Java/JavaPointsContext";

const POINTS_REQUIRED = {
  "printing-output": 0,
  "basic-syntax": 10,
  variables: 20,
  "data-types": 30,
  "type-casting": 40,
  "if-else": 50,
  switch: 60,
  "for-loop": 70,
  "while-loop": 80,
  exception: 90,
  array: 100,
  ClassesAndObjects: 110,
  inheritance: 120,
  encapsulation: 130,
  constructors: 140,
  ArrayGame: 150,
  HashMapGame: 160,
};

const JAVA_CONCEPTS = [
  {
    id: 1,
    shortTitle: "Beginner",
    title: "Beginner (Introduction to Coding)",
    mission: "Awaken the Coder",
    script: "Take your first step into Java by printing output and mastering core syntax.",
    subtopics: [
      {
        id: 1.1,
        gameId: "printing-output",
        title: "Printing Output",
        path: "/Java/Beginner/printing-output",
        mission: "First Words",
        script: "Print 'Hello, World!' to the console and start your Java adventure.",
        icon: "https://img.icons8.com/color/96/000000/print.png",
      },
      {
        id: 1.2,
        gameId: "basic-syntax",
        title: "Basic Syntax",
        path: "/Java/Beginner/basic-syntax",
        mission: "Cracking the Code",
        script: "Understand class structure, main methods, and essential Java syntax.",
        icon: "https://img.icons8.com/color/96/000000/code.png",
      },
    ],
  },
  {
    id: 2,
    shortTitle: "Variables",
    title: "Variables & Data Types",
    mission: "Unlock the Secrets",
    script: "Store, inspect, and convert values safely using Java's type system.",
    subtopics: [
      {
        id: 2.1,
        gameId: "variables",
        title: "Declaring Variables",
        path: "/Java/Variables/variables",
        mission: "The Storage Vault",
        script: "Learn how to declare and assign variables properly in Java.",
        icon: "https://img.icons8.com/color/96/000000/database.png",
      },
      {
        id: 2.2,
        gameId: "data-types",
        title: "Data Types",
        path: "/Java/Variables/data-types",
        mission: "Know Your Elements",
        script: "Match numbers, characters, booleans, and strings to the right types.",
        icon: "https://img.icons8.com/color/96/000000/bulleted-list.png",
      },
      {
        id: 2.3,
        gameId: "type-casting",
        title: "Type Casting",
        path: "/Java/Variables/type-casting",
        mission: "Shape Shifter",
        script: "Convert values between compatible primitive types with confidence.",
        icon: "https://img.icons8.com/color/96/000000/exchange.png",
      },
    ],
  },
  {
    id: 3,
    shortTitle: "Conditionals",
    title: "Conditional Statements",
    mission: "Choose Your Path",
    script: "Branch program execution dynamically based on conditions and choices.",
    subtopics: [
      {
        id: 3.1,
        gameId: "if-else",
        title: "If-Else Statements",
        path: "/Java/Conditionals/if-else",
        mission: "The Forked Road",
        script: "Guide program flow with boolean checks and else-if branches.",
        icon: "https://img.icons8.com/color/96/000000/split.png",
      },
      {
        id: 3.2,
        gameId: "switch",
        title: "Switch Statements",
        path: "/Java/Conditionals/switch",
        mission: "The Control Panel",
        script: "Route clean multi-option decisions using switch cases.",
        icon: "https://img.icons8.com/color/96/000000/toggle-off.png",
      },
    ],
  },
  {
    id: 4,
    shortTitle: "Loops",
    title: "Loops & Iteration",
    mission: "Master the Loops",
    script: "Repeat tasks cleanly without redundant code using for and while loops.",
    subtopics: [
      {
        id: 4.1,
        gameId: "for-loop",
        title: "For Loops",
        path: "/Java/Loops/for-loop",
        mission: "Counting Steps",
        script: "Repeat a task a fixed number of times by mastering the for loop.",
        icon: "https://img.icons8.com/color/96/000000/refresh.png",
      },
      {
        id: 4.2,
        gameId: "while-loop",
        title: "While Loops",
        path: "/Java/Loops/while-loop",
        mission: "Endless Journey",
        script: "Keep iterating as long as a condition remains true.",
        icon: "https://img.icons8.com/color/96/000000/infinity.png",
      },
    ],
  },
  {
    id: 5,
    shortTitle: "Exceptions",
    title: "Exception Handling",
    mission: "Handle the Errors",
    script: "Catch and recover from runtime errors gracefully without crashing.",
    subtopics: [
      {
        id: 5.1,
        gameId: "exception",
        title: "Exceptions",
        path: "/Java/Exception/exception",
        mission: "The Error Wizard",
        script: "Use try, catch, and finally blocks to handle unexpected errors.",
        icon: "https://img.icons8.com/color/96/000000/error.png",
      },
    ],
  },
  {
    id: 6,
    shortTitle: "Arrays",
    title: "Arrays & Lists",
    mission: "Find the Patterns",
    script: "Organize fixed sequences of values using zero-indexed Java arrays.",
    subtopics: [
      {
        id: 6.1,
        gameId: "array",
        title: "Array Basics",
        path: "/Java/Arrays/array",
        mission: "Organized Storage",
        script: "Store and index multiple values cleanly inside Java arrays.",
        icon: "https://img.icons8.com/color/96/000000/data-sheet.png",
      },
    ],
  },
  {
    id: 7,
    shortTitle: "OOP",
    title: "Object-Oriented Programming (OOP)",
    mission: "Forge Your Identity",
    script: "Model real-world systems with classes, inheritance, encapsulation, and constructors.",
    subtopics: [
      {
        id: 7.1,
        gameId: "ClassesAndObjects",
        title: "Classes & Objects",
        path: "/Java/OOPS/ClassesAndObjects",
        mission: "Blueprints of Creation",
        script: "Create reusable class blueprints and instantiate objects from them.",
        icon: "https://img.icons8.com/color/96/000000/class.png",
      },
      {
        id: 7.2,
        gameId: "inheritance",
        title: "Inheritance",
        path: "/Java/OOPS/inheritance",
        mission: "Passing the Legacy",
        script: "Extend parent classes so subclasses inherit shared fields and methods.",
        icon: "https://img.icons8.com/color/96/000000/genealogy.png",
      },
      {
        id: 7.3,
        gameId: "encapsulation",
        title: "Encapsulation",
        path: "/Java/OOPS/encapsulation",
        mission: "The Secret Vault",
        script: "Protect internal object state with private fields and controlled methods.",
        icon: "https://img.icons8.com/color/96/000000/lock.png",
      },
      {
        id: 7.4,
        gameId: "constructors",
        title: "Constructors",
        path: "/Java/OOPS/Constructors",
        mission: "The Constructor Wizard",
        script: "Initialize objects cleanly the moment they are created.",
        icon: "https://img.icons8.com/color/96/000000/constructor.png",
      },
    ],
  },
  {
    id: 9,
    shortTitle: "Collections",
    title: "Collections",
    mission: "Organize the Chaos",
    script: "Work with dynamic lists and fast key-value lookups using Java Collections.",
    subtopics: [
      {
        id: 9.1,
        gameId: "ArrayGame",
        title: "Lists & Arrays",
        path: "/Java/Collections/ArrayGame",
        mission: "The Treasure Chest",
        script: "Manage dynamic collections of items using ArrayList.",
        icon: "https://img.icons8.com/color/96/000000/box.png",
      },
      {
        id: 9.2,
        gameId: "HashMapGame",
        title: "HashMaps",
        path: "/Java/Collections/HashMapGame",
        mission: "The Secret Index",
        script: "Store and retrieve key-value pairs quickly using HashMap.",
        icon: "https://img.icons8.com/color/96/000000/list.png",
      },
    ],
  },
];

const SidebarContent = ({
  concepts,
  selectedTopic,
  onSelectTopic,
  expandedChapter,
  onToggleExpand,
  getGameStatus,
  points,
  totalChallenges,
  completedCount,
  onCloseMobile,
}) => {
  const navigate = useNavigate();
  const progressPct = Math.min(100, Math.round((points / 170) * 100));

  return (
    <div className="flex flex-col h-full">
      {/* Sidebar Header & Overall Progress */}
      <div className="p-4 border-b border-white/10 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-purple-300" />
            <h2 className="text-sm font-bold uppercase tracking-wider text-purple-100">
              Java Curriculum
            </h2>
          </div>
          {onCloseMobile && (
            <button
              type="button"
              onClick={onCloseMobile}
              className="lg:hidden p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-purple-200 hover:text-white transition-colors"
              aria-label="Close curriculum drawer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-purple-200 font-medium">
              {completedCount}/{totalChallenges} Completed
            </span>
            <span className="text-white font-bold">{points} / 170 pts</span>
          </div>
          <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-indigo-400 via-purple-400 to-emerald-400 transition-all duration-500"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            onSelectTopic("all");
            if (onCloseMobile) onCloseMobile();
          }}
          className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-sm font-medium transition-colors ${
            selectedTopic === "all"
              ? "bg-gradient-to-r from-indigo-500/80 to-purple-600/80 text-white shadow"
              : "bg-white/5 hover:bg-white/10 text-purple-200 hover:text-white"
          }`}
        >
          <span>All Chapters</span>
          <span className="text-xs px-2 py-0.5 rounded-full bg-black/25">
            {concepts.length}
          </span>
        </button>
      </div>

      {/* Scrollable Chapters List */}
      <div
        data-lenis-prevent
        className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-3 space-y-1.5 susu"
      >
        {concepts.map((concept, idx) => {
          const isExpanded = expandedChapter === concept.id;
          const isSelected = selectedTopic === concept.id;
          const chapterDone = concept.subtopics.filter(
            (s) => getGameStatus(s.gameId).isCompleted
          ).length;

          return (
            <div key={concept.id} className="rounded-xl overflow-hidden">
              <button
                type="button"
                onClick={() => {
                  onToggleExpand(concept.id);
                  onSelectTopic(concept.id);
                }}
                className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-left transition-colors ${
                  isSelected
                    ? "bg-white/15 border border-purple-400/40 text-white"
                    : "hover:bg-white/10 text-purple-100"
                }`}
              >
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] uppercase tracking-wider text-purple-300 font-semibold">
                    Chapter {idx + 1} · {chapterDone}/{concept.subtopics.length}
                  </p>
                  <p className="text-sm font-medium truncate">{concept.shortTitle}</p>
                </div>
                {isExpanded ? (
                  <ChevronDown className="w-4 h-4 text-purple-300 shrink-0" />
                ) : (
                  <ChevronRight className="w-4 h-4 text-purple-300 shrink-0" />
                )}
              </button>

              {isExpanded && (
                <div className="mt-1 ml-3 pl-3 border-l border-white/10 space-y-1 pb-1">
                  {concept.subtopics.map((subtopic) => {
                    const status = getGameStatus(subtopic.gameId);
                    return (
                      <button
                        key={subtopic.id}
                        type="button"
                        disabled={!status.isUnlocked}
                        onClick={() => {
                          if (!status.isUnlocked) return;
                          if (onCloseMobile) onCloseMobile();
                          navigate(subtopic.path);
                        }}
                        className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-xs text-left transition-colors ${
                          status.isUnlocked
                            ? "hover:bg-white/10 text-purple-100 hover:text-white cursor-pointer"
                            : "text-purple-300/45 cursor-not-allowed"
                        }`}
                      >
                        <span className="truncate font-medium">{subtopic.title}</span>
                        {status.isCompleted ? (
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        ) : status.isUnlocked ? (
                          <Play className="w-3.5 h-3.5 text-indigo-300 shrink-0" />
                        ) : (
                          <Lock className="w-3.5 h-3.5 text-rose-400/70 shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Sidebar Certification Footer */}
      <div className="p-3 border-t border-white/10">
        <Link
          to="/CertGen"
          onClick={() => {
            if (onCloseMobile) onCloseMobile();
          }}
          className="flex items-center gap-3 p-3 rounded-xl bg-gradient-to-r from-indigo-500/20 to-purple-600/20 hover:from-indigo-500/30 hover:to-purple-600/30 border border-white/10 transition-colors"
        >
          <div className="w-8 h-8 rounded-lg bg-amber-500/20 flex items-center justify-center shrink-0">
            <Trophy className="w-4 h-4 text-amber-400" />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-semibold text-white truncate">Java Certificate</p>
            <p className="text-[11px] text-purple-200 truncate">
              {progressPct >= 80
                ? "Unlocked! View certificate"
                : `${Math.max(0, 136 - points)} pts left (80%)`}
            </p>
          </div>
        </Link>
      </div>
    </div>
  );
};

const JavaLearning = () => {
  const navigate = useNavigate();
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState("all");
  const [expandedChapter, setExpandedChapter] = useState(1);

  const { points, getGameStatus } = useJavaPoints();

  const allSubtopics = useMemo(
    () => JAVA_CONCEPTS.flatMap((chapter) => chapter.subtopics),
    []
  );

  const completedCount = useMemo(
    () => allSubtopics.filter((s) => getGameStatus(s.gameId).isCompleted).length,
    [allSubtopics, getGameStatus]
  );

  const nextChallenge = useMemo(
    () =>
      allSubtopics.find((s) => {
        const st = getGameStatus(s.gameId);
        return st.isUnlocked && !st.isCompleted;
      }) || allSubtopics[0],
    [allSubtopics, getGameStatus]
  );

  const visibleChapters = useMemo(() => {
    if (selectedTopic === "all") return JAVA_CONCEPTS;
    return JAVA_CONCEPTS.filter((c) => c.id === selectedTopic);
  }, [selectedTopic]);

  // Close mobile drawer on Escape
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setMobileDrawerOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleToggleExpand = (chapterId) => {
    setExpandedChapter((prev) => (prev === chapterId ? null : chapterId));
  };

  const progressPct = Math.min(100, Math.round((points / 170) * 100));

  return (
    <div className="min-h-screen pt-16 bg-gradient-to-br from-indigo-950 via-purple-900 to-violet-950 text-white relative">
      {/* Subtle ambient background glows */}
      <div className="pointer-events-none fixed top-1/4 -right-24 w-96 h-96 bg-purple-500 rounded-full filter blur-3xl opacity-15" />
      <div className="pointer-events-none fixed -bottom-32 -left-24 w-96 h-96 bg-indigo-500 rounded-full filter blur-3xl opacity-15" />

      {/* Mobile / Tablet Slide-Over Drawer */}
      {mobileDrawerOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setMobileDrawerOpen(false)}
          />
          <aside className="relative z-10 w-72 max-w-[85vw] mt-16 h-[calc(100dvh-4rem)] bg-indigo-950/95 backdrop-blur-xl border-r border-white/15 shadow-2xl">
            <SidebarContent
              concepts={JAVA_CONCEPTS}
              selectedTopic={selectedTopic}
              onSelectTopic={setSelectedTopic}
              expandedChapter={expandedChapter}
              onToggleExpand={handleToggleExpand}
              getGameStatus={getGameStatus}
              points={points}
              totalChallenges={allSubtopics.length}
              completedCount={completedCount}
              onCloseMobile={() => setMobileDrawerOpen(false)}
            />
          </aside>
        </div>
      )}

      <div className="relative z-10 flex">
        {/* Desktop Sticky Sidebar */}
        <aside className="hidden lg:block w-72 shrink-0 sticky top-16 h-[calc(100dvh-4rem)] bg-black/25 backdrop-blur-xl border-r border-white/10">
          <SidebarContent
            concepts={JAVA_CONCEPTS}
            selectedTopic={selectedTopic}
            onSelectTopic={setSelectedTopic}
            expandedChapter={expandedChapter}
            onToggleExpand={handleToggleExpand}
            getGameStatus={getGameStatus}
            points={points}
            totalChallenges={allSubtopics.length}
            completedCount={completedCount}
          />
        </aside>

        {/* Main Content */}
        <main className="flex-1 min-w-0 px-4 sm:px-8 py-8 max-w-6xl mx-auto">
          {/* Top Navigation & Mobile Curriculum Trigger */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <Link
              to="/learn"
              className="inline-flex items-center gap-2 text-sm font-medium text-purple-200 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Courses</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileDrawerOpen(true)}
              className="lg:hidden inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-sm font-medium transition-colors"
            >
              <Menu className="w-4 h-4" />
              <span>Chapters ({JAVA_CONCEPTS.length})</span>
            </button>
          </div>

          {/* Course Header Card */}
          <section className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 p-6 sm:p-8 mb-8 shadow-xl">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/25 border border-indigo-400/30 text-xs font-semibold text-indigo-200">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Interactive Java Track</span>
                </div>
                <h1 className="text-3xl sm:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-purple-200">
                  Master Java by Playing
                </h1>
                <p className="text-purple-200 text-sm sm:text-base">
                  Complete each challenge to earn 10 points and unlock the next Java concept.
                  Reach 80% (136 pts) to earn your certificate.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row md:flex-col items-stretch sm:items-center md:items-end gap-3 shrink-0">
                <div className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-black/25 border border-white/10 text-sm">
                  <Trophy className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>
                    <strong className="text-white">{points}</strong>
                    <span className="text-purple-300"> / 170 pts ({progressPct}%)</span>
                  </span>
                </div>

                {nextChallenge && (
                  <button
                    type="button"
                    onClick={() => navigate(nextChallenge.path)}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500 text-white font-semibold text-sm shadow-lg shadow-indigo-500/30 transition-all hover:-translate-y-0.5"
                  >
                    <Play className="w-4 h-4" />
                    <span>
                      {completedCount === allSubtopics.length
                        ? "Replay First Challenge"
                        : `Continue: ${nextChallenge.title}`}
                    </span>
                  </button>
                )}
              </div>
            </div>

            {/* Chapter Filter Pills */}
            <div className="mt-6 pt-5 border-t border-white/10 flex gap-2 overflow-x-auto pb-1">
              <button
                type="button"
                onClick={() => setSelectedTopic("all")}
                className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                  selectedTopic === "all"
                    ? "bg-white text-indigo-950"
                    : "bg-white/10 hover:bg-white/20 text-purple-100"
                }`}
              >
                All Chapters
              </button>
              {JAVA_CONCEPTS.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => {
                    setSelectedTopic(c.id);
                    setExpandedChapter(c.id);
                  }}
                  className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                    selectedTopic === c.id
                      ? "bg-white text-indigo-950"
                      : "bg-white/10 hover:bg-white/20 text-purple-100"
                  }`}
                >
                  {c.shortTitle}
                </button>
              ))}
            </div>
          </section>

          {/* Chapters & Standardized Challenge Cards */}
          <div className="space-y-10">
            {visibleChapters.map((chapter) => {
              const chapterDone = chapter.subtopics.filter(
                (s) => getGameStatus(s.gameId).isCompleted
              ).length;

              return (
                <section key={chapter.id} className="space-y-4">
                  <div className="flex flex-wrap items-end justify-between gap-2 border-b border-white/10 pb-3">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-purple-300">
                        Mission: {chapter.mission}
                      </p>
                      <h2 className="text-xl sm:text-2xl font-bold text-white">
                        {chapter.title}
                      </h2>
                    </div>
                    <span className="text-xs font-medium px-3 py-1 rounded-full bg-white/10 border border-white/10 text-purple-100">
                      {chapterDone} / {chapter.subtopics.length} Completed
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    {chapter.subtopics.map((subtopic) => {
                      const gameStatus = getGameStatus(subtopic.gameId);
                      const requiredPts = POINTS_REQUIRED[subtopic.gameId] ?? 0;

                      return (
                        <Link
                          key={subtopic.id}
                          to={gameStatus.isUnlocked ? subtopic.path : "#"}
                          onClick={(e) => {
                            if (!gameStatus.isUnlocked) e.preventDefault();
                          }}
                          className={`group flex flex-col justify-between rounded-2xl p-6 border transition-all duration-300 ${
                            gameStatus.isUnlocked
                              ? "bg-white/10 hover:bg-white/15 backdrop-blur-md border-white/15 hover:border-purple-400/50 hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-950/50"
                              : "bg-white/5 border-white/10 opacity-70 cursor-not-allowed"
                          }`}
                        >
                          <div>
                            {/* Top Icon + Status Badge */}
                            <div className="flex items-start justify-between gap-3 mb-5">
                              <div className="w-14 h-14 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center p-2 shrink-0">
                                <img
                                  src={subtopic.icon}
                                  alt={subtopic.title}
                                  className="w-full h-full object-contain"
                                />
                              </div>

                              {gameStatus.isCompleted ? (
                                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-500/20 border border-emerald-400/30 text-emerald-300">
                                  <CheckCircle2 className="w-3.5 h-3.5" />
                                  <span>Completed</span>
                                </span>
                              ) : gameStatus.isUnlocked ? (
                                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-indigo-500/25 border border-indigo-400/30 text-indigo-200">
                                  <Sparkles className="w-3.5 h-3.5" />
                                  <span>+10 pts</span>
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-rose-500/15 border border-rose-400/30 text-rose-200">
                                  <Lock className="w-3.5 h-3.5" />
                                  <span>{requiredPts} pts</span>
                                </span>
                              )}
                            </div>

                            {/* Title & Description */}
                            <p className="text-xs font-semibold uppercase tracking-wider text-purple-300 mb-1">
                              {subtopic.mission}
                            </p>
                            <h3 className="text-xl font-bold text-white mb-2">
                              {subtopic.title}
                            </h3>
                            <p className="text-sm text-purple-200 leading-relaxed">
                              {subtopic.script}
                            </p>
                          </div>

                          {/* Card Footer CTA */}
                          <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-sm font-semibold">
                            {gameStatus.isCompleted ? (
                              <>
                                <span className="text-emerald-300">Replay Challenge</span>
                                <ArrowRight className="w-4 h-4 text-emerald-300 transition-transform group-hover:translate-x-1" />
                              </>
                            ) : gameStatus.isUnlocked ? (
                              <>
                                <span className="text-purple-100 group-hover:text-white">
                                  Start Challenge
                                </span>
                                <ArrowRight className="w-4 h-4 text-purple-200 transition-transform group-hover:translate-x-1" />
                              </>
                            ) : (
                              <>
                                <span className="text-rose-200/90 text-xs">
                                  Unlock at {requiredPts} pts ({Math.max(0, requiredPts - points)} more)
                                </span>
                                <Lock className="w-4 h-4 text-rose-300/80" />
                              </>
                            )}
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </section>
              );
            })}
          </div>
        </main>
      </div>
    </div>
  );
};

export default JavaLearning;
