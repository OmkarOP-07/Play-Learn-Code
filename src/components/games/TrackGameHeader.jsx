import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Award, CheckCircle2, Lock, RotateCcw, Sparkles, Trophy } from "lucide-react";

export const TrackGameHeader = ({ backTo, title, points, maxPoints = 100, badgeText, icon }) => (
  <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
    <div className="flex items-center gap-3 min-w-0">
      <Link
        to={backTo}
        className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white transition-colors shrink-0"
        title="Back to Track"
      >
        <ArrowLeft className="w-4 h-4" />
      </Link>
      {icon && <span className="shrink-0">{icon}</span>}
      <h1 className="text-xl sm:text-2xl font-bold text-white truncate">{title}</h1>
    </div>

    <div className="flex items-center gap-2.5 shrink-0">
      <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/15 border border-amber-400/30 text-amber-300 text-xs sm:text-sm font-semibold">
        <Sparkles className="w-4 h-4" />
        <span>
          {points} / {maxPoints} pts
        </span>
      </div>
      {badgeText && (
        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-purple-500/20 border border-purple-400/30 text-purple-200 text-xs sm:text-sm font-semibold">
          <Award className="w-4 h-4" />
          <span>{badgeText}</span>
        </div>
      )}
    </div>
  </div>
);

export const TrackLockedView = ({ backTo, title, requiredPoints, currentPoints }) => (
  <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-900 to-violet-950 text-white px-4 pt-24 pb-12">
    <div className="max-w-2xl mx-auto bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-white/15 shadow-2xl">
      <Link
        to={backTo}
        className="inline-flex items-center gap-2 text-sm text-purple-200 hover:text-white mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Curriculum</span>
      </Link>

      <div className="flex items-center gap-4 mb-6">
        <div className="w-12 h-12 rounded-xl bg-amber-500/20 border border-amber-400/30 flex items-center justify-center shrink-0">
          <Lock className="h-6 w-6 text-amber-400" />
        </div>
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold">{title}</h1>
          <p className="text-sm text-purple-200">Challenge Locked</p>
        </div>
      </div>

      <div className="bg-rose-500/15 border border-rose-400/30 p-5 rounded-xl space-y-1.5">
        <p className="text-lg font-semibold text-white">
          You need {requiredPoints} points in this track to unlock this game.
        </p>
        <p className="text-sm text-purple-200">
          Current track points: <strong className="text-white">{currentPoints}</strong> (
          {Math.max(0, requiredPoints - currentPoints)} more needed)
        </p>
      </div>
    </div>
  </div>
);

export const TrackWinCard = ({
  title,
  summary,
  points,
  maxPoints = 100,
  awardedNow,
  takeaways = [],
  onReplay,
  nextPath,
  nextLabel,
  backTo,
  onNavigate,
}) => (
  <div className="bg-white/10 backdrop-blur-md border border-emerald-400/30 rounded-2xl p-6 sm:p-8 text-center max-w-2xl mx-auto shadow-2xl space-y-6">
    <div className="w-16 h-16 mx-auto rounded-2xl bg-amber-500/20 border border-amber-400/30 flex items-center justify-center">
      <Trophy className="w-9 h-9 text-amber-400" />
    </div>

    <div>
      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-xs font-semibold mb-3">
        <CheckCircle2 className="w-3.5 h-3.5" />
        <span>{awardedNow ? "+10 track points earned!" : "Completed (points already earned)"}</span>
      </div>
      <h2 className="text-3xl font-bold text-white">{title}</h2>
      <p className="text-purple-200 mt-2">{summary}</p>
      <p className="text-sm font-semibold text-emerald-300 mt-2">
        Track Score: {points} / {maxPoints} pts
      </p>
    </div>

    {takeaways.length > 0 && (
      <div className="bg-black/25 border border-white/10 rounded-xl p-5 text-left space-y-2">
        <p className="text-xs font-semibold uppercase tracking-wider text-purple-300">
          Key Takeaways
        </p>
        <ul className="space-y-1.5 text-sm text-purple-100">
          {takeaways.map((item, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    )}

    <div className="flex flex-wrap justify-center gap-3">
      <button
        type="button"
        onClick={onReplay}
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 font-semibold text-sm transition-colors"
      >
        <RotateCcw className="w-4 h-4" />
        <span>Play Again</span>
      </button>

      <button
        type="button"
        onClick={() => onNavigate(nextPath || backTo)}
        className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500 font-semibold text-sm shadow-lg transition-all"
      >
        <span>{nextPath ? nextLabel || "Next Challenge" : "Back to Curriculum"}</span>
        <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  </div>
);
