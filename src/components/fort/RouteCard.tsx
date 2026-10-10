import React from 'react';
import { Link } from 'react-router-dom';
import { Route as RouteType } from '../../types';
import { DifficultyBadge } from '../common/DifficultyBadge';
import { Navigation, Clock, Mountain, MapPin } from 'lucide-react';

interface RouteCardProps {
  route: RouteType;
  isSelected?: boolean;
  onSelect?: () => void;
  showStartButton?: boolean;
}

export const RouteCard: React.FC<RouteCardProps> = ({
  route,
  isSelected = false,
  onSelect,
  showStartButton = true
}) => {
  return (
    <div
      onClick={onSelect}
      className={`glass-panel rounded-3xl p-5 transition-all duration-300 border ${
        isSelected
          ? 'border-amber-600 bg-stone-900/90 shadow-xl shadow-amber-950/20'
          : 'border-stone-800 hover:border-stone-700 bg-stone-900/40'
      } ${onSelect ? 'cursor-pointer' : ''}`}
    >
      <div className="flex items-start justify-between gap-4 mb-3">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <DifficultyBadge difficulty={route.difficulty} size="sm" />
            {route.isMainRoute && (
              <span className="text-[10px] uppercase tracking-wider font-extrabold px-2 py-0.5 rounded-full bg-amber-600/15 text-amber-400 border border-amber-600/30">
                Primary Trail
              </span>
            )}
          </div>
          <h4 className="text-lg font-bold text-stone-100 font-display">{route.name}</h4>
        </div>
      </div>

      <p className="text-xs text-stone-400 leading-relaxed mb-4">{route.description}</p>

      {/* Metrics Row */}
      <div className="grid grid-cols-3 gap-2.5 p-3 rounded-2xl bg-stone-950/60 border border-stone-800/80 mb-4 text-center">
        <div>
          <span className="text-[10px] text-stone-500 uppercase font-semibold">Distance</span>
          <p className="text-sm font-black text-stone-200">{route.distanceKm} km</p>
        </div>
        <div>
          <div className="flex items-center justify-center gap-0.5 text-stone-500 text-[10px] uppercase font-semibold">
            <Mountain className="w-3 h-3 text-amber-500" />
            <span>Gain</span>
          </div>
          <p className="text-sm font-black text-stone-200">+{route.elevationGainM} m</p>
        </div>
        <div>
          <div className="flex items-center justify-center gap-0.5 text-stone-500 text-[10px] uppercase font-semibold">
            <Clock className="w-3 h-3 text-amber-500" />
            <span>Duration</span>
          </div>
          <p className="text-sm font-black text-stone-200">{route.durationHours}</p>
        </div>
      </div>

      {/* Waypoints progression mini strip */}
      <div className="flex items-center gap-2 text-xs text-stone-400 mb-4 overflow-x-auto no-scrollbar py-1">
        <MapPin className="w-3.5 h-3.5 text-amber-500 shrink-0" />
        <span className="font-semibold text-stone-300 truncate">{route.startPoint}</span>
        <span className="text-stone-600">→</span>
        <span className="font-semibold text-stone-300 truncate">{route.summitPoint}</span>
      </div>

      {showStartButton && (
        <Link
          to={`/trek/start?fortId=${route.fortId}&routeId=${route.id}`}
          className="w-full py-2.5 px-4 rounded-xl bg-amber-600 hover:bg-amber-500 text-stone-950 font-extrabold text-xs flex items-center justify-center gap-2 transition-all shadow-md shadow-amber-950/30"
        >
          <Navigation className="w-3.5 h-3.5 fill-current" />
          <span>Start This Route</span>
        </Link>
      )}
    </div>
  );
};
