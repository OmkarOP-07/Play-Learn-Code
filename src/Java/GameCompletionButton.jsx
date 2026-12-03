import React from "react";
import { useJavaPoints } from "./JavaPointsContext";
import { useNavigate } from "react-router-dom";

const GameCompletionButton = ({ gameId, nextGamePath }) => {
  const { markGameAsCompleted, addPoints } = useJavaPoints();
  const navigate = useNavigate();

  const handleCompletion = async () => {
    await addPoints(10, gameId);
    markGameAsCompleted(gameId);

    if (nextGamePath) {
      navigate(nextGamePath);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCompletion}
      className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white font-bold py-2.5 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
    >
      Complete &amp; Continue →
    </button>
  );
};

export default GameCompletionButton;
