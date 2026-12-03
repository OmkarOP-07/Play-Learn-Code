import React, { createContext, useContext, useState, useEffect, useRef } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import {
  MAX_JAVA_POINTS,
  arrayToMap,
  getUserStorageKey,
  mapToArray,
  resolveGameId,
} from "./pointsHelpers";

const API_URL = import.meta.env.VITE_API_URL || "https://play-learn-code-backend.onrender.com/api";

const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
});

const JavaPointsContext = createContext();

const JAVA_CHAPTERS = {
  beginner: {
    title: "Beginner (Introduction to Coding)",
    subtopics: ["printing-output", "basic-syntax"],
    nextChapter: "variables",
  },
  variables: {
    title: "Variables & Data Types",
    subtopics: ["variables", "data-types", "type-casting"],
    nextChapter: "conditionals",
  },
  conditionals: {
    title: "Conditional Statements",
    subtopics: ["if-else", "switch"],
    nextChapter: "loops",
  },
  loops: {
    title: "Loops & Iteration",
    subtopics: ["for-loop", "while-loop"],
    nextChapter: "exceptions",
  },
  exceptions: {
    title: "Exception Handling",
    subtopics: ["exception"],
    nextChapter: "arrays",
  },
  arrays: {
    title: "Arrays & Lists",
    subtopics: ["array"],
    nextChapter: "oops",
  },
  oops: {
    title: "Object-Oriented Programming (OOP)",
    subtopics: ["ClassesAndObjects", "inheritance", "encapsulation", "constructors"],
    nextChapter: "collections",
  },
  collections: {
    title: "Collections",
    subtopics: ["ArrayGame", "HashMapGame"],
    nextChapter: null,
  },
};

const buildEmptyProgress = () => {
  const initialProgress = {};
  Object.values(JAVA_CHAPTERS).forEach((chapter) => {
    chapter.subtopics.forEach((subtopic) => {
      initialProgress[subtopic] = false;
    });
  });
  return initialProgress;
};

