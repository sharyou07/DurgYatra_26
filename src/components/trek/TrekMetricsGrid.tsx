import React from 'react';
import { TrekStats } from '../../types';
import { Route as RouteIcon, Zap, Mountain, Footprints, Flame, Timer } from 'lucide-react';

interface TrekMetricsGridProps {
  stats: TrekStats;
}

export const TrekMetricsGrid: React.FC<TrekMetricsGridProps> = ({ stats }) => {
  return (
    <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 sm:gap-3">
      {/* Distance */}
      <div className="glass-panel bg-stone-900/90 rounded-xl p-3 text-center border border-stone-800">
        <div className="flex items-center justify-center gap-1 text-[10px] uppercase font-bold text-stone-400 mb-0.5">
          <RouteIcon className="w-3 h-3 text-amber-500" />
          <span>Distance</span>
        </div>
        <p className="text-xl sm:text-2xl font-black text-stone-100 font-display">
          {stats.distanceKm}
          <span className="text-xs font-normal text-stone-400 ml-0.5">km</span>
        </p>
      </div>

      {/* Current Speed */}
      <div className="glass-panel bg-stone-900/90 rounded-xl p-3 text-center border border-stone-800">
        <div className="flex items-center justify-center gap-1 text-[10px] uppercase font-bold text-stone-400 mb-0.5">
          <Zap className="w-3 h-3 text-amber-400" />
          <span>Speed</span>
        </div>
        <p className="text-xl sm:text-2xl font-black text-stone-100 font-display">
          {stats.currentSpeedKmh}
          <span className="text-xs font-normal text-stone-400 ml-0.5">km/h</span>
        </p>
      </div>

      {/* Elevation Gain */}
      <div className="glass-panel bg-stone-900/90 rounded-xl p-3 text-center border border-stone-800">
        <div className="flex items-center justify-center gap-1 text-[10px] uppercase font-bold text-stone-400 mb-0.5">
          <Mountain className="w-3 h-3 text-orange-500" />
          <span>Elevation</span>
        </div>
        <p className="text-xl sm:text-2xl font-black text-stone-100 font-display">
          +{stats.elevationGainM}
          <span className="text-xs font-normal text-stone-400 ml-0.5">m</span>
        </p>
      </div>

      {/* Steps */}
      <div className="glass-panel bg-stone-900/90 rounded-xl p-3 text-center border border-stone-800">
        <div className="flex items-center justify-center gap-1 text-[10px] uppercase font-bold text-stone-400 mb-0.5">
          <Footprints className="w-3 h-3 text-amber-500" />
          <span>Steps</span>
        </div>
        <p className="text-xl sm:text-2xl font-black text-stone-100 font-display">
          {stats.steps.toLocaleString()}
        </p>
      </div>

      {/* Pace */}
      <div className="glass-panel bg-stone-900/90 rounded-xl p-3 text-center border border-stone-800">
        <div className="flex items-center justify-center gap-1 text-[10px] uppercase font-bold text-stone-400 mb-0.5">
          <Timer className="w-3 h-3 text-stone-300" />
          <span>Pace</span>
        </div>
        <p className="text-xl sm:text-2xl font-black text-stone-100 font-display">
          {stats.paceMinKm}
          <span className="text-xs font-normal text-stone-400 ml-0.5">/km</span>
        </p>
      </div>

      {/* Calories */}
      <div className="glass-panel bg-stone-900/90 rounded-xl p-3 text-center border border-stone-800">
        <div className="flex items-center justify-center gap-1 text-[10px] uppercase font-bold text-stone-400 mb-0.5">
          <Flame className="w-3 h-3 text-orange-400" />
          <span>Calories</span>
        </div>
        <p className="text-xl sm:text-2xl font-black text-stone-100 font-display">
          {stats.caloriesBurned}
          <span className="text-xs font-normal text-stone-400 ml-0.5">kcal</span>
        </p>
      </div>
    </div>
  );
};
