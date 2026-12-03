import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTrackProgress } from "../context/TrackProgressContext";
import BlockBuilderGame from "./games/BlockBuilderGame";
import BugHunterGame from "./games/BugHunterGame";
import CodeTerminalGame from "./games/CodeTerminalGame";
import ConceptSorterGame from "./games/ConceptSorterGame";
import WebDesignStudioGame from "./games/WebDesignStudioGame";
import { TrackGameHeader, TrackLockedView, TrackWinCard } from "./games/TrackGameHeader";

const GAME_COMPONENTS = {
  blocks: BlockBuilderGame,
  terminal: CodeTerminalGame,
  design: WebDesignStudioGame,
  bughunt: BugHunterGame,
  sorter: ConceptSorterGame,
};

/**
 * Shared game page shell for Python and Web tracks:
 * enforces unlock checks, awards track points once per game, and renders the win card.
 */
const TrackGameRunner = ({ trackKey, backTo, gamesList, gameSlug }) => {
  const navigate = useNavigate();
  const { getTrackStats, isTrackGameUnlocked, completeTrackGame } = useTrackProgress();
  const { points } = getTrackStats(trackKey);

  const gameIndex = gamesList.findIndex((g) => g.slug === gameSlug);
  const game = gamesList[gameIndex] || gamesList[0];
  const nextGame = gameIndex >= 0 && gameIndex < gamesList.length - 1 ? gamesList[gameIndex + 1] : null;

  const [completed, setCompleted] = useState(false);
  const [awardedNow, setAwardedNow] = useState(false);
  const [runKey, setRunKey] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
    setCompleted(false);
    setAwardedNow(false);
  }, [gameSlug]);

  if (!game) return null;

  const unlocked = isTrackGameUnlocked(trackKey, game.requiredPoints);
  if (!unlocked) {
    return (
      <TrackLockedView
        backTo={backTo}
        title={game.title}
        requiredPoints={game.requiredPoints}
        currentPoints={points}
      />
    );
  }

  const handleComplete = () => {
    const res = completeTrackGame(trackKey, game.id, game.reward || 10, 100);
    setAwardedNow(Boolean(res.awarded));
    setCompleted(true);
  };

  const handleReplay = () => {
    setCompleted(false);
    setRunKey((k) => k + 1);
  };

  const GameComponent = GAME_COMPONENTS[game.type] || CodeTerminalGame;
  const IconComp = game.icon;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-900 to-violet-950 text-white pt-20 pb-12 px-4">
      <div className="max-w-5xl mx-auto">
        <TrackGameHeader
          backTo={backTo}
          title={game.title}
          points={points}
          maxPoints={100}
          badgeText={game.mission}
          icon={IconComp ? <IconComp className="w-6 h-6 text-purple-300" /> : null}
        />

        {completed ? (
          <TrackWinCard
            title={`${game.title} Complete!`}
            summary={game.winSummary || game.description}
            points={points}
            maxPoints={100}
            awardedNow={awardedNow}
            takeaways={game.takeaways}
            onReplay={handleReplay}
            nextPath={nextGame?.path}
            nextLabel={nextGame ? `Next: ${nextGame.title}` : undefined}
            backTo={backTo}
            onNavigate={(path) => navigate(path)}
          />
        ) : (
          <GameComponent key={`${game.id}-${runKey}`} game={game} onComplete={handleComplete} />
        )}
      </div>
    </div>
  );
};

export default TrackGameRunner;
