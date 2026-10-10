import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Mountain,
  Compass,
  Navigation,
  Users,
  ShieldCheck,
  ArrowRight,
  Shield,
  Award,
  MapPin,
  Sparkles,
  LogOut,
  User as UserIcon,
  Flame
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { AuthGateway } from '../components/auth/AuthGateway';

export const LandingPage: React.FC = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const isActuallyLoggedIn = isAuthenticated && user.id !== 'guest';

  return (
    <div className="min-h-screen bg-[#0c0e14] text-slate-100 selection:bg-orange-600 selection:text-white flex flex-col justify-between">
      {/* Top Header */}
      <header className="max-w-7xl mx-auto w-full px-4 sm:px-8 py-5 flex items-center justify-between border-b border-stone-800/80">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-amber-600/20 border border-amber-600/40 p-0.5 flex items-center justify-center shadow-md">
            <div className="w-full h-full bg-[#12141c] rounded-[14px] flex items-center justify-center">
              <Mountain className="w-5 h-5 text-amber-500" />
            </div>
          </div>
          <div>
            <span className="text-2xl font-black font-display tracking-tight text-stone-100">
              Durg<span className="text-amber-500">Yatra</span>
            </span>
            <span className="block text-[10px] uppercase font-bold tracking-widest text-stone-400 -mt-1">
              Sahyadri Trails · Forts · Heritage
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {isActuallyLoggedIn ? (
            <div className="flex items-center gap-3">
              <Link
                to="/profile"
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs font-bold text-amber-400 hover:bg-amber-500/20 transition-all"
              >
                <UserIcon className="w-3.5 h-3.5" />
                <span>{user.name}</span>
              </Link>
              <button
                onClick={logout}
                className="px-3.5 py-2 rounded-xl bg-stone-900 hover:bg-stone-800 border border-stone-800 text-xs font-semibold text-rose-400 transition-all"
              >
                Sign Out
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                to="/login"
                className="px-4 py-2 rounded-xl bg-stone-900 hover:bg-stone-800 border border-stone-800 text-xs font-bold text-stone-200 transition-all"
              >
                Log In
              </Link>
              <Link
                to="/login"
                className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-stone-950 text-xs font-black shadow-md shadow-amber-950/40 transition-all"
              >
                Register
              </Link>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto w-full px-4 sm:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Mission & App Features */}
          <div className="lg:col-span-6 space-y-6 text-left pt-2">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-600/15 border border-amber-600/30 text-amber-400 text-xs font-bold">
              <span className="w-2 h-2 rounded-full bg-amber-500" />
              <span>Sahyadri Mountain Forts & Topographic Telemetry</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black font-display tracking-tight text-stone-100 leading-[1.1]">
              Historic Mountain Forts. <br />
              <span className="text-amber-500">Precision Ridge Telemetry.</span>
            </h1>

            <p className="text-sm sm:text-base text-stone-300 max-w-xl font-normal leading-relaxed">
              Explore 350+ ancient Maratha hill fortresses with verified gateway paths, track ridge elevation gains with GPS telemetry, log perennial water cisterns, and coordinate with active state trekking chapters.
            </p>

            {/* Public Quick CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                to="/explore"
                className="px-6 py-3.5 rounded-2xl bg-amber-600 hover:bg-amber-500 text-stone-950 font-black text-xs sm:text-sm shadow-xl shadow-amber-950/40 transition-all hover:scale-105 active:scale-95 flex items-center gap-2"
              >
                <Compass className="w-4 h-4 fill-current" />
                <span>Explore 350+ Fort Directory</span>
              </Link>

              <Link
                to="/community"
                className="px-5 py-3.5 rounded-2xl bg-stone-900 hover:bg-stone-800 border border-stone-800 text-stone-200 font-bold text-xs sm:text-sm transition-all flex items-center gap-2"
              >
                <Users className="w-4 h-4 text-amber-500" />
                <span>Trekker Chapters</span>
              </Link>
            </div>

            {/* Quick stats counter */}
            <div className="grid grid-cols-3 gap-3 pt-4 border-t border-stone-800/80">
              <div className="p-3 rounded-2xl bg-stone-950/60 border border-stone-800/80">
                <p className="text-xl sm:text-2xl font-black text-amber-500 font-mono">350+</p>
                <p className="text-[10px] text-stone-400 font-bold uppercase mt-0.5">Hill Forts</p>
              </div>
              <div className="p-3 rounded-2xl bg-stone-950/60 border border-stone-800/80">
                <p className="text-xl sm:text-2xl font-black text-stone-100 font-mono">1,400+</p>
                <p className="text-[10px] text-stone-400 font-bold uppercase mt-0.5">Verified Cisterns</p>
              </div>
              <div className="p-3 rounded-2xl bg-stone-950/60 border border-stone-800/80">
                <p className="text-xl sm:text-2xl font-black text-stone-100 font-mono">14K+</p>
                <p className="text-[10px] text-stone-400 font-bold uppercase mt-0.5">Trekkers</p>
              </div>
            </div>
          </div>

          {/* Right Column: First Page Auth Gateway (Tells to Login or Register with OTP) */}
          <div className="lg:col-span-6 w-full">
            <AuthGateway initialTab="register" />
          </div>
        </div>

        {/* Feature Highlights Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-16 pt-12 border-t border-stone-800/80">
          <div className="glass-panel rounded-2xl p-5 text-left border border-stone-800">
            <div className="p-2.5 rounded-xl bg-amber-600/15 text-amber-400 w-fit mb-3">
              <Mountain className="w-5 h-5" />
            </div>
            <h4 className="text-base font-bold text-stone-100 font-display mb-1">Fort Heritage Dossier</h4>
            <p className="text-xs text-stone-400 leading-relaxed">
              Archival histories, gateway architectural chronologies, base village bus timings, and seasonal trail guides.
            </p>
          </div>

          <div className="glass-panel rounded-2xl p-5 text-left border border-stone-800">
            <div className="p-2.5 rounded-xl bg-orange-600/15 text-orange-400 w-fit mb-3">
              <Navigation className="w-5 h-5" />
            </div>
            <h4 className="text-base font-bold text-stone-100 font-display mb-1">Live GPS Telemetry</h4>
            <p className="text-xs text-stone-400 leading-relaxed">
              Track elevation profiles, real-time pace, breadcrumb paths, barometric altitude, and waypoint logs.
            </p>
          </div>

          <div className="glass-panel rounded-2xl p-5 text-left border border-stone-800">
            <div className="p-2.5 rounded-xl bg-amber-600/15 text-amber-400 w-fit mb-3">
              <Compass className="w-5 h-5" />
            </div>
            <h4 className="text-base font-bold text-stone-100 font-display mb-1">Verified Discoveries</h4>
            <p className="text-xs text-stone-400 leading-relaxed">
              Submit rock-cut cisterns, waterfalls, and cliff viewpoints with ranger verification workflows.
            </p>
          </div>

          <div className="glass-panel rounded-2xl p-5 text-left border border-stone-800">
            <div className="p-2.5 rounded-xl bg-stone-700/30 text-stone-300 w-fit mb-3">
              <Award className="w-5 h-5 text-amber-500" />
            </div>
            <h4 className="text-base font-bold text-stone-100 font-display mb-1">Summit Passport</h4>
            <p className="text-xs text-stone-400 leading-relaxed">
              Earn Sahyadri explorer milestone badges, publish Strava-compatible trek summaries, and review trail reports.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-stone-800/80 py-6 px-4 text-center text-xs text-stone-500">
        <p>© 2026 DurgYatra · Sahyadri Forts, Trails & Heritage Conservation Network</p>
      </footer>
    </div>
  );
};
