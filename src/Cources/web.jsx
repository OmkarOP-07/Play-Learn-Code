"use client";

import React from "react";
import CourseTrackHub from "../components/CourseTrackHub";
import { WEB_CHAPTERS } from "../Web/webCurriculum";

const WebLearning = () => (
  <CourseTrackHub
    trackKey="web"
    badgeLabel="Web Development & Web Design Track"
    heading="Master Web Dev & Design by Playing"
    subtitle="Practice semantic HTML, interactive CSS Box Model, Flexbox, CSS Grid, UI accessibility, responsive breakpoints, and JavaScript DOM/Async games."
    sidebarTitle="Web Dev & Design"
    chapters={WEB_CHAPTERS}
    maxPoints={100}
  />
);

export default WebLearning;
