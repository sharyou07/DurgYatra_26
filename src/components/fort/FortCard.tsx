import React from 'react';
import { Link } from 'react-router-dom';
import { Star, MapPin, ArrowRight, Mountain, Clock, Route as RouteIcon, Navigation } from 'lucide-react';
import { Fort } from '../../types';
import { DifficultyBadge } from '../common/DifficultyBadge';

interface FortCardProps {
  fort: Fort;
  className?: string;
  horizontal?: boolean;
}

export const FortCard: React.FC<FortCardProps> = ({ fort, className = '', horizontal = false }) => {
  if (horizontal) {
    return (
      <div
        className={`glass-panel rounded-3xl overflow-hidden group hover:border-amber-600/50 transition-all duration-300 hover:shadow-xl hover:shadow-amber-950/20 flex flex-col sm:flex-row w-full max-w-xl shrink-0 ${className}`}
      >
        <div className="relative w-full sm:w-48 aspect-video sm:aspect-auto overflow-hidden shrink-0">
          <img
            src={fort.coverImage}
            alt={fort.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-transparent sm:hidden" />
          <div className="absolute top-3 left-3">
            <DifficultyBadge difficulty={fort.difficulty} size="sm" />
          </div>
        </div>

        <div className="p-4 sm:p-5 flex flex-col justify-between flex-1">
          <div>
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-xs text-stone-400">
                <MapPin className="w-3.5 h-3.5 text-amber-500" />
                <span>{fort.district}, {fort.state}</span>
              </div>
              <div className="flex items-center gap-1 text-xs font-bold text-amber-400">
                <Star className="w-3.5 h-3.5 fill-amber-400" />
                <span>{fort.rating}</span>
              </div>
            </div>

            <h3 className="text-lg font-bold text-stone-100 font-display mt-1 group-hover:text-amber-400 transition-colors">
              {fort.name}
            </h3>
            <p className="text-xs text-stone-400 font-medium line-clamp-1">{fort.marathiName}</p>
          </div>

          <div className="grid grid-cols-3 gap-2 py-3 my-2 border-y border-stone-800/80 text-center">
            <div>
              <p className="text-[10px] text-stone-500 uppercase font-semibold">Distance</p>
              <p className="text-xs font-bold text-stone-200">{fort.distanceKm} km</p>
            </div>
            <div>
              <p className="text-[10px] text-stone-500 uppercase font-semibold">Altitude</p>
              <p className="text-xs font-bold text-stone-200">{fort.altitudeM} m</p>
            </div>
            <div>
              <p className="text-[10px] text-stone-500 uppercase font-semibold">Duration</p>
              <p className="text-xs font-bold text-stone-200">{fort.estimatedTime}</p>
            </div>
          </div>

          <div className="flex items-center justify-between gap-2">
            <Link
              to={`/fort/${fort.id}`}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-500 hover:text-amber-400 transition-colors"
            >
              <span>View Fort Dossier</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>

            <Link
              to={`/trek/start?fortId=${fort.id}`}
              className="p-2 rounded-xl bg-amber-600/15 hover:bg-amber-600 text-amber-400 hover:text-stone-950 transition-all"
              title="Start Trek at this Fort"
            >
              <Navigation className="w-4 h-4 fill-current" />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`glass-panel rounded-3xl overflow-hidden group hover:border-amber-600/50 transition-all duration-300 hover:shadow-2xl hover:shadow-amber-950/30 flex flex-col justify-between ${className}`}
    >
      <div>
        {/* Cover Photo */}
        <div className="relative aspect-[16/10] overflow-hidden">
          <img
            src={fort.coverImage}
            alt={fort.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0c0e14]/90 via-[#0c0e14]/20 to-transparent" />

          {/* Difficulty & District Badges */}
          <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
            <DifficultyBadge difficulty={fort.difficulty} />
          </div>

          {/* Rating */}
          <div className="absolute top-3.5 right-3.5 flex items-center gap-1 px-2.5 py-1 rounded-full bg-stone-950/80 backdrop-blur-md border border-stone-800 text-xs font-extrabold text-amber-400 shadow-md">
            <Star className="w-3.5 h-3.5 fill-amber-400" />
            <span>{fort.rating}</span>
            <span className="text-stone-400 font-normal text-[10px]">({fort.reviewCount})</span>
          </div>

          {/* Bottom Title in Image */}
          <div className="absolute bottom-3.5 left-4 right-4">
            <div className="flex items-center gap-1.5 text-xs text-amber-300/90 font-medium mb-0.5">
              <MapPin className="w-3.5 h-3.5 text-amber-500 shrink-0" />
              <span>{fort.district}, {fort.state}</span>
            </div>
            <h3 className="text-xl font-extrabold text-stone-100 font-display tracking-tight group-hover:text-amber-400 transition-colors">
              {fort.name}
            </h3>
            <p className="text-xs text-stone-300/80 font-medium">{fort.marathiName}</p>
          </div>
        </div>

        {/* Trail Highlights & Stats */}
        <div className="p-4 sm:p-5">
          <div className="grid grid-cols-3 gap-2 p-3 rounded-2xl bg-stone-900/80 border border-stone-800/80 text-center mb-4">
            <div>
              <div className="flex items-center justify-center gap-1 text-stone-400 text-[10px] uppercase font-semibold mb-0.5">
                <RouteIcon className="w-3 h-3 text-amber-500" />
                <span>Distance</span>
              </div>
              <p className="text-sm font-black text-stone-100 font-display">{fort.distanceKm} km</p>
            </div>

            <div>
              <div className="flex items-center justify-center gap-1 text-stone-400 text-[10px] uppercase font-semibold mb-0.5">
                <Mountain className="w-3 h-3 text-amber-500" />
                <span>Altitude</span>
              </div>
              <p className="text-sm font-black text-stone-100 font-display">{fort.altitudeM} m</p>
            </div>

            <div>
              <div className="flex items-center justify-center gap-1 text-stone-400 text-[10px] uppercase font-semibold mb-0.5">
                <Clock className="w-3 h-3 text-amber-500" />
                <span>Duration</span>
              </div>
              <p className="text-sm font-black text-stone-100 font-display">{fort.estimatedTime}</p>
            </div>
          </div>

          <p className="text-xs text-stone-400 line-clamp-2 leading-relaxed mb-4">
            {fort.description}
          </p>
        </div>
      </div>

      {/* Action Footer */}
      <div className="px-4 pb-4 sm:px-5 sm:pb-5 pt-0 flex items-center gap-2">
        <Link
          to={`/fort/${fort.id}`}
          className="flex-1 py-2.5 px-4 rounded-xl bg-stone-900 hover:bg-amber-600 text-stone-200 hover:text-stone-950 font-bold text-xs text-center transition-all duration-200 flex items-center justify-center gap-1.5 border border-stone-800 hover:border-amber-500 shadow-md cursor-pointer"
        >
          <span>View Dossier</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>

        <Link
          to={`/trek/start?fortId=${fort.id}`}
          className="p-2.5 rounded-xl bg-amber-600/15 hover:bg-amber-600 border border-amber-600/30 text-amber-400 hover:text-stone-950 transition-all cursor-pointer"
          title="Start Trek"
        >
          <Navigation className="w-4 h-4 fill-current" />
        </Link>
      </div>
    </div>
  );
};
