import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { userService } from '../services/userService';
import { Badge, CompletedTrek } from '../types';
import { Avatar } from '../components/common/Avatar';
import { StatCard } from '../components/common/StatCard';
import { Modal } from '../components/common/Modal';
import {
  Route as RouteIcon,
  Mountain,
  Award,
  Flame,
  CheckCircle2,
  Lock,
  Shield,
  ShieldCheck,
  Navigation,
  Compass,
  MapPin,
  Sparkles,
  Phone
} from 'lucide-react';

export const ProfilePage: React.FC = () => {
  const { user } = useAuth();
  const [badges, setBadges] = useState<Badge[]>([]);
  const [treks, setTreks] = useState<CompletedTrek[]>([]);
  const [selectedTrek, setSelectedTrek] = useState<CompletedTrek | null>(null);

  useEffect(() => {
    userService.getUserBadges().then(setBadges);
    userService.getTrekHistory().then(setTreks);
  }, [user.id]);

  const isZeroUser = user.totalTreksCount === 0 || user.isNewUser;

  // Weekly trek activity graph logged values (Mon - Sun)
  const activityData = isZeroUser
    ? [
        { day: 'Mon', km: 0 },
        { day: 'Tue', km: 0 },
        { day: 'Wed', km: 0 },
        { day: 'Thu', km: 0 },
        { day: 'Fri', km: 0 },
        { day: 'Sat', km: 0 },
        { day: 'Sun', km: 0 }
      ]
    : [
        { day: 'Mon', km: 0 },
        { day: 'Tue', km: 4.2 },
        { day: 'Wed', km: 0 },
        { day: 'Thu', km: 6.5 },
        { day: 'Fri', km: 0 },
        { day: 'Sat', km: 8.2 },
        { day: 'Sun', km: 9.4 }
      ];

  const getRoleLabel = () => {
    if (user.role === 'SUPER_ADMIN') return 'Super Admin · Council HQ';
    if (user.role === 'FORT_ADMIN') return 'Fort Admin · Sector Ranger';
    return user.experienceLevel ? `${user.experienceLevel} · Sahyadri Chapter` : 'Sahyadri Explorer';
  };

  const getRoleIcon = () => {
    if (user.role === 'SUPER_ADMIN') return <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />;
    if (user.role === 'FORT_ADMIN') return <Shield className="w-3.5 h-3.5 text-amber-500" />;
    return <Sparkles className="w-3.5 h-3.5 text-amber-500" />;
  };

  return (
    <div className="space-y-8 text-left">
      {/* Profile Header Banner */}
      <section className="glass-panel rounded-3xl p-6 sm:p-8 border border-stone-800 bg-[#121620]/95 shadow-xl relative overflow-hidden">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
          <Avatar
            src={user.avatar}
            alt={user.name}
            size="xl"
            isOnline
            isVerified={user.isVerified}
          />

          <div className="flex-1 space-y-2">
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="text-2xl sm:text-3xl font-black text-stone-100 font-display">
                {user.name}
              </h1>
              <span className="text-xs text-stone-400 font-semibold">@{user.username}</span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-600/15 text-amber-400 border border-amber-600/30 text-xs font-bold font-display">
                {getRoleIcon()}
                <span>{getRoleLabel()}</span>
              </span>
            </div>

            <p className="text-xs sm:text-sm text-stone-300 max-w-2xl leading-relaxed">
              {user.bio || 'Sahyadri Trail Explorer · Precision Ridge Telemetry'}
            </p>

            <div className="flex flex-wrap items-center gap-4 text-xs text-stone-400 pt-1">
              {user.city && (
                <div className="flex items-center gap-1 text-stone-300 font-medium">
                  <MapPin className="w-3.5 h-3.5 text-amber-500" />
                  <span>{user.city}</span>
                </div>
              )}
              {user.phoneNumber && (
                <div className="flex items-center gap-1 text-stone-400 font-mono">
                  <Phone className="w-3 h-3 text-amber-500/80" />
                  <span>{user.phoneNumber}</span>
                </div>
              )}
              <div>
                <span className="font-bold text-stone-100">{user.followersCount.toLocaleString()}</span>{' '}
                Followers
              </div>
              <div>
                <span className="font-bold text-stone-100">{user.followingCount}</span> Following
              </div>
              <div className="text-stone-500">· {user.joinedDate}</div>
            </div>
          </div>
        </div>
      </section>

      {/* TREK STATISTICS */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-stone-100 font-display">Lifetime Trail Telemetry</h3>
          {isZeroUser && (
            <span className="text-[11px] font-bold text-amber-400 px-2.5 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/30 font-mono">
              New Account · 0 Activity Recorded
            </span>
          )}
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            label="Total Distance"
            value={user.totalDistanceKm}
            unit="km"
            icon={<RouteIcon className="w-5 h-5 text-amber-500" />}
            trend={isZeroUser ? "0 km logged so far" : "+17.6 km this month"}
          />
          <StatCard
            label="Elevation Gain"
            value={`+${user.totalElevationM.toLocaleString()}`}
            unit="m"
            icon={<Mountain className="w-5 h-5 text-amber-500" />}
            trend={isZeroUser ? "0 m tentative gain" : "+1,420 m this month"}
          />
          <StatCard
            label="Total Summits"
            value={user.totalTreksCount}
            unit="summits"
            icon={<Flame className="w-5 h-5 text-amber-500" />}
            subtitle={isZeroUser ? "0 Forts Completed" : `${user.state} Forts`}
          />
          <StatCard
            label="Achievements"
            value={badges.filter((b) => b.isUnlocked).length}
            unit={`/ ${badges.length}`}
            icon={<Award className="w-5 h-5 text-amber-500" />}
            subtitle={isZeroUser ? "0 Badges Unlocked" : "Heritage Explorer"}
          />
        </div>
      </section>

      {/* WEEKLY ACTIVITY GRAPH & BADGES */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Weekly Activity Graph */}
        <div className="lg:col-span-6 glass-panel rounded-3xl p-6 border border-stone-800 bg-[#121620]/80 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-base font-bold text-stone-100 font-display">
                Weekly Trail Distance
              </h4>
              <p className="text-xs text-stone-400">
                {isZeroUser
                  ? 'No trail distance logged this week.'
                  : 'Total 28.3 km logged across 3 treks'}
              </p>
            </div>
            <span className="text-xs font-bold text-amber-400 font-mono">
              {isZeroUser ? '0.0 km Logged' : '28.3 km Logged'}
            </span>
          </div>

          {/* Bar chart representation */}
          <div className="h-44 flex items-end justify-between gap-3 pt-6 px-2">
            {activityData.map((item, idx) => {
              const heightPercent = isZeroUser ? 10 : Math.max(10, (item.km / 12) * 100);
              return (
                <div key={idx} className="flex-1 flex flex-col items-center gap-2 group">
                  <div className="text-[10px] text-amber-400 font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                    {item.km > 0 ? `${item.km} km` : '0 km'}
                  </div>
                  <div
                    style={{ height: `${heightPercent}%` }}
                    className={`w-full max-w-[32px] rounded-xl transition-all duration-300 ${
                      item.km > 0
                        ? 'bg-amber-600 group-hover:bg-amber-500 shadow-md shadow-amber-950/40'
                        : 'bg-stone-800/60'
                    }`}
                  />
                  <span className="text-xs font-bold text-stone-400">{item.day}</span>
                </div>
              );
            })}
          </div>

          {isZeroUser && (
            <p className="text-[11px] text-stone-500 italic text-center pt-2 border-t border-stone-800/60">
              Start a GPS trek or log a completed fort summit to activate your trail charts.
            </p>
          )}
        </div>

        {/* Right: Explorer Badges */}
        <div className="lg:col-span-6 glass-panel rounded-3xl p-6 border border-stone-800 bg-[#121620]/80 space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="text-base font-bold text-stone-100 font-display">
              Badges & Milestones
            </h4>
            <span className="text-xs text-stone-400 font-semibold font-mono">
              {badges.filter((b) => b.isUnlocked).length} of {badges.length} Unlocked
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {badges.map((badge) => (
              <div
                key={badge.id}
                className={`p-3.5 rounded-2xl border flex items-start gap-3 transition-all ${
                  badge.isUnlocked
                    ? 'border-amber-600/30 bg-stone-950/80 shadow-md shadow-amber-950/20'
                    : 'border-stone-800/80 bg-stone-950/40 opacity-70'
                }`}
              >
                <span className="text-2xl shrink-0 p-2 rounded-xl bg-stone-900 border border-stone-800">
                  {badge.icon}
                </span>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1 mb-0.5">
                    <h5 className="text-xs font-bold text-stone-100 truncate">{badge.name}</h5>
                    {badge.isUnlocked ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    ) : (
                      <Lock className="w-3.5 h-3.5 text-stone-600 shrink-0" />
                    )}
                  </div>
                  <p className="text-[10px] text-stone-400 leading-tight line-clamp-2">
                    {badge.description}
                  </p>
                  {!badge.isUnlocked && (
                    <span className="text-[9px] text-amber-500/80 font-semibold mt-1 block">
                      🔒 0% Completed
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* PAST TREKS PHOTO GRID / EMPTY STATE */}
      <section className="space-y-4">
        <h3 className="text-lg font-bold text-stone-100 font-display">
          Completed Summit Logs ({treks.length})
        </h3>

        {treks.length === 0 ? (
          <div className="glass-panel rounded-3xl p-8 sm:p-12 border border-stone-800 bg-[#121620]/80 text-center space-y-4 shadow-xl">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-500 shadow-lg">
              <Mountain className="w-8 h-8" />
            </div>
            <div className="max-w-md mx-auto space-y-1.5">
              <h4 className="text-xl font-bold text-stone-100 font-display">No Summits Logged Yet</h4>
              <p className="text-xs sm:text-sm text-stone-400 leading-relaxed">
                Welcome to Sahyadri trekking, <span className="text-stone-200 font-bold">{user.name}</span>! Your elevation gains, ridge telemetry, and summit logs will appear here once you begin your first fort ascent.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <Link
                to="/trek/start"
                className="px-6 py-3 rounded-2xl bg-amber-600 hover:bg-amber-500 text-stone-950 font-black text-xs shadow-lg shadow-amber-950/40 transition-all flex items-center gap-2 hover:scale-105 active:scale-95"
              >
                <Navigation className="w-4 h-4 fill-current" />
                <span>Start Your First GPS Trek</span>
              </Link>
              <Link
                to="/explore"
                className="px-6 py-3 rounded-2xl bg-stone-900 hover:bg-stone-800 border border-stone-800 text-stone-300 font-bold text-xs transition-all flex items-center gap-2"
              >
                <Compass className="w-4 h-4 text-amber-500" />
                <span>Explore 350+ Forts</span>
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {treks.map((trek) => (
              <div
                key={trek.id}
                onClick={() => setSelectedTrek(trek)}
                className="glass-panel rounded-3xl overflow-hidden group hover:border-amber-600/50 border border-stone-800 bg-[#121620]/80 shadow-lg cursor-pointer transition-all duration-300"
              >
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={trek.coverImage}
                    alt={trek.fortName}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/30 to-transparent" />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-stone-950/80 backdrop-blur-md text-[10px] font-bold text-amber-400 border border-amber-600/30">
                    {trek.date}
                  </span>

                  <div className="absolute bottom-3 left-3 right-3">
                    <h4 className="text-base font-bold text-white font-display">{trek.fortName}</h4>
                    <p className="text-[11px] text-stone-300 line-clamp-1">{trek.routeName}</p>
                  </div>
                </div>

                <div className="p-4 flex items-center justify-between text-xs text-stone-300 border-t border-stone-800/80">
                  <span className="font-bold text-amber-400">{trek.stats.distanceKm} km</span>
                  <span>+{trek.stats.elevationGainM} m Gain</span>
                  <span>{trek.stats.steps.toLocaleString()} steps</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Trek Detail Popup Modal */}
      {selectedTrek && (
        <Modal
          isOpen={!!selectedTrek}
          onClose={() => setSelectedTrek(null)}
          title={selectedTrek.fortName}
          maxWidth="md"
        >
          <div className="space-y-4 text-left">
            <img
              src={selectedTrek.coverImage}
              alt={selectedTrek.fortName}
              className="w-full h-48 object-cover rounded-2xl"
            />
            <div>
              <h4 className="text-base font-bold text-stone-100 font-display">{selectedTrek.routeName}</h4>
              <p className="text-xs text-stone-400">Completed on {selectedTrek.date}</p>
            </div>

            <div className="grid grid-cols-3 gap-2 p-3 rounded-2xl bg-stone-950 text-center text-xs">
              <div>
                <span className="text-stone-500 text-[10px] uppercase font-bold">Distance</span>
                <p className="text-sm font-black text-stone-200">{selectedTrek.stats.distanceKm} km</p>
              </div>
              <div>
                <span className="text-stone-500 text-[10px] uppercase font-bold">Elevation</span>
                <p className="text-sm font-black text-stone-200">+{selectedTrek.stats.elevationGainM} m</p>
              </div>
              <div>
                <span className="text-stone-500 text-[10px] uppercase font-bold">Steps</span>
                <p className="text-sm font-black text-stone-200">{selectedTrek.stats.steps.toLocaleString()}</p>
              </div>
            </div>

            {selectedTrek.caption && (
              <p className="text-xs text-stone-300 italic bg-stone-900 p-3 rounded-xl border border-stone-800">
                "{selectedTrek.caption}"
              </p>
            )}
          </div>
        </Modal>
      )}
    </div>
  );
};
