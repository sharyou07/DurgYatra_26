import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import { fortService } from '../services/fortService';
import { useTrek } from '../context/TrekContext';
import { Fort, Route } from '../types';
import { DifficultyBadge } from '../components/common/DifficultyBadge';
import {
  Navigation,
  CheckSquare,
  Square,
  Radio,
  ArrowLeft
} from 'lucide-react';

export const TrekStartPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { startTrek } = useTrek();

  const fortParam = searchParams.get('fortId');
  const routeParam = searchParams.get('routeId');

  const [allForts, setAllForts] = useState<Fort[]>([]);
  const [selectedFortId, setSelectedFortId] = useState<string>(fortParam || 'fort-rajgad');
  const [routes, setRoutes] = useState<Route[]>([]);
  const [selectedRouteId, setSelectedRouteId] = useState<string>(routeParam || '');
  const [isStarting, setIsStarting] = useState(false);

  // Pre-trek checklist items
  const [checklist, setChecklist] = useState({
    water: true,
    footwear: true,
    offlineMap: true,
    firstAid: true
  });

  useEffect(() => {
    fortService.getForts().then((f) => {
      setAllForts(f);
      if (!fortParam && f.length > 0) setSelectedFortId(f[0].id);
    });
  }, [fortParam]);

  useEffect(() => {
    if (selectedFortId) {
      fortService.getRoutesByFortId(selectedFortId).then((r) => {
        setRoutes(r);
        if (routeParam && r.some((x) => x.id === routeParam)) {
          setSelectedRouteId(routeParam);
        } else if (r.length > 0) {
          setSelectedRouteId(r[0].id);
        }
      });
    }
  }, [selectedFortId, routeParam]);

  const activeFort = allForts.find((f) => f.id === selectedFortId);
  const activeRoute = routes.find((r) => r.id === selectedRouteId) || routes[0];

  const handleStart = async () => {
    if (!activeFort || !activeRoute) return;
    setIsStarting(true);
    try {
      await startTrek(activeFort.id, activeRoute.id);
      navigate('/trek/active');
    } finally {
      setIsStarting(false);
    }
  };

  const toggleChecklist = (key: keyof typeof checklist) => {
    setChecklist((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 text-left">
      {/* Header */}
      <div>
        <Link
          to="/explore"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-stone-400 hover:text-amber-400 mb-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Explore</span>
        </Link>
        <h1 className="text-3xl font-black text-stone-100 font-display tracking-tight">
          Configure Summit Tracking
        </h1>
        <p className="text-xs sm:text-sm text-stone-400">
          Select target fort, verify route waypoints, and initialize high-precision GPS telemetry.
        </p>
      </div>

      {/* Fort & Route Selector Card */}
      <div className="glass-panel rounded-3xl p-5 sm:p-6 border border-stone-800 bg-[#121620]/80 space-y-4">
        <h3 className="text-sm font-bold text-stone-200 uppercase tracking-wider font-display">
          1. Summit Objective & Trail Path
        </h3>

        {/* Fort Selection Dropdown */}
        <div>
          <label className="text-xs font-bold text-stone-400 block mb-1">Select Target Fort</label>
          <select
            value={selectedFortId}
            onChange={(e) => setSelectedFortId(e.target.value)}
            className="w-full bg-stone-950 border border-stone-800 rounded-xl px-4 py-3 text-sm text-stone-100 font-bold focus:outline-none focus:border-amber-500 cursor-pointer"
          >
            {allForts.map((f) => (
              <option key={f.id} value={f.id}>
                {f.name} ({f.district}, {f.altitudeM} m MSL) — {f.difficulty}
              </option>
            ))}
          </select>
        </div>

        {/* Route Selection Cards */}
        {routes.length > 0 && (
          <div className="space-y-2 pt-2">
            <label className="text-xs font-bold text-stone-400 block mb-1">Select Ascending Route</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {routes.map((r) => {
                const isSelected = r.id === activeRoute?.id;
                return (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setSelectedRouteId(r.id)}
                    className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                      isSelected
                        ? 'border-amber-500 bg-amber-950/20 shadow-md ring-1 ring-amber-500/40'
                        : 'border-stone-800 bg-stone-950/60 hover:border-stone-700'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <DifficultyBadge difficulty={r.difficulty} size="sm" />
                      <span className="text-xs font-black text-stone-200">{r.distanceKm} km</span>
                    </div>
                    <h5 className="text-xs font-bold text-stone-100 line-clamp-1">{r.name}</h5>
                    <p className="text-[10px] text-stone-400 mt-1">
                      +{r.elevationGainM} m elevation gain · {r.durationHours}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Selected Route Intelligence Summary */}
      {activeRoute && (
        <div className="glass-panel rounded-3xl p-5 border border-stone-800 bg-[#121620]/80 space-y-3">
          <h3 className="text-sm font-bold text-stone-200 uppercase tracking-wider font-display">
            2. Trail Profile Specifications
          </h3>

          <div className="grid grid-cols-3 gap-2 p-3 rounded-2xl bg-stone-950 text-center border border-stone-800">
            <div>
              <span className="text-[10px] uppercase font-bold text-stone-500">Distance</span>
              <p className="text-base font-black text-stone-100 font-display">
                {activeRoute.distanceKm} km
              </p>
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-stone-500">Net Gain</span>
              <p className="text-base font-black text-stone-100 font-display">
                +{activeRoute.elevationGainM} m
              </p>
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-stone-500">Duration</span>
              <p className="text-base font-black text-stone-100 font-display">
                {activeRoute.durationHours}
              </p>
            </div>
          </div>

          <p className="text-xs text-stone-400 leading-relaxed">{activeRoute.description}</p>
        </div>
      )}

      {/* Safety & Checklist Card */}
      <div className="glass-panel rounded-3xl p-5 border border-stone-800 bg-[#121620]/80 space-y-3">
        <h3 className="text-sm font-bold text-stone-200 uppercase tracking-wider font-display flex items-center justify-between">
          <span>3. Pre-Trek Gear & Safety Verification</span>
          <span className="text-xs text-amber-400 font-mono">Checklist Active</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-stone-300">
          <button
            type="button"
            onClick={() => toggleChecklist('water')}
            className="flex items-center gap-2 p-2.5 rounded-xl bg-stone-950 border border-stone-800 text-left cursor-pointer hover:bg-stone-900"
          >
            {checklist.water ? (
              <CheckSquare className="w-4 h-4 text-amber-400 shrink-0" />
            ) : (
              <Square className="w-4 h-4 text-stone-600 shrink-0" />
            )}
            <span>Min 2.5 Liters Drinking Water packed</span>
          </button>

          <button
            type="button"
            onClick={() => toggleChecklist('footwear')}
            className="flex items-center gap-2 p-2.5 rounded-xl bg-stone-950 border border-stone-800 text-left cursor-pointer hover:bg-stone-900"
          >
            {checklist.footwear ? (
              <CheckSquare className="w-4 h-4 text-amber-400 shrink-0" />
            ) : (
              <Square className="w-4 h-4 text-stone-600 shrink-0" />
            )}
            <span>Trekking shoes with high-traction rubber grip</span>
          </button>

          <button
            type="button"
            onClick={() => toggleChecklist('offlineMap')}
            className="flex items-center gap-2 p-2.5 rounded-xl bg-stone-950 border border-stone-800 text-left cursor-pointer hover:bg-stone-900"
          >
            {checklist.offlineMap ? (
              <CheckSquare className="w-4 h-4 text-amber-400 shrink-0" />
            ) : (
              <Square className="w-4 h-4 text-stone-600 shrink-0" />
            )}
            <span>Offline Topographic Trail Map cached</span>
          </button>

          <button
            type="button"
            onClick={() => toggleChecklist('firstAid')}
            className="flex items-center gap-2 p-2.5 rounded-xl bg-stone-950 border border-stone-800 text-left cursor-pointer hover:bg-stone-900"
          >
            {checklist.firstAid ? (
              <CheckSquare className="w-4 h-4 text-amber-400 shrink-0" />
            ) : (
              <Square className="w-4 h-4 text-stone-600 shrink-0" />
            )}
            <span>First aid kit, crepe bandage & electrolytes</span>
          </button>
        </div>
      </div>

      {/* GPS Telemetry Readiness Indicator */}
      <div className="p-4 rounded-2xl bg-stone-900 border border-amber-600/30 flex items-center justify-between text-xs text-amber-300">
        <div className="flex items-center gap-2.5">
          <Radio className="w-4 h-4 text-amber-400 shrink-0 animate-pulse" />
          <span>
            High-Precision Dual GPS Active · 1 Hz Sampling Telemetry & Barometric Altimeter Linked
          </span>
        </div>
        <span className="font-mono text-[11px] text-amber-400 font-bold hidden sm:inline">Accuracy ±2.8m</span>
      </div>

      {/* Primary Start CTA */}
      <div className="pt-2">
        <button
          onClick={handleStart}
          disabled={isStarting || !activeFort || !activeRoute}
          className="w-full py-4 rounded-2xl bg-amber-600 hover:bg-amber-500 text-stone-950 font-black text-base shadow-xl shadow-amber-950/40 transition-all hover:scale-[1.01] active:scale-98 flex items-center justify-center gap-2.5 cursor-pointer"
        >
          <Navigation className="w-5 h-5 fill-current" />
          <span>Begin Active GPS Tracking</span>
        </button>
      </div>
    </div>
  );
};
