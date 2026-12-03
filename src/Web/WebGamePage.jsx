import React from "react";
import { useParams } from "react-router-dom";
import TrackGameRunner from "../components/TrackGameRunner";
import { WEB_GAMES } from "./webCurriculum";

const WebGamePage = () => {
  const { gameSlug } = useParams();
  return (
    <TrackGameRunner
      trackKey="web"
      backTo="/web"
      gamesList={WEB_GAMES}
      gameSlug={gameSlug}
    />
  );
};

export default WebGamePage;
