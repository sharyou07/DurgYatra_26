import React from 'react';
import { CompletedTrek } from '../../types';
import { Route as RouteIcon, Mountain, Clock, Footprints, ShieldCheck, MapPin } from 'lucide-react';

interface TrekShareCardProps {
  trek: CompletedTrek;
  previewPhoto?: string;
}

export const TrekShareCard: React.FC<TrekShareCardProps> = ({ trek, previewPhoto }) => {
  const formatDuration = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    if (hrs > 0) return `${hrs}h ${mins}m`;
    return `${mins}m`;
  };

  const imageToShow =
    previewPhoto ||
    trek.photos[0] ||
    trek.coverImage ||
    'https://images.unsplash.com/photo-1626014903708-309489569766?w=800&auto=format&fit=crop&q=80';

  return (
    <div className="glass-panel rounded-2xl overflow-hidden border border-amber-500/30 bg-stone-900 shadow-xl">
      {/* Visual Header Image */}
      <div className="relative aspect-[16/9] overflow-hidden">
        <img
          src={imageToShow}
          alt={trek.fortName}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/40 to-transparent" />

        <div className="absolute top-4 left-4 flex items-center gap-1.5 px-3 py-1 rounded-full bg-stone-950/80 backdrop-blur-md border border-amber-500/40 text-xs font-bold text-amber-400">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Verified GPS Expedition</span>
        </div>

        <div className="absolute bottom-4 left-4 right-4">
          <div className="flex items-center gap-1 text-xs text-amber-300 font-semibold mb-0.5">
            <MapPin className="w-3.5 h-3.5 text-amber-400" />
            <span>{trek.district}, Maharashtra</span>
          </div>
          <h3 className="text-2xl font-black text-white font-display tracking-tight">
            {trek.fortName}
          </h3>
          <p className="text-xs text-stone-300 font-medium">{trek.routeName}</p>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="p-5">
        <div className="grid grid-cols-4 gap-2.5 p-4 rounded-xl bg-stone-950 border border-stone-800 text-center mb-4">
          <div>
            <div className="flex items-center justify-center gap-1 text-[10px] uppercase font-bold text-stone-400 mb-0.5">
              <RouteIcon className="w-3 h-3 text-amber-400" />
              <span>Distance</span>
            </div>
            <p className="text-base sm:text-lg font-black text-stone-100 font-display">
              {trek.stats.distanceKm} <span className="text-[10px] font-normal text-stone-400">km</span>
            </p>
          </div>

          <div>
            <div className="flex items-center justify-center gap-1 text-[10px] uppercase font-bold text-stone-400 mb-0.5">
              <Mountain className="w-3 h-3 text-amber-400" />
              <span>Elevation</span>
            </div>
            <p className="text-base sm:text-lg font-black text-stone-100 font-display">
              +{trek.stats.elevationGainM} <span className="text-[10px] font-normal text-stone-400">m</span>
            </p>
          </div>

          <div>
            <div className="flex items-center justify-center gap-1 text-[10px] uppercase font-bold text-stone-400 mb-0.5">
              <Clock className="w-3 h-3 text-amber-400" />
              <span>Duration</span>
            </div>
            <p className="text-base sm:text-lg font-black text-stone-100 font-display">
              {formatDuration(trek.stats.durationSeconds)}
            </p>
          </div>

          <div>
            <div className="flex items-center justify-center gap-1 text-[10px] uppercase font-bold text-stone-400 mb-0.5">
              <Footprints className="w-3 h-3 text-amber-400" />
              <span>Steps</span>
            </div>
            <p className="text-base sm:text-lg font-black text-stone-100 font-display">
              {trek.stats.steps.toLocaleString()}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between text-xs text-stone-400 pt-1">
          <span>Trek Date: {trek.date}</span>
          <span className="text-amber-400 font-bold">DurgYatra Verified Activity</span>
        </div>
      </div>
    </div>
  );
};