const readStoredJson = (key, fallback) => {
  if (!key) return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

export const JavaPointsProvider = ({ children }) => {
  const { currentUser, updateUserProgress } = useAuth();
  const userKey = getUserStorageKey(currentUser);
  const userId = currentUser?._id || null;
  const isFirebaseOnly = Boolean(currentUser?.isFirebaseOnly);

  const [points, setPoints] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [javaGameProgress, setJavaGameProgress] = useState(buildEmptyProgress);
  const [awardedGames, setAwardedGames] = useState({});

  const pointsRef = useRef(0);
  const awardedGamesRef = useRef({});
  const progressRef = useRef(buildEmptyProgress());

  const persistLocal = (key, nextPoints, nextProgress, nextAwarded) => {
    if (!key) return;
    try {
      localStorage.setItem(`javaPoints_${key}`, String(nextPoints));
      localStorage.setItem(`javaProgress_${key}`, JSON.stringify(nextProgress));
      localStorage.setItem(`javaAwarded_${key}`, JSON.stringify(nextAwarded));
      localStorage.setItem("javaGameProgress", JSON.stringify(nextProgress));
    } catch {
      // Ignore storage quota errors
    }
  };

  // Hydrate points & completed games on login or page refresh, then sync with backend
  useEffect(() => {
    if (!userKey) {
      const empty = buildEmptyProgress();
      pointsRef.current = 0;
      awardedGamesRef.current = {};
      progressRef.current = empty;
      setPoints(0);
      setAwardedGames({});
      setJavaGameProgress(empty);
      return;
    }

    let cancelled = false;

    const storedPointsRaw = localStorage.getItem(`javaPoints_${userKey}`);
    const storedPoints = storedPointsRaw !== null ? Number(storedPointsRaw) : NaN;
    const initialPoints = Number.isFinite(storedPoints)
      ? Math.max(storedPoints, currentUser?.points || 0)
      : currentUser?.points || 0;

    const storedProgress = readStoredJson(`javaProgress_${userKey}`, {});
    const storedAwarded = readStoredJson(`javaAwarded_${userKey}`, {});
    const userCompletedMap = arrayToMap(currentUser?.completedGames);

    const mergedAwarded = { ...userCompletedMap, ...storedAwarded };
    const mergedProgress = { ...buildEmptyProgress(), ...storedProgress, ...mergedAwarded };

    pointsRef.current = Math.min(MAX_JAVA_POINTS, initialPoints);
    awardedGamesRef.current = mergedAwarded;
    progressRef.current = mergedProgress;
    setPoints(pointsRef.current);
    setAwardedGames(mergedAwarded);
    setJavaGameProgress(mergedProgress);

    const fetchLatestFromServer = async () => {
      if (!userId || isFirebaseOnly) return;

      setIsLoading(true);
      try {
        const token = localStorage.getItem("token");
        if (token) {
          api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
        }

        let serverUser = null;
        try {
          const res = await api.get(`/user/${userId}`);
          serverUser = res.data;
        } catch (err) {
          if (token && err?.response?.status === 404) {
            const profileRes = await api.get(`/auth/profile`);
            serverUser = profileRes.data;
          } else {
            throw err;
          }
        }

        if (cancelled || !serverUser) return;

        const serverPoints = typeof serverUser.points === "number" ? serverUser.points : 0;
        const serverCompletedMap = arrayToMap(serverUser.completedGames);

        // Keep highest verified progress if local updates haven't been synced yet
        const finalPoints = Math.min(MAX_JAVA_POINTS, Math.max(serverPoints, pointsRef.current));
        const finalAwarded = { ...serverCompletedMap, ...awardedGamesRef.current };
        const finalProgress = { ...progressRef.current, ...finalAwarded };

        pointsRef.current = finalPoints;
        awardedGamesRef.current = finalAwarded;
        progressRef.current = finalProgress;

        setPoints(finalPoints);
        setAwardedGames(finalAwarded);
        setJavaGameProgress(finalProgress);
        persistLocal(userKey, finalPoints, finalProgress, finalAwarded);

        if (updateUserProgress) {
          updateUserProgress({
            points: finalPoints,
            completedGames: mapToArray(finalAwarded),
          });
        }
      } catch (error) {
        console.error("JavaPointsContext - Error syncing points from server:", error);
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    };

    fetchLatestFromServer();
    return () => {
      cancelled = true;
    };
    // Only re-run when the signed-in user identity changes (not when points field updates)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userKey, userId, isFirebaseOnly]);

  const updatePointsInDB = async (newPoints, gameId, completedList) => {
    if (!userId || isFirebaseOnly) return null;

    const token = localStorage.getItem("token");
    if (token) {
      api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    }

    const response = await api.post(`/user/updatePoints`, {
      userId,
      points: newPoints,
      ...(gameId ? { gameId } : {}),
      completedGames: completedList,
    });

    return response.data;
  };

  const addPoints = async (value, explicitGameId) => {
    if (!currentUser) {
      return { awarded: false, reason: "not_logged_in", points: pointsRef.current };
    }

    const amount = Number(value);
    if (!Number.isFinite(amount) || amount <= 0) {
      return { awarded: false, reason: "non_positive", points: pointsRef.current };
    }

    const currentPath = typeof window !== "undefined" ? window.location.pathname : "";
    const gameId = resolveGameId(explicitGameId, currentPath);

    // Enforce once-per-game points rule
    if (gameId && awardedGamesRef.current[gameId]) {
      return { awarded: false, reason: "already_awarded", gameId, points: pointsRef.current };
    }

    const newPoints = Math.min(MAX_JAVA_POINTS, pointsRef.current + amount);
    const nextAwarded = gameId
      ? { ...awardedGamesRef.current, [gameId]: true }
      : awardedGamesRef.current;
    const nextProgress = gameId
      ? { ...progressRef.current, [gameId]: true }
      : progressRef.current;

    pointsRef.current = newPoints;
    awardedGamesRef.current = nextAwarded;
    progressRef.current = nextProgress;

    setPoints(newPoints);
    if (gameId) {
      setAwardedGames(nextAwarded);
      setJavaGameProgress(nextProgress);
    }

    const completedList = mapToArray(nextAwarded);
    persistLocal(userKey, newPoints, nextProgress, nextAwarded);

    if (updateUserProgress) {
      updateUserProgress({
        points: newPoints,
        completedGames: completedList,
      });
    }

    try {
      const serverRes = await updatePointsInDB(newPoints, gameId, completedList);
      if (serverRes && typeof serverRes.points === "number") {
        const reconciledPoints = Math.min(MAX_JAVA_POINTS, serverRes.points);
        const reconciledAwarded = {
          ...nextAwarded,
          ...arrayToMap(serverRes.completedGames),
        };
        const reconciledProgress = { ...nextProgress, ...reconciledAwarded };

        pointsRef.current = reconciledPoints;
        awardedGamesRef.current = reconciledAwarded;
        progressRef.current = reconciledProgress;

        setPoints(reconciledPoints);
        setAwardedGames(reconciledAwarded);
        setJavaGameProgress(reconciledProgress);
        persistLocal(userKey, reconciledPoints, reconciledProgress, reconciledAwarded);

        if (updateUserProgress) {
          updateUserProgress({
            points: reconciledPoints,
            completedGames: mapToArray(reconciledAwarded),
          });
        }
      }
      return { awarded: true, gameId, points: pointsRef.current };
    } catch (error) {
      console.error("JavaPointsContext - Error saving points to DB:", error);
      return { awarded: true, gameId, points: pointsRef.current, synced: false };
    }
  };

  const markGameAsCompleted = (gameId) => {
    const resolved = resolveGameId(gameId, null);
    if (!resolved) return;
    const nextProgress = { ...progressRef.current, [resolved]: true };
    progressRef.current = nextProgress;
    setJavaGameProgress(nextProgress);
    persistLocal(userKey, pointsRef.current, nextProgress, awardedGamesRef.current);
  };

  const hasEarnedGamePoints = (gameId) => {
    const resolved = resolveGameId(
      gameId,
      typeof window !== "undefined" ? window.location.pathname : ""
    );
    return resolved ? Boolean(awardedGames[resolved]) : false;
  };

  const isGameUnlocked = (gameId) => {
    const pointsRequired = {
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

    if (!(gameId in pointsRequired)) {
      return true;
    }

    return points >= pointsRequired[gameId];
  };

  const getGameStatus = (gameId) => {
    const resolved = resolveGameId(gameId, null);
    return {
      isCompleted: javaGameProgress[resolved] === true || awardedGames[resolved] === true,
      isUnlocked: isGameUnlocked(resolved),
    };
  };

  const getChapterProgress = (chapterId) => {
    const chapter = JAVA_CHAPTERS[chapterId];
    if (!chapter) return null;

    const completedSubtopics = chapter.subtopics.filter((subtopic) => javaGameProgress[subtopic]);

    return {
      title: chapter.title,
      totalSubtopics: chapter.subtopics.length,
      completedSubtopics: completedSubtopics.length,
      isChapterComplete: completedSubtopics.length === chapter.subtopics.length,
      nextChapter: chapter.nextChapter,
    };
  };

  const value = {
    points,
    isLoading,
    addPoints,
    hasEarnedGamePoints,
    javaGameProgress,
    awardedGames,
    markGameAsCompleted,
    isGameUnlocked,
    getGameStatus,
    getChapterProgress,
    JAVA_CHAPTERS,
  };

  return <JavaPointsContext.Provider value={value}>{children}</JavaPointsContext.Provider>;
};

export const useJavaPoints = () => {
  return useContext(JavaPointsContext);
};
