import React from "react";
import { useParams } from "react-router-dom";
import TrackGameRunner from "../components/TrackGameRunner";
import { PYTHON_GAMES } from "./pythonCurriculum";

const PythonGamePage = () => {
  const { gameSlug } = useParams();
  return (
    <TrackGameRunner
      trackKey="python"
      backTo="/python"
      gamesList={PYTHON_GAMES}
      gameSlug={gameSlug}
    />
  );
};

export default PythonGamePage;
