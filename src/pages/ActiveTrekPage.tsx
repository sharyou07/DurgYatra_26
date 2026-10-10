import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTrek } from '../context/TrekContext';
import { fortService } from '../services/fortService';
import { Route } from '../types';
import { ActiveTrekMap } from '../components/trek/ActiveTrekMap';
import { TrekMetricsGrid } from '../components/trek/TrekMetricsGrid';
import { ElevationProfile } from '../components/trek/ElevationProfile';
import {
  Pause,
  Play,
  Flag,
  Radio,
  Timer,
  ChevronUp,
  ChevronDown
} from 'lucide-react';

export const ActiveTrekPage: React.FC = () => {
  const { activeSession, isPaused, pauseTrek, resumeTrek, finishTrek } = useTrek();
  const navigate = useNavigate();

  const [route, setRoute] = useState<Route | null>(null);
  const [showDrawer, setShowDrawer] = useState(true);

  useEffect(() => {
    if (!activeSession) {
      navigate('/trek/start');
      return;
    }
    fortService.getRouteById(activeSession.routeId).then(setRoute);
  }, [activeSession, navigate]);

  if (!activeSession) return null;

  const formatTimer = (totalSeconds: number) => {
    const hrs = Math.floor(totalSeconds / 3600);
    const mins = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs
      .toString()
      .padStart(2, '0')}`;
  };

  const handleFinish = async () => {
    const completed = await finishTrek();
    if (completed) {
      navigate('/trek/share');
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#07090e] flex flex-col select-none overflow-hidden text-stone-100">
      {/* Active Tracking Top Cockpit Bar */}
      <header className="h-16 bg-[#0c0e14]/95 backdrop-blur-xl border-b border-stone-800 px-4 sm:px-6 flex items-center justify-between z-10 shadow-lg">
        <div className="flex items-center gap-3">
          <div className="w-3 h-3 rounded-full bg-amber-500 animate-pulse" />
          <div className="text-left">
            <h2 className="text-sm font-extrabold text-stone-100 font-display truncate">
              {activeSession.fortName}
            </h2>
            <p className="text-[10px] text-amber-400 font-semibold truncate">
              {activeSession.routeName}
            </p>
          </div>
        </div>

        {/* Live Elapsed Stopwatch */}
        <div className="flex items-center gap-2 px-4 py-1.5 rounded-2xl bg-stone-900 border border-stone-800 shadow-inner">
          <Timer className="w-4 h-4 text-amber-500 shrink-0" />
          <span className="font-mono text-base sm:text-lg font-black text-stone-100 tracking-wider">
            {formatTimer(activeSession.stats.durationSeconds)}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {/* Telemetry Lock Indicator */}
          <div className="hidden sm:flex items-center gap-1.5 text-xs text-stone-400 px-3 py-1 rounded-xl bg-stone-900 border border-stone-800">
            <Radio className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
            <span className="font-mono text-[11px] text-stone-300">GPS Telemetry (±2.8m)</span>
          </div>

          <button
            onClick={() => setShowDrawer(!showDrawer)}
            className="p-2 rounded-xl bg-stone-900 border border-stone-800 text-stone-300 hover:text-white cursor-pointer"
            title="Toggle Telemetry Panel"
          >
            {showDrawer ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* Main Full-Screen Map Container */}
      <div className="relative flex-1 w-full h-full">
        <ActiveTrekMap session={activeSession} route={route} />

        {/* Floating Pause/Resume & Finish Buttons */}
        <div className="absolute bottom-6 left-0 right-0 z-[1000] flex items-center justify-center gap-3 px-4">
          {/* Pause / Resume Button */}
          <button
            onClick={isPaused ? resumeTrek : pauseTrek}
            className={`px-6 py-3.5 rounded-2xl font-black text-xs sm:text-sm shadow-2xl flex items-center gap-2 transition-all cursor-pointer ${
              isPaused
                ? 'bg-amber-500 hover:bg-amber-400 text-stone-950 shadow-amber-950/40 ring-4 ring-stone-950'
                : 'bg-stone-800 hover:bg-stone-700 text-stone-100 border border-stone-700 shadow-stone-950/60 ring-4 ring-stone-950'
            }`}
          >
            {isPaused ? <Play className="w-4 h-4 fill-current" /> : <Pause className="w-4 h-4 fill-current" />}
            <span>{isPaused ? 'Resume Telemetry' : 'Pause'}</span>
          </button>

          {/* Finish Trek Button */}
          <button
            onClick={handleFinish}
            className="px-6 py-3.5 rounded-2xl bg-amber-600 hover:bg-amber-500 text-stone-950 font-black text-xs sm:text-sm shadow-2xl shadow-amber-950/50 flex items-center gap-2 ring-4 ring-stone-950 transition-all hover:scale-105 active:scale-95 cursor-pointer"
          >
            <Flag className="w-4 h-4 fill-current" />
            <span>Summit & Log Trek</span>
          </button>
        </div>
      </div>

      {/* Slide-Up Stats Panel */}
      {showDrawer && (
        <div className="bg-[#0c0e14]/95 backdrop-blur-2xl border-t border-stone-800 p-4 sm:p-5 z-20 transition-all max-h-[45vh] overflow-y-auto shadow-2xl">
          <div className="max-w-5xl mx-auto space-y-3">
            {/* Live Metrics Grid */}
            <TrekMetricsGrid stats={activeSession.stats} />

            {/* Elevation Profile snippet */}
            <ElevationProfile
              currentElevation={activeSession.stats.currentAltitudeM}
              maxElevation={route?.waypoints?.find(w => w.type === 'SUMMIT')?.elevationM || 1376}
              baseElevation={route?.waypoints?.find(w => w.type === 'BASE')?.elevationM || 740}
              distanceKm={activeSession.stats.distanceKm}
            />
          </div>
        </div>
      )}
    </div>
  );
};
