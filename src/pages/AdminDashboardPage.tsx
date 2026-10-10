import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useDiscoveries } from '../context/DiscoveryContext';
import { StatCard } from '../components/common/StatCard';
import { Shield, Mountain, Users, AlertTriangle, ArrowRight, CheckCircle2, Clock } from 'lucide-react';

export const AdminDashboardPage: React.FC = () => {
  const { role, user } = useAuth();
  const { pendingDiscoveries, approvedDiscoveries } = useDiscoveries();

  const getRoleTitle = () => {
    if (role === 'SUPER_ADMIN') return 'Super Admin Console';
    return 'Fort Admin Console';
  };

  return (
    <div className="space-y-8 text-left">
      {/* Header Banner */}
      <section className="glass-panel rounded-3xl p-6 sm:p-8 border border-stone-800 bg-[#121620]/95 shadow-xl relative overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-amber-600/20 text-amber-400 border border-amber-600/30 text-xs font-bold uppercase font-display">
                {getRoleTitle()}
              </span>
              <span className="text-xs text-stone-400">Officer: {user.name}</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-black text-stone-100 font-display">
              Heritage Moderation & Trail Ops
            </h1>
            <p className="text-xs sm:text-sm text-stone-300">
              Verify community discovery pins, maintain GPS route accuracies, and manage safety advisories.
            </p>
          </div>

          <Link
            to="/admin/discoveries"
            className="px-6 py-3 rounded-2xl bg-amber-600 hover:bg-amber-500 text-stone-950 font-black text-xs sm:text-sm shadow-xl shadow-amber-950/40 transition-all flex items-center gap-2 self-start sm:self-auto cursor-pointer"
          >
            <Clock className="w-4 h-4" />
            <span>Review {pendingDiscoveries.length} Pending Pins</span>
          </Link>
        </div>
      </section>

      {/* ADMIN STATS CARDS */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Pending Pins"
          value={pendingDiscoveries.length}
          unit="pins"
          icon={<Clock className="w-5 h-5 text-amber-400" />}
          trend="Verification Required"
          trendPositive={false}
        />
        <StatCard
          label="Verified Landmarks"
          value={approvedDiscoveries.length}
          unit="pins"
          icon={<CheckCircle2 className="w-5 h-5 text-emerald-400" />}
          subtitle="Live on Trail Maps"
        />
        <StatCard
          label="Sahyadri Forts"
          value="10"
          unit="citadels"
          icon={<Mountain className="w-5 h-5 text-amber-500" />}
          subtitle="Active Fort Dossiers"
        />
        <StatCard
          label="Trail Trekkers"
          value="14,280"
          unit="members"
          icon={<Users className="w-5 h-5 text-amber-400" />}
          trend="+324 on active trails"
        />
      </section>

      {/* Quick Action Tasks */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Pending Discoveries Queue Preview */}
        <div className="glass-panel rounded-3xl p-6 border border-stone-800 bg-[#121620]/80 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-stone-100 font-display">
              Pending Discovery Queue
            </h3>
            <Link
              to="/admin/discoveries"
              className="text-xs font-bold text-amber-400 hover:underline flex items-center gap-1"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="space-y-3">
            {pendingDiscoveries.length === 0 ? (
              <p className="text-xs text-stone-500 py-6 text-center">All caught up! No pending discoveries.</p>
            ) : (
              pendingDiscoveries.slice(0, 3).map((disc) => (
                <div
                  key={disc.id}
                  className="p-3.5 rounded-2xl bg-stone-950/80 border border-stone-800 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <span className="text-[10px] font-bold uppercase text-amber-400 font-display">{disc.fortName}</span>
                    <h5 className="text-xs font-bold text-stone-200 truncate">{disc.title}</h5>
                    <p className="text-[10px] text-stone-400">Submitted by @{disc.submittedBy.username}</p>
                  </div>

                  <Link
                    to="/admin/discoveries"
                    className="px-3 py-1.5 rounded-xl bg-stone-900 hover:bg-stone-800 text-stone-200 text-xs font-semibold shrink-0 border border-stone-800"
                  >
                    Review
                  </Link>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Trail Safety & Operations Center */}
        <div className="glass-panel rounded-3xl p-6 border border-stone-800 bg-[#121620]/80 space-y-4">
          <h3 className="text-base font-bold text-stone-100 font-display">
            Active Trail Warnings & Maintenance
          </h3>

          <div className="space-y-3">
            <div className="p-3.5 rounded-2xl bg-stone-950/80 border border-amber-600/30 flex items-start gap-3">
              <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold text-amber-300">Torna Ridge Safety Advisory</p>
                <p className="text-[11px] text-stone-400 mt-0.5">
                  High wind velocity alert logged by Fort Ranger Sharyou. Recommend avoiding Zunjar Machi traverse in heavy fog.
                </p>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-stone-950/80 border border-emerald-600/30 flex items-start gap-3">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold text-emerald-300">Rajgad Rock Cables Inspected</p>
                <p className="text-[11px] text-stone-400 mt-0.5">
                  Fresh iron support cables secured along Chor Darwaza scramble by local conservation team.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
