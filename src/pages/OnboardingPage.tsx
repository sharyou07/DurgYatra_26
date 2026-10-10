import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCommunity } from '../context/CommunityContext';
import { mockCommunityStates } from '../data';
import { CommunityState } from '../types';
import { Users, CheckCircle2, ArrowRight, Sparkles, MapPin } from 'lucide-react';

export const OnboardingPage: React.FC = () => {
  const { selectedState, setSelectedState } = useCommunity();
  const [currentChoice, setCurrentChoice] = useState<CommunityState>(selectedState || mockCommunityStates[0]);
  const navigate = useNavigate();

  const handleJoin = () => {
    setSelectedState(currentChoice);
    navigate('/home');
  };

  return (
    <div className="min-h-screen bg-[#0a0c10] text-stone-100 flex flex-col justify-between p-4 sm:p-8 selection:bg-amber-600 selection:text-stone-950">
      <div className="max-w-5xl mx-auto w-full py-8 text-center">
        {/* Header */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-600/15 border border-amber-600/30 text-amber-400 text-xs font-bold font-display mb-4">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Regional Chapter Network</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-black text-stone-100 font-display tracking-tight mb-3">
          Choose your trekking community
        </h1>
        <p className="text-sm sm:text-base text-stone-300 max-w-xl mx-auto mb-10 leading-relaxed">
          Connect with verified local trail guides, share real-time weather & hazard alerts, and organize weekend carpools with fellow fort enthusiasts.
        </p>

        {/* State Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 text-left mb-10">
          {mockCommunityStates.map((state) => {
            const isSelected = currentChoice.id === state.id;

            return (
              <div
                key={state.id}
                onClick={() => setCurrentChoice(state)}
                className={`relative rounded-3xl overflow-hidden glass-panel border transition-all duration-300 cursor-pointer group ${
                  isSelected
                    ? 'border-amber-500 ring-2 ring-amber-500/30 bg-[#141824] shadow-2xl shadow-amber-950/40 scale-[1.02]'
                    : 'border-stone-800 hover:border-stone-700 bg-[#121620]/70 opacity-85 hover:opacity-100'
                }`}
              >
                {/* State Cover Image */}
                <div className="relative h-36 w-full overflow-hidden">
                  <img
                    src={state.coverImage}
                    alt={state.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/40 to-transparent" />

                  {/* Active Selected Checkmark */}
                  {isSelected && (
                    <div className="absolute top-3 right-3 p-1 rounded-full bg-amber-500 text-stone-950 shadow-lg">
                      <CheckCircle2 className="w-5 h-5 fill-current" />
                    </div>
                  )}

                  {/* State Tag Pill */}
                  <div className="absolute bottom-3 left-3 flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-amber-500 text-stone-950 font-black text-xs font-display">
                      {state.tag}
                    </span>
                    <span className="text-xs text-amber-300 font-semibold flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-amber-400" />
                      {state.region}
                    </span>
                  </div>
                </div>

                {/* State Content */}
                <div className="p-5">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <h3 className="text-xl font-bold text-stone-100 font-display">{state.name}</h3>
                    <div className="flex items-center gap-1 text-xs text-stone-400 font-semibold">
                      <Users className="w-3.5 h-3.5 text-amber-400" />
                      <span>{state.membersCount.toLocaleString()}</span>
                    </div>
                  </div>

                  <p className="text-xs text-stone-400 line-clamp-2 leading-relaxed mb-4">
                    {state.description}
                  </p>

                  {/* Featured Forts list */}
                  <div className="border-t border-stone-800 pt-3">
                    <span className="text-[10px] font-bold uppercase text-stone-500 block mb-1.5 font-display">
                      Popular Forts:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {state.featuredForts.map((fort, i) => (
                        <span
                          key={i}
                          className="text-[11px] px-2 py-0.5 rounded-lg bg-stone-950 border border-stone-800 text-stone-300 font-medium"
                        >
                          {fort}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Join Community CTA button */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={handleJoin}
            className="w-full sm:w-auto px-10 py-4 rounded-2xl bg-amber-600 hover:bg-amber-500 text-stone-950 font-black text-base shadow-xl shadow-amber-950/40 transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Enter {currentChoice.name} Chapter</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};
