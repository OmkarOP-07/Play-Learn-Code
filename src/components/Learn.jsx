import React from 'react';
import { Link } from 'react-router-dom';
import ProgressBar from './ProgressBar';
import { useTrackProgress } from '../context/TrackProgressContext';

const TRACK_GRADIENTS = {
  python: 'from-emerald-400 to-cyan-400',
  web: 'from-pink-400 to-violet-400',
};

const Learn = () => {
  const { getTrackStats } = useTrackProgress();

  const courses = [
    {
      id: 1,
      title: "Java Programming",
      description: "Master Java programming with interactive challenges",
      image: "https://img.icons8.com/color/96/000000/java-coffee-cup-logo.png",
      path: "/java"
    },
    {
      id: 2,
      trackKey: "python",
      title: "Python Programming",
      description: "Learn Python syntax, functions, OOP, regex, and sorting with interactive games",
      image: "https://img.icons8.com/color/96/000000/python.png",
      path: "/python"
    },
    {
      id: 3,
      trackKey: "web",
      title: "Web Development & Design",
      description: "Master HTML, CSS Box Model, Flexbox, Grid, UI Design, DOM events, and async JS",
      image: "https://img.icons8.com/color/96/000000/web.png",
      path: "/web"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-900 to-violet-950 text-white overflow-hidden relative">
      {/* Animated code particles */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 animate-float-slow">
          <div className="text-3xl font-mono opacity-50">{"<div>"}</div>
        </div>
        <div className="absolute top-1/3 right-1/4 animate-float">
          <div className="text-2xl font-mono opacity-50">{"function() {"}</div>
        </div>
        <div className="absolute bottom-1/4 left-1/3 animate-float-slow">
          <div className="text-xl font-mono opacity-50">{"const code = 'fun';"}</div>
        </div>
        <div className="absolute top-2/3 right-1/3 animate-float">
          <div className="text-2xl font-mono opacity-50">{"}"}</div>
        </div>
        <div className="absolute bottom-1/3 left-1/5 animate-float">
          <div className="text-xl font-mono opacity-50">{"return <Magic />;"}</div>
        </div>
      </div>

      {/* Glowing orb effects */}
      <div className="absolute top-1/4 -right-20 w-96 h-96 bg-purple-500 rounded-full filter blur-3xl opacity-20 animate-pulse-slow"></div>
      <div className="absolute -bottom-32 -left-20 w-96 h-96 bg-indigo-500 rounded-full filter blur-3xl opacity-20 animate-pulse-slow"></div>

      <div className="container mx-auto px-4 pt-24 pb-16 relative z-10">
        <h2 className="text-3xl font-bold mb-8 text-center bg-clip-text text-transparent bg-gradient-to-r from-white to-purple-200">Available Courses</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course) => {
            const trackStats = course.trackKey ? getTrackStats(course.trackKey) : null;
            const trackPct = trackStats ? Math.min(100, Math.round((trackStats.points / 100) * 100)) : 0;
            const completedCount = trackStats ? Object.values(trackStats.completedGames || {}).filter(Boolean).length : 0;

            return (
              <Link
                key={course.id}
                to={course.path}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-8 border border-white/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(59,130,246,0.4)] flex flex-col"
              >
                <div className="flex items-center justify-center mb-6">
                  <img
                    src={course.image}
                    alt={course.title}
                    className="w-20 h-20 object-contain"
                  />
                </div>
                <h3 className="text-2xl font-semibold text-white mb-3">
                  {course.title}
                </h3>
                <p className="text-purple-100 mb-6 flex-1">
                  {course.description}
                </p>
                {course.title === "Java Programming" && <ProgressBar />}
                {trackStats && (
                  <div className="mt-2 pt-3 border-t border-white/10">
                    <div className="flex justify-between text-xs text-purple-200 mb-1.5">
                      <span>{completedCount}/10 games completed</span>
                      <span className="font-semibold text-white">{trackStats.points}/100 pts</span>
                    </div>
                    <div className="w-full h-2.5 bg-white/10 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full bg-gradient-to-r ${TRACK_GRADIENTS[course.trackKey]} transition-all duration-300`}
                        style={{ width: `${trackPct}%` }}
                      />
                    </div>
                  </div>
                )}
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Learn; 