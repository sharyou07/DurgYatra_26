import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { fortService } from '../services/fortService';
import { userService } from '../services/userService';
import { useDiscoveries } from '../context/DiscoveryContext';
import { Fort, Route, Review } from '../types';
import { Tabs } from '../components/common/Tabs';
import { DifficultyBadge } from '../components/common/DifficultyBadge';
import { RouteCard } from '../components/fort/RouteCard';
import { RouteTimeline } from '../components/fort/RouteTimeline';
import { FortMap } from '../components/fort/FortMap';
import { ReviewCard } from '../components/fort/ReviewCard';
import { DiscoveryCard } from '../components/discovery/DiscoveryCard';
import { EmptyState } from '../components/common/EmptyState';
import {
  Navigation,
  PlusCircle,
  Star,
  MapPin,
  Mountain,
  Route as RouteIcon,
  ShieldAlert,
  Sparkles,
  CheckCircle2,
  Compass,
  Lightbulb
} from 'lucide-react';

export const FortDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { getDiscoveriesForFort } = useDiscoveries();

  const [fort, setFort] = useState<Fort | null>(null);
  const [routes, setRoutes] = useState<Route[]>([]);
  const [selectedRoute, setSelectedRoute] = useState<Route | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [activeTab, setActiveTab] = useState<'routes' | 'overview' | 'reviews' | 'community'>('routes');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    setLoading(true);

    Promise.all([
      fortService.getFortById(id),
      fortService.getRoutesByFortId(id),
      userService.getFortReviews(id)
    ]).then(([f, r, revs]) => {
      setFort(f);
      setRoutes(r);
      if (r.length > 0) setSelectedRoute(r[0]);
      setReviews(revs);
      setLoading(false);
    });
  }, [id]);

  if (loading) {
    return (
      <div className="py-20 text-center text-stone-400">
        <Compass className="w-10 h-10 text-amber-500 animate-spin-slow mx-auto mb-3" />
        <p className="text-sm font-semibold font-display">Loading fort trail intelligence...</p>
      </div>
    );
  }

  if (!fort) {
    return (
      <EmptyState
        title="Fort Not Found"
        description="The fort you requested could not be located in our registry."
        actionText="Back to Explore"
        onAction={() => window.history.back()}
      />
    );
  }

  const fortDiscoveries = getDiscoveriesForFort(fort.id);

  const tabs = [
    { id: 'routes', label: 'Trek Routes', count: routes.length, icon: <RouteIcon className="w-4 h-4" /> },
    { id: 'overview', label: 'History & Overview', icon: <Mountain className="w-4 h-4" /> },
    { id: 'reviews', label: 'Reviews & Conditions', count: reviews.length, icon: <Star className="w-4 h-4" /> },
    { id: 'community', label: 'Community Discoveries', count: fortDiscoveries.length, icon: <Sparkles className="w-4 h-4" /> }
  ];

  return (
    <div className="space-y-8 text-left">
      {/* HERO SECTION */}
      <section className="relative rounded-3xl overflow-hidden glass-panel border border-stone-800 bg-[#121620] shadow-2xl">
        <div className="relative h-72 sm:h-96 w-full overflow-hidden">
          <img
            src={fort.coverImage}
            alt={fort.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/60 to-transparent" />

          {/* District & Difficulty on Top */}
          <div className="absolute top-4 left-4 sm:top-6 sm:left-6 flex flex-wrap items-center gap-2">
            <DifficultyBadge difficulty={fort.difficulty} size="lg" />
            <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-stone-950/80 backdrop-blur-md border border-stone-800 text-xs font-bold text-stone-200">
              <MapPin className="w-3.5 h-3.5 text-amber-500" />
              <span>{fort.district}, {fort.state}</span>
            </div>
          </div>

          {/* Rating */}
          <div className="absolute top-4 right-4 sm:top-6 sm:right-6 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-stone-950/80 backdrop-blur-md border border-stone-800 text-xs font-extrabold text-amber-400 shadow-lg">
            <Star className="w-4 h-4 fill-amber-400" />
            <span>{fort.rating}</span>
            <span className="text-stone-400 font-normal">({fort.reviewCount} reviews)</span>
          </div>

          {/* Bottom Title & CTAs */}
          <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 right-4 sm:right-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-xs text-amber-400 font-bold mb-1 font-display">{fort.marathiName}</p>
              <h1 className="text-3xl sm:text-5xl font-black text-stone-100 font-display tracking-tight">
                {fort.name}
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <Link
                to={`/trek/start?fortId=${fort.id}${selectedRoute ? `&routeId=${selectedRoute.id}` : ''}`}
                className="px-6 py-3 rounded-2xl bg-amber-600 hover:bg-amber-500 text-stone-950 font-black text-sm shadow-xl shadow-amber-950/40 transition-all hover:scale-105 active:scale-95 flex items-center gap-2 cursor-pointer"
              >
                <Navigation className="w-4 h-4 fill-current" />
                <span>Start Navigation</span>
              </Link>

              <Link
                to={`/fort/${fort.id}/suggest`}
                className="px-5 py-3 rounded-2xl bg-stone-900/90 hover:bg-stone-800 border border-stone-700 text-stone-200 font-bold text-sm transition-all flex items-center gap-2 cursor-pointer"
              >
                <PlusCircle className="w-4 h-4 text-amber-500" />
                <span>Suggest a Discovery</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Key Metrics Quick Ribbon */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 sm:p-5 bg-stone-950/80 border-t border-stone-800/80 text-center">
          <div>
            <span className="text-[10px] uppercase font-bold text-stone-500">Summit Altitude</span>
            <p className="text-lg font-black text-stone-100 font-display">{fort.altitudeM} m MSL</p>
          </div>
          <div>
            <span className="text-[10px] uppercase font-bold text-stone-500">Base Village Access</span>
            <p className="text-sm font-bold text-stone-100 font-display truncate" title={fort.baseVillage}>{fort.baseVillage.split('(')[0]}</p>
          </div>
          <div>
            <span className="text-[10px] uppercase font-bold text-stone-500">Recommended Season</span>
            <p className="text-sm font-bold text-stone-100 font-display truncate" title={fort.bestSeason}>{fort.bestSeason.split('(')[0]}</p>
          </div>
          <div>
            <span className="text-[10px] uppercase font-bold text-stone-500">Trail Duration</span>
            <p className="text-lg font-black text-stone-100 font-display">{fort.estimatedTime}</p>
          </div>
        </div>
      </section>

      {/* TABS NAVIGATION */}
      <Tabs
        tabs={tabs}
        activeTab={activeTab}
        onChange={(tabId) => setActiveTab(tabId as any)}
        fullWidth
      />

      {/* TAB 1: ROUTES */}
      {activeTab === 'routes' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left: Interactive Map */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-stone-100 font-display">
                  Interactive Route Map & Checkpoints
                </h3>
                {selectedRoute && (
                  <span className="text-xs text-amber-400 font-bold">
                    Active: {selectedRoute.name}
                  </span>
                )}
              </div>

              <FortMap
                fort={fort}
                activeRoute={selectedRoute || undefined}
                discoveries={fortDiscoveries}
                height="450px"
              />

              {/* Waypoints progression timeline */}
              {selectedRoute && (
                <div className="glass-panel rounded-3xl p-5 border border-stone-800 bg-[#121620]/60">
                  <h4 className="text-sm font-bold text-stone-200 uppercase tracking-wider mb-4 font-display">
                    Route Progression & Key Waypoints
                  </h4>
                  <RouteTimeline waypoints={selectedRoute.waypoints} />
                </div>
              )}
            </div>

            {/* Right: Available Routes List */}
            <div className="lg:col-span-5 space-y-4">
              <h3 className="text-lg font-bold text-stone-100 font-display">
                Available Trails ({routes.length})
              </h3>

              <div className="space-y-4">
                {routes.map((route) => (
                  <RouteCard
                    key={route.id}
                    route={route}
                    isSelected={selectedRoute?.id === route.id}
                    onSelect={() => setSelectedRoute(route)}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: OVERVIEW */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 space-y-6">
            {/* History Section */}
            <div className="glass-panel rounded-3xl p-6 border border-stone-800 bg-[#121620]/60 space-y-3">
              <div className="flex items-center gap-2 text-amber-500">
                <Mountain className="w-5 h-5" />
                <h3 className="text-lg font-bold text-stone-100 font-display">
                  Historical Heritage & Maratha Swarajya
                </h3>
              </div>
              <p className="text-sm text-stone-300 leading-relaxed">{fort.history}</p>
            </div>

            {/* Description */}
            <div className="glass-panel rounded-3xl p-6 border border-stone-800 bg-[#121620]/60 space-y-3">
              <h3 className="text-lg font-bold text-stone-100 font-display">Trail Description</h3>
              <p className="text-sm text-stone-300 leading-relaxed">{fort.description}</p>
            </div>

            {/* Popular Landmarks */}
            <div className="glass-panel rounded-3xl p-6 border border-stone-800 bg-[#121620]/60 space-y-3">
              <h3 className="text-lg font-bold text-stone-100 font-display">Key Highlights</h3>
              <div className="flex flex-wrap gap-2">
                {fort.popularFeatures.map((feat, i) => (
                  <span
                    key={i}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-stone-950 border border-stone-800 text-xs font-bold text-stone-200"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" />
                    <span>{feat}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Sidebar: Tips & Safety */}
          <div className="lg:col-span-4 space-y-6">
            {/* Trek Tips */}
            <div className="glass-panel rounded-3xl p-5 border border-stone-800 bg-[#121620]/60 space-y-3">
              <div className="flex items-center gap-2 text-amber-400">
                <Lightbulb className="w-4 h-4" />
                <h4 className="text-sm font-bold text-stone-100 font-display">Trekker Tips</h4>
              </div>
              <ul className="space-y-2 text-xs text-stone-300">
                {fort.tips.map((tip, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-amber-500 font-bold">•</span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Safety Alerts */}
            <div className="glass-panel rounded-3xl p-5 border border-rose-600/30 bg-rose-950/10 space-y-3">
              <div className="flex items-center gap-2 text-rose-400">
                <ShieldAlert className="w-4 h-4" />
                <h4 className="text-sm font-bold text-rose-300 font-display">Safety & Hazards</h4>
              </div>
              <ul className="space-y-2 text-xs text-rose-200/90">
                {fort.safetyInfo.map((info, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-rose-400 font-bold">•</span>
                    <span>{info}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: REVIEWS */}
      {activeTab === 'reviews' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {reviews.map((rev) => (
              <ReviewCard key={rev.id} review={rev} />
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: COMMUNITY ADDS */}
      {activeTab === 'community' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-bold text-stone-100 font-display">
                Approved Community Discoveries ({fortDiscoveries.length})
              </h3>
              <p className="text-xs text-stone-400">
                User-discovered waterfalls, secret viewpoints, water cisterns, and trail warnings.
              </p>
            </div>

            <Link
              to={`/fort/${fort.id}/suggest`}
              className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-stone-950 text-xs font-bold transition-all flex items-center gap-1.5 self-start sm:self-auto cursor-pointer"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Suggest New Discovery</span>
            </Link>
          </div>

          {fortDiscoveries.length === 0 ? (
            <EmptyState
              title="No Community Discoveries Yet"
              description="Be the first to submit a hidden waterfall, water spring, or viewpoint on this fort."
              actionText="Suggest a Discovery"
              onAction={() => window.location.assign(`/fort/${fort.id}/suggest`)}
            />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {fortDiscoveries.map((disc) => (
                <DiscoveryCard key={disc.id} discovery={disc} />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
