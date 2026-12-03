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
import { useTrackProgress } from "../context/TrackProgressContext";
import chatbotLogo from "../assets/chatbot-logo.png";

const GAME_TYPE_LABELS = {
  terminal: "Code Lab",
  blocks: "Block Builder",
  design: "Design Studio",
  bughunt: "Bug Hunter",
  sorter: "Algorithm & Match",
};

const SidebarPanel = ({
  trackTitle,
  chapters,
  selectedChapter,
  onSelectChapter,
  expandedChapter,
  onToggleExpand,
  points,
  maxPoints,
  completedCount,
  totalChallenges,
  isCompleted,
  isUnlocked,
  onCloseMobile,
}) => {
  const navigate = useNavigate();
  const progressPct = Math.min(100, Math.round((points / maxPoints) * 100));

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b border-white/10 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-purple-300" />
            <h2 className="text-sm font-bold uppercase tracking-wider text-purple-100">
              {trackTitle}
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
            <span className="text-white font-bold">
              {points} / {maxPoints} pts
            </span>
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
            onSelectChapter("all");
            if (onCloseMobile) onCloseMobile();
          }}
          className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-sm font-medium transition-colors ${
            selectedChapter === "all"
              ? "bg-gradient-to-r from-indigo-500/80 to-purple-600/80 text-white shadow"
              : "bg-white/5 hover:bg-white/10 text-purple-200 hover:text-white"
          }`}
        >
          <span>All Chapters</span>
          <span className="text-xs px-2 py-0.5 rounded-full bg-black/25">{chapters.length}</span>
        </button>
      </div>

      <div
        data-lenis-prevent
        className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-3 space-y-1.5 susu"
      >
        {chapters.map((chapter, idx) => {
          const isExpanded = expandedChapter === chapter.id;
          const isSelected = selectedChapter === chapter.id;
          const doneCount = chapter.games.filter((g) => isCompleted(g.id)).length;

          return (
            <div key={chapter.id} className="rounded-xl overflow-hidden">
              <button
                type="button"
                onClick={() => {
                  onToggleExpand(chapter.id);
                  onSelectChapter(chapter.id);
                }}
                className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-left transition-colors ${
                  isSelected
                    ? "bg-white/15 border border-purple-400/40 text-white"
                    : "hover:bg-white/10 text-purple-100"
                }`}
              >
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] uppercase tracking-wider text-purple-300 font-semibold">
                    Chapter {idx + 1} · {doneCount}/{chapter.games.length}
                  </p>
                  <p className="text-sm font-medium truncate">{chapter.shortTitle}</p>
                </div>
                {isExpanded ? (
                  <ChevronDown className="w-4 h-4 text-purple-300 shrink-0" />
                ) : (
                  <ChevronRight className="w-4 h-4 text-purple-300 shrink-0" />
                )}
              </button>

              {isExpanded && (
                <div className="mt-1 ml-3 pl-3 border-l border-white/10 space-y-1 pb-1">
                  {chapter.games.map((game) => {
                    const unlocked = isUnlocked(game.requiredPoints);
                    const done = isCompleted(game.id);
                    return (
                      <button
                        key={game.id}
                        type="button"
                        disabled={!unlocked}
                        onClick={() => {
                          if (!unlocked) return;
                          if (onCloseMobile) onCloseMobile();
                          navigate(game.path);
                        }}
                        className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-xs text-left transition-colors ${
                          unlocked
                            ? "hover:bg-white/10 text-purple-100 hover:text-white cursor-pointer"
                            : "text-purple-300/45 cursor-not-allowed"
                        }`}
                      >
                        <span className="truncate font-medium">{game.title}</span>
                        {done ? (
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        ) : unlocked ? (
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

      <div className="p-3 border-t border-white/10">
        <Link
          to="/chatbot"
          onClick={() => {
            if (onCloseMobile) onCloseMobile();
          }}
          className="flex items-center gap-3 p-3 rounded-xl bg-gradient-to-r from-indigo-500/20 to-purple-600/20 hover:from-indigo-500/30 hover:to-purple-600/30 border border-white/10 transition-colors"
        >
          <img
            src={chatbotLogo}
            alt="CodeQuest Assistant"
            className="w-8 h-8 rounded-lg object-cover shrink-0 shadow-sm"
          />
          <div className="min-w-0">
            <p className="text-xs font-semibold text-white truncate">Stuck? Ask AI Tutor</p>
            <p className="text-[11px] text-purple-200 truncate">Open CodeQuest Assistant</p>
          </div>
        </Link>
      </div>
    </div>
  );
};

/**
 * Reusable interactive course track hub matching the standardized Java curriculum UI/UX.
 */
const CourseTrackHub = ({
  trackKey,
  badgeLabel,
  heading,
  subtitle,
  sidebarTitle,
  chapters,
  maxPoints = 100,
}) => {
  const navigate = useNavigate();
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [selectedChapter, setSelectedChapter] = useState("all");
  const [expandedChapter, setExpandedChapter] = useState(chapters[0]?.id);

  const { getTrackStats, isTrackGameCompleted, isTrackGameUnlocked } = useTrackProgress();
  const { points } = getTrackStats(trackKey);

  const allGames = useMemo(() => chapters.flatMap((c) => c.games), [chapters]);

  const completedCount = useMemo(
    () => allGames.filter((g) => isTrackGameCompleted(trackKey, g.id)).length,
    [allGames, isTrackGameCompleted, trackKey]
  );

  const nextGame = useMemo(
    () =>
      allGames.find(
        (g) => isTrackGameUnlocked(trackKey, g.requiredPoints) && !isTrackGameCompleted(trackKey, g.id)
      ) || allGames[0],
    [allGames, isTrackGameCompleted, isTrackGameUnlocked, trackKey]
  );

  const visibleChapters = useMemo(() => {
    if (selectedChapter === "all") return chapters;
    return chapters.filter((c) => c.id === selectedChapter);
  }, [chapters, selectedChapter]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setMobileDrawerOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const progressPct = Math.min(100, Math.round((points / maxPoints) * 100));

  return (
    <div className="min-h-screen pt-16 bg-gradient-to-br from-indigo-950 via-purple-900 to-violet-950 text-white relative">
      <div className="pointer-events-none fixed top-1/4 -right-24 w-96 h-96 bg-purple-500 rounded-full filter blur-3xl opacity-15" />
      <div className="pointer-events-none fixed -bottom-32 -left-24 w-96 h-96 bg-indigo-500 rounded-full filter blur-3xl opacity-15" />

      {mobileDrawerOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setMobileDrawerOpen(false)}
          />
          <aside className="relative z-10 w-72 max-w-[85vw] mt-16 h-[calc(100dvh-4rem)] bg-indigo-950/95 backdrop-blur-xl border-r border-white/15 shadow-2xl">
            <SidebarPanel
              trackTitle={sidebarTitle}
              chapters={chapters}
              selectedChapter={selectedChapter}
              onSelectChapter={setSelectedChapter}
              expandedChapter={expandedChapter}
              onToggleExpand={(id) => setExpandedChapter((prev) => (prev === id ? null : id))}
              points={points}
              maxPoints={maxPoints}
              completedCount={completedCount}
              totalChallenges={allGames.length}
              isCompleted={(id) => isTrackGameCompleted(trackKey, id)}
              isUnlocked={(req) => isTrackGameUnlocked(trackKey, req)}
              onCloseMobile={() => setMobileDrawerOpen(false)}
            />
          </aside>
        </div>
      )}

      <div className="relative z-10 flex">
        <aside className="hidden lg:block w-72 shrink-0 sticky top-16 h-[calc(100dvh-4rem)] bg-black/25 backdrop-blur-xl border-r border-white/10">
          <SidebarPanel
            trackTitle={sidebarTitle}
            chapters={chapters}
            selectedChapter={selectedChapter}
            onSelectChapter={setSelectedChapter}
            expandedChapter={expandedChapter}
            onToggleExpand={(id) => setExpandedChapter((prev) => (prev === id ? null : id))}
            points={points}
            maxPoints={maxPoints}
            completedCount={completedCount}
            totalChallenges={allGames.length}
            isCompleted={(id) => isTrackGameCompleted(trackKey, id)}
            isUnlocked={(req) => isTrackGameUnlocked(trackKey, req)}
          />
        </aside>

        <main className="flex-1 min-w-0 px-4 sm:px-8 py-8 max-w-6xl mx-auto">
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
              <span>Chapters ({chapters.length})</span>
            </button>
          </div>

          <section className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 p-6 sm:p-8 mb-8 shadow-xl">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/25 border border-indigo-400/30 text-xs font-semibold text-indigo-200">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{badgeLabel}</span>
                </div>
                <h1 className="text-3xl sm:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-purple-200">
                  {heading}
                </h1>
                <p className="text-purple-200 text-sm sm:text-base">{subtitle}</p>
              </div>

              <div className="flex flex-col sm:flex-row md:flex-col items-stretch sm:items-center md:items-end gap-3 shrink-0">
                <div className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-black/25 border border-white/10 text-sm">
                  <Trophy className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>
                    <strong className="text-white">{points}</strong>
                    <span className="text-purple-300">
                      {" "}
                      / {maxPoints} pts ({progressPct}%)
                    </span>
                  </span>
                </div>

                {nextGame && (
                  <button
                    type="button"
                    onClick={() => navigate(nextGame.path)}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500 text-white font-semibold text-sm shadow-lg shadow-indigo-500/30 transition-all hover:-translate-y-0.5"
                  >
                    <Play className="w-4 h-4" />
                    <span>
                      {completedCount === allGames.length
                        ? "Replay First Challenge"
                        : `Continue: ${nextGame.title}`}
                    </span>
                  </button>
                )}
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-white/10 flex gap-2 overflow-x-auto pb-1">
              <button
                type="button"
                onClick={() => setSelectedChapter("all")}
                className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                  selectedChapter === "all"
                    ? "bg-white text-indigo-950"
                    : "bg-white/10 hover:bg-white/20 text-purple-100"
                }`}
              >
                All Chapters
              </button>
              {chapters.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => {
                    setSelectedChapter(c.id);
                    setExpandedChapter(c.id);
                  }}
                  className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                    selectedChapter === c.id
                      ? "bg-white text-indigo-950"
                      : "bg-white/10 hover:bg-white/20 text-purple-100"
                  }`}
                >
                  {c.shortTitle}
                </button>
              ))}
            </div>
          </section>

          <div className="space-y-10">
            {visibleChapters.map((chapter) => {
              const doneCount = chapter.games.filter((g) =>
                isTrackGameCompleted(trackKey, g.id)
              ).length;

              return (
                <section key={chapter.id} className="space-y-4">
                  <div className="flex flex-wrap items-end justify-between gap-2 border-b border-white/10 pb-3">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-purple-300">
                        Mission: {chapter.mission}
                      </p>
                      <h2 className="text-xl sm:text-2xl font-bold text-white">{chapter.title}</h2>
                    </div>
                    <span className="text-xs font-medium px-3 py-1 rounded-full bg-white/10 border border-white/10 text-purple-100">
                      {doneCount} / {chapter.games.length} Completed
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    {chapter.games.map((game) => {
                      const unlocked = isTrackGameUnlocked(trackKey, game.requiredPoints);
                      const completed = isTrackGameCompleted(trackKey, game.id);
                      const IconComponent = game.icon;

                      return (
                        <Link
                          key={game.id}
                          to={unlocked ? game.path : "#"}
                          onClick={(e) => {
                            if (!unlocked) e.preventDefault();
                          }}
                          className={`group flex flex-col justify-between rounded-2xl p-6 border transition-all duration-300 ${
                            unlocked
                              ? "bg-white/10 hover:bg-white/15 backdrop-blur-md border-white/15 hover:border-purple-400/50 hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-950/50"
                              : "bg-white/5 border-white/10 opacity-70 cursor-not-allowed"
                          }`}
                        >
                          <div>
                            <div className="flex items-start justify-between gap-3 mb-5">
                              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500/30 to-purple-600/30 border border-white/15 flex items-center justify-center text-purple-200 shrink-0">
                                {IconComponent ? (
                                  <IconComponent className="w-6 h-6" />
                                ) : (
                                  <Sparkles className="w-6 h-6" />
                                )}
                              </div>

                              <div className="flex flex-wrap items-center justify-end gap-1.5">
                                <span className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-black/30 border border-white/10 text-purple-200">
                                  {GAME_TYPE_LABELS[game.type] || "Challenge"}
                                </span>
                                {completed ? (
                                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/20 border border-emerald-400/30 text-emerald-300">
                                    <CheckCircle2 className="w-3.5 h-3.5" />
                                    <span>Completed</span>
                                  </span>
                                ) : unlocked ? (
                                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-500/25 border border-indigo-400/30 text-indigo-200">
                                    <Sparkles className="w-3.5 h-3.5" />
                                    <span>+{game.reward || 10} pts</span>
                                  </span>
                                ) : (
                                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-rose-500/15 border border-rose-400/30 text-rose-200">
                                    <Lock className="w-3.5 h-3.5" />
                                    <span>{game.requiredPoints} pts</span>
                                  </span>
                                )}
                              </div>
                            </div>

                            <p className="text-xs font-semibold uppercase tracking-wider text-purple-300 mb-1">
                              {game.mission}
                            </p>
                            <h3 className="text-xl font-bold text-white mb-2">{game.title}</h3>
                            <p className="text-sm text-purple-200 leading-relaxed">
                              {game.description}
                            </p>
                          </div>

                          <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-sm font-semibold">
                            {completed ? (
                              <>
                                <span className="text-emerald-300">Replay Challenge</span>
                                <ArrowRight className="w-4 h-4 text-emerald-300 transition-transform group-hover:translate-x-1" />
                              </>
                            ) : unlocked ? (
                              <>
                                <span className="text-purple-100 group-hover:text-white">
                                  Start Challenge
                                </span>
                                <ArrowRight className="w-4 h-4 text-purple-200 transition-transform group-hover:translate-x-1" />
                              </>
                            ) : (
                              <>
                                <span className="text-rose-200/90 text-xs">
                                  Unlock at {game.requiredPoints} pts (
                                  {Math.max(0, game.requiredPoints - points)} more)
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

export default CourseTrackHub;
