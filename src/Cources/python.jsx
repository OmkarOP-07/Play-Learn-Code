"use client";

import React from "react";
import CourseTrackHub from "../components/CourseTrackHub";
import { PYTHON_CHAPTERS } from "../Python/pythonCurriculum";

const PythonLearning = () => (
  <CourseTrackHub
    trackKey="python"
    badgeLabel="Interactive Python Track"
    heading="Master Python by Playing"
    subtitle="Write Pythonic code, build logic blocks, hunt regex bugs, and compete in sorting challenges to earn up to 100 track points."
    sidebarTitle="Python Curriculum"
    chapters={PYTHON_CHAPTERS}
    maxPoints={100}
  />
);

export default PythonLearning;
