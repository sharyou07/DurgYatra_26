import React from 'react';
import { Mountain } from 'lucide-react';

interface ElevationProfileProps {
  currentElevation: number;
  maxElevation: number;
  baseElevation: number;
  distanceKm: number;
}

export const ElevationProfile: React.FC<ElevationProfileProps> = ({
  currentElevation,
  maxElevation,
  baseElevation,
  distanceKm
}) => {
  const percentage = Math.min(
    100,
    Math.max(10, ((currentElevation - baseElevation) / (maxElevation - baseElevation || 1)) * 100)
  );

  return (
    <div className="glass-panel bg-stone-950/80 rounded-xl p-4 border border-stone-800">
      <div className="flex items-center justify-between text-xs mb-2">
        <div className="flex items-center gap-1.5 font-bold text-stone-300">
          <Mountain className="w-3.5 h-3.5 text-amber-500" />
          <span>Elevation Profile</span>
        </div>
        <span className="font-mono text-amber-500 font-bold">{currentElevation} m MSL</span>
      </div>

      {/* SVG Gradient Graph */}
      <div className="relative h-16 w-full flex items-end">
        <svg className="w-full h-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 100 40">
          <defs>
            <linearGradient id="elevGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#EA580C" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#EA580C" stopOpacity="0.0" />
            </linearGradient>
          </defs>
          <path
            d="M 0 35 Q 25 30, 45 22 T 80 12 L 100 8 L 100 40 L 0 40 Z"
            fill="url(#elevGrad)"
          />
          <path
            d="M 0 35 Q 25 30, 45 22 T 80 12 L 100 8"
            fill="none"
            stroke="#EA580C"
            strokeWidth="2"
          />
          {/* Current position circle on path */}
          <circle cx={percentage} cy={35 - (percentage / 100) * 27} r="3" fill="#F59E0B" />
        </svg>
      </div>

      <div className="flex justify-between text-[10px] text-stone-400 font-semibold pt-1 border-t border-stone-900">
        <span>Base: {baseElevation}m</span>
        <span>Progress: {distanceKm} km</span>
        <span>Summit: {maxElevation}m</span>
      </div>
    </div>
  );
};
