import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { useAuth } from "./AuthContext";

const TrackProgressContext = createContext();

const DEFAULT_TRACK_STATE = {
  points: 0,
  completedGames: {},
};

const getUserKey = (user) => {
  if (!user) return "guest";
  return user._id || user.uid || user.email || "guest";
};

const readTrackState = (track, userKey) => {
  try {
    const raw = localStorage.getItem(`codequest_track_${track}_${userKey}`);
    if (!raw) return DEFAULT_TRACK_STATE;
    const parsed = JSON.parse(raw);
    return {
      points: typeof parsed.points === "number" ? parsed.points : 0,
      completedGames:
        parsed.completedGames && typeof parsed.completedGames === "object"
          ? parsed.completedGames
          : {},
    };
  } catch {
    return DEFAULT_TRACK_STATE;
  }
};

const writeTrackState = (track, userKey, state) => {
  try {
    localStorage.setItem(`codequest_track_${track}_${userKey}`, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
};

export const TrackProgressProvider = ({ children }) => {
  const { currentUser } = useAuth();
  const userKey = getUserKey(currentUser);

  const [tracks, setTracks] = useState(() => ({
    python: readTrackState("python", userKey),
    web: readTrackState("web", userKey),
  }));

  const tracksRef = useRef(tracks);

  useEffect(() => {
    const loaded = {
      python: readTrackState("python", userKey),
      web: readTrackState("web", userKey),
    };
    tracksRef.current = loaded;
    setTracks(loaded);
  }, [userKey]);

  const completeTrackGame = useCallback(
    (track, gameId, rewardPoints = 10, maxPoints = 100) => {
      if (!track || !gameId) return { awarded: false };

      const currentTrack = tracksRef.current[track] || DEFAULT_TRACK_STATE;
      if (currentTrack.completedGames[gameId]) {
        return { awarded: false, reason: "already_completed", points: currentTrack.points };
      }

      const nextPoints = Math.min(maxPoints, currentTrack.points + rewardPoints);
      const nextTrackState = {
        points: nextPoints,
        completedGames: {
          ...currentTrack.completedGames,
          [gameId]: true,
        },
      };

      const nextAll = {
        ...tracksRef.current,
        [track]: nextTrackState,
      };

      tracksRef.current = nextAll;
      setTracks(nextAll);
      writeTrackState(track, userKey, nextTrackState);

      return { awarded: true, points: nextPoints };
    },
    [userKey]
  );

  const getTrackStats = useCallback(
    (track) => tracks[track] || DEFAULT_TRACK_STATE,
    [tracks]
  );

  const isTrackGameUnlocked = useCallback(
    (track, requiredPoints = 0) => {
      const current = tracks[track] || DEFAULT_TRACK_STATE;
      return current.points >= requiredPoints;
    },
    [tracks]
  );

  const isTrackGameCompleted = useCallback(
    (track, gameId) => {
      const current = tracks[track] || DEFAULT_TRACK_STATE;
      return Boolean(current.completedGames[gameId]);
    },
    [tracks]
  );

  return (
    <TrackProgressContext.Provider
      value={{
        tracks,
        completeTrackGame,
        getTrackStats,
        isTrackGameUnlocked,
        isTrackGameCompleted,
      }}
    >
      {children}
    </TrackProgressContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useTrackProgress = () => useContext(TrackProgressContext);
