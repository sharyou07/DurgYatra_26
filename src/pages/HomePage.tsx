import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Navigation, Compass, Sun, CloudRain, Wind, AlertTriangle, ArrowRight, Flame } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCommunity } from '../context/CommunityContext';
import { usePosts } from '../context/PostContext';
import { fortService } from '../services/fortService';
import { Fort } from '../types';
import { FortCard } from '../components/fort/FortCard';
import { FeedPostCard } from '../components/feed/FeedPostCard';
import { PostSkeleton, FortCardSkeleton } from '../components/common/SkeletonLoader';

export const HomePage: React.FC = () => {
  const { user } = useAuth();
  const { selectedState } = useCommunity();
  const { posts, isLoading: postsLoading } = usePosts();

  const [trendingForts, setTrendingForts] = useState<Fort[]>([]);
  const [fortsLoading, setFortsLoading] = useState(true);

  useEffect(() => {
    fortService.getForts().then((res) => {
      setTrendingForts(res);
      setFortsLoading(false);
    });
  }, []);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div className="space-y-8 text-left">
      {/* Top Greeting & Community Header */}
      <section className="glass-panel rounded-3xl p-6 sm:p-8 bg-[#141722]/95 border border-stone-800 shadow-xl relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-amber-600/15 border border-amber-600/30 text-amber-400 text-xs font-bold uppercase tracking-wider">
                {selectedState.tag} Chapter · {selectedState.name}
              </span>
              <span className="text-xs text-stone-400 font-medium">Station: Pune & Sahyadri Range</span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-black text-stone-100 font-display tracking-tight">
              {getGreeting()}, <span className="text-amber-500">{user.name.split(' ')[0]}</span> 🚩
            </h1>

            <p className="text-xs sm:text-sm text-stone-300 max-w-xl leading-relaxed">
              Trail conditions are dry and optimal across the Pune and Ahmednagar fort corridors. Ready for your summit ascent?
            </p>
          </div>

          {/* Primary Action Buttons */}
          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/trek/start"
              className="px-6 py-3.5 rounded-2xl bg-amber-600 hover:bg-amber-500 text-stone-950 font-black text-sm shadow-xl shadow-amber-950/30 transition-all hover:scale-105 active:scale-95 flex items-center gap-2"
            >
              <Navigation className="w-4 h-4 fill-current" />
              <span>Start GPS Trek</span>
            </Link>

            <Link
              to="/explore"
              className="px-5 py-3.5 rounded-2xl bg-stone-900 hover:bg-stone-800 border border-stone-800 text-stone-200 font-bold text-sm transition-all flex items-center gap-2"
            >
              <Compass className="w-4 h-4 text-amber-500" />
              <span>Explore Forts</span>
            </Link>
          </div>
        </div>

        {/* Real-time Trail Condition & Weather Strip */}
        <div className="mt-6 pt-5 border-t border-stone-800/80 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-stone-950/60 border border-stone-800/80">
            <Sun className="w-4 h-4 text-amber-400 shrink-0" />
            <div>
              <p className="text-[10px] text-stone-500 uppercase font-semibold">Rajgad Balekilla</p>
              <p className="font-bold text-stone-200">22°C · Wind 12 km/h W</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-stone-950/60 border border-stone-800/80">
            <Wind className="w-4 h-4 text-orange-400 shrink-0" />
            <div>
              <p className="text-[10px] text-stone-500 uppercase font-semibold">Konkan Kada Cliff</p>
              <p className="font-bold text-stone-200">19°C · Gusts 28 km/h SW</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-stone-950/60 border border-stone-800/80">
            <CloudRain className="w-4 h-4 text-amber-400 shrink-0" />
            <div>
              <p className="text-[10px] text-stone-500 uppercase font-semibold">Visapur Waterfall Trail</p>
              <p className="font-bold text-stone-200">Dry Ground · Light Mist</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-stone-950/60 border border-amber-600/30 text-amber-300">
            <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0" />
            <div>
              <p className="text-[10px] text-amber-400/80 uppercase font-semibold">Ranger Advisory</p>
              <p className="font-bold text-amber-300 truncate">Torna: Fog post 16:30</p>
            </div>
          </div>
        </div>
      </section>

      {/* TRENDING FORTS SECTION */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Flame className="w-5 h-5 text-amber-500" />
            <h2 className="text-xl sm:text-2xl font-black text-stone-100 font-display">
              Popular Fort Expeditions
            </h2>
          </div>

          <Link
            to="/explore"
            className="text-xs font-bold text-amber-500 hover:text-amber-400 flex items-center gap-1 transition-colors"
          >
            <span>View All Forts ({trendingForts.length})</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {fortsLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            <FortCardSkeleton />
            <FortCardSkeleton />
            <FortCardSkeleton />
          </div>
        ) : (
          <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2 pt-1 -mx-4 px-4 sm:mx-0 sm:px-0">
            {trendingForts.slice(0, 6).map((fort) => (
              <FortCard key={fort.id} fort={fort} horizontal className="min-w-[320px] sm:min-w-[420px]" />
            ))}
          </div>
        )}
      </section>

      {/* COMMUNITY SOCIAL FEED */}
      <section className="space-y-4 pt-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-stone-100 font-display">
              Trekker Field Reports
            </h2>
            <p className="text-xs text-stone-400">Verified summit logs and trail condition updates from the community</p>
          </div>

          <Link
            to="/trek/start"
            className="text-xs font-bold text-amber-500 hover:underline flex items-center gap-1"
          >
            <span>Log Your Trek</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {postsLoading ? (
            <>
              <PostSkeleton />
              <PostSkeleton />
            </>
          ) : (
            posts.map((post) => (
              <FeedPostCard key={post.id} post={post} />
            ))
          )}
        </div>
      </section>
    </div>
  );
};
