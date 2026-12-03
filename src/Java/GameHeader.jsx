import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Award, Lock, Sparkles } from "lucide-react";

/**
 * Consistent locked-challenge screen with navbar offset and back link to /Java.
 */
export const LockedChallengeView = ({ title, requiredPoints, currentPoints, tip }) => (
  <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-900 to-violet-950 text-white px-4 pt-24 pb-12">
    <div className="max-w-2xl mx-auto bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-white/15 shadow-2xl">
      <Link
        to="/Java"
        className="inline-flex items-center gap-2 text-sm text-purple-200 hover:text-white mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Java Track</span>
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

      <div className="bg-rose-500/15 border border-rose-400/30 p-5 rounded-xl mb-5 space-y-1.5">
        <p className="text-lg font-semibold text-white">
          You need {requiredPoints} points to unlock this challenge.
        </p>
        <p className="text-sm text-purple-200">
          Current points: <strong className="text-white">{currentPoints} / 170</strong>{" "}
          ({Math.max(0, requiredPoints - currentPoints)} more needed)
        </p>
      </div>

      {tip && (
        <div className="bg-white/5 border border-white/10 p-4 rounded-xl text-sm text-purple-200">
          {tip}
        </div>
      )}
    </div>
  </div>
);

/**
 * Consistent top header bar for Java interactive games.
 */
export const GameTopBar = ({ title, points, badgeText, icon }) => (
  <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
    <div className="flex items-center gap-3 min-w-0">
      <Link
        to="/Java"
        className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white transition-colors shrink-0"
        title="Back to Java Track"
      >
        <ArrowLeft className="w-4 h-4" />
      </Link>
      {icon && <span className="shrink-0">{icon}</span>}
      <h1 className="text-xl sm:text-2xl font-bold text-white truncate">{title}</h1>
    </div>

    <div className="flex items-center gap-2.5 shrink-0">
      <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/15 border border-amber-400/30 text-amber-300 text-xs sm:text-sm font-semibold">
        <Sparkles className="w-4 h-4" />
        <span>{points} pts</span>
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
