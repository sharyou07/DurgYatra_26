import React from 'react';
import { Waypoint } from '../../types';
import { MapPin, Droplets, Eye, AlertTriangle, Flame, ShieldAlert } from 'lucide-react';

interface RouteTimelineProps {
  waypoints: Waypoint[];
}

export const RouteTimeline: React.FC<RouteTimelineProps> = ({ waypoints }) => {
  const getWaypointIcon = (type: Waypoint['type']) => {
    switch (type) {
      case 'BASE':
        return <MapPin className="w-4 h-4 text-stone-300" />;
      case 'WATERFALL':
        return <Droplets className="w-4 h-4 text-sky-400" />;
      case 'VIEWPOINT':
        return <Eye className="w-4 h-4 text-amber-400" />;
      case 'WATER_SOURCE':
        return <Droplets className="w-4 h-4 text-sky-400" />;
      case 'DANGER_ZONE':
        return <AlertTriangle className="w-4 h-4 text-rose-400" />;
      case 'SUMMIT':
        return <Flame className="w-4 h-4 text-amber-400 fill-amber-400" />;
      default:
        return <MapPin className="w-4 h-4 text-stone-400" />;
    }
  };

  const sorted = [...waypoints].sort((a, b) => a.order - b.order);

  return (
    <div className="relative pl-6 sm:pl-8 space-y-6 before:absolute before:left-3 sm:before:left-4 before:top-3 before:bottom-3 before:w-0.5 before:bg-gradient-to-b before:from-amber-600 before:via-orange-500 before:to-amber-500">
      {sorted.map((wp, index) => {
        const isLast = index === sorted.length - 1;
        const isFirst = index === 0;

        return (
          <div key={wp.id} className="relative group">
            {/* Timeline Node Point */}
            <div
              className={`absolute -left-6 sm:-left-8 top-1.5 w-6 h-6 rounded-full flex items-center justify-center ring-4 ring-stone-950 shadow-md ${
                isFirst
                  ? 'bg-amber-600 text-white font-bold'
                  : isLast
                  ? 'bg-orange-600 text-white font-bold'
                  : wp.type === 'DANGER_ZONE'
                  ? 'bg-rose-600 text-white'
                  : 'bg-stone-800 text-stone-300 border border-stone-700'
              }`}
            >
              {getWaypointIcon(wp.type)}
            </div>

            {/* Waypoint Card */}
            <div
              className={`glass-panel rounded-xl p-4 transition-all duration-200 border ${
                wp.type === 'DANGER_ZONE'
                  ? 'border-rose-500/30 bg-rose-950/20'
                  : isLast
                  ? 'border-amber-500/30 bg-amber-950/20'
                  : 'border-stone-800 bg-stone-900/80'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-stone-400 font-display">
                    Step {wp.order}
                  </span>
                  <span
                    className={`text-[10px] uppercase font-extrabold px-2 py-0.5 rounded-full ${
                      wp.type === 'DANGER_ZONE'
                        ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                        : wp.type === 'WATER_SOURCE'
                        ? 'bg-sky-500/20 text-sky-300 border border-sky-500/30'
                        : wp.type === 'WATERFALL'
                        ? 'bg-sky-500/20 text-sky-300 border border-sky-500/30'
                        : isLast
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                        : 'bg-amber-500/15 text-amber-400 border border-amber-500/20'
                    }`}
                  >
                    {wp.type}
                  </span>
                </div>

                <span className="text-xs font-black text-stone-300 font-display">
                  {wp.elevationM} m MSL
                </span>
              </div>

              <h5 className="text-base font-bold text-stone-100 font-display">{wp.name}</h5>

              {wp.description && (
                <div className="mt-1.5 flex items-start gap-1.5 text-xs text-stone-400">
                  {wp.type === 'DANGER_ZONE' && (
                    <ShieldAlert className="w-3.5 h-3.5 text-rose-400 shrink-0 mt-0.5" />
                  )}
                  <p>{wp.description}</p>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};
