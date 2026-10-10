import React from 'react';
import { Link } from 'react-router-dom';
import { CommunityState } from '../../types';
import { Users, Radio, MapPin, ChevronRight } from 'lucide-react';

interface StateCommunityHeaderProps {
  state: CommunityState;
}

export const StateCommunityHeader: React.FC<StateCommunityHeaderProps> = ({ state }) => {
  return (
    <div className="relative rounded-2xl overflow-hidden glass-panel border border-stone-800 bg-stone-900 shadow-lg mb-6">
      {/* Background Cover */}
      <div className="relative h-40 sm:h-52 w-full overflow-hidden">
        <img
          src={state.coverImage}
          alt={state.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/60 to-transparent" />

        {/* Change State Link */}
        <div className="absolute top-4 right-4 z-10">
          <Link
            to="/onboarding"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-stone-950/80 backdrop-blur-md hover:bg-stone-900 border border-stone-700 text-xs font-bold text-stone-200 transition-all cursor-pointer"
          >
            <span>Change State</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Content on Cover */}
        <div className="absolute bottom-4 left-4 sm:left-6 right-4 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2.5 py-0.5 rounded-full bg-amber-500 text-stone-950 font-black text-xs uppercase tracking-wider">
                {state.tag}
              </span>
              <div className="flex items-center gap-1 text-xs font-semibold text-amber-300">
                <MapPin className="w-3.5 h-3.5" />
                <span>{state.region}</span>
              </div>
            </div>

            <h1 className="text-2xl sm:text-3xl font-black text-white font-display">
              {state.name} Trekking Community
            </h1>
          </div>

          {/* Members & Online Count */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-stone-900/90 border border-stone-800 text-xs font-bold text-stone-200">
              <Users className="w-3.5 h-3.5 text-amber-400" />
              <span>{state.membersCount.toLocaleString()} Trekkers</span>
            </div>

            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-950/80 border border-amber-500/40 text-xs font-bold text-amber-300">
              <Radio className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
              <span>{state.onlineCount} Active</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
