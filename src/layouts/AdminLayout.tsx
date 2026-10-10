import React, { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import {
  Shield,
  Compass,
  ArrowLeft,
  Lock,
  Key,
  Eye,
  EyeOff,
  RefreshCw,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useDiscoveries } from '../context/DiscoveryContext';
import { UserRole } from '../types';

export const AdminLayout: React.FC = () => {
  const location = useLocation();
  const { role, user, loginWithPassword } = useAuth();
  const { pendingDiscoveries } = useDiscoveries();

  const isAuthorized = role === 'SUPER_ADMIN' || role === 'FORT_ADMIN';

  // Gate state for unauthenticated / regular user visits
  const [selectedRole, setSelectedRole] = useState<'SUPER_ADMIN' | 'FORT_ADMIN'>('SUPER_ADMIN');
  const [gatePassword, setGatePassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [gateError, setGateError] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);

  const handleGateUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    setGateError('');

    if (!gatePassword.trim()) {
      setGateError('Please enter the administrative access key.');
      return;
    }

    setIsVerifying(true);
    try {
      const result = await loginWithPassword('', gatePassword, selectedRole);
      if (!result.success) {
        setGateError(result.error || 'Password verification failed. Access denied.');
      }
    } catch (err) {
      console.error('Error unlocking admin gate', err);
      setGateError('Verification error.');
    } finally {
      setIsVerifying(false);
    }
  };

  const adminNav = [
    { label: 'Overview Dashboard', path: '/admin', icon: <Shield className="w-4 h-4" /> },
    {
      label: 'Pending Discoveries',
      path: '/admin/discoveries',
      icon: <Compass className="w-4 h-4" />,
      badge: pendingDiscoveries.length
    }
  ];

  const getRoleBadgeLabel = () => {
    if (role === 'SUPER_ADMIN') return 'Super Admin (Council HQ)';
    if (role === 'FORT_ADMIN') return 'Fort Admin (Ranger)';
    return 'Authorized Officer';
  };

  // If not authorized as an admin, show the password verification gate
  if (!isAuthorized) {
    return (
      <div className="min-h-screen bg-[#0a0c10] text-stone-100 flex flex-col justify-center items-center p-4 selection:bg-amber-600 selection:text-stone-950 relative overflow-hidden">
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-amber-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative w-full max-w-md glass-panel rounded-3xl p-6 sm:p-8 border border-stone-800 bg-[#141824]/95 shadow-2xl space-y-6 text-left">
          <div className="text-center space-y-2">
            <div className="w-14 h-14 rounded-2xl bg-amber-500/15 border border-amber-500/30 text-amber-500 flex items-center justify-center mx-auto shadow-lg">
              <Lock className="w-7 h-7" />
            </div>
            <h2 className="text-2xl font-black text-stone-100 font-display">
              Officer Clearance Gate
            </h2>
            <p className="text-xs text-stone-400">
              The Directorate Admin & Ranger Portal requires verified credentials before letting you in.
            </p>
          </div>

          {gateError && (
            <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-semibold">
              {gateError}
            </div>
          )}

          <form onSubmit={handleGateUnlock} className="space-y-4">
            {/* Select Role */}
            <div>
              <label className="block text-xs font-bold text-stone-300 mb-1.5">
                Select Administrative Clearance
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedRole('SUPER_ADMIN');
                    setGateError('');
                  }}
                  className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                    selectedRole === 'SUPER_ADMIN'
                      ? 'bg-amber-500/15 border-amber-500 text-amber-300'
                      : 'bg-stone-950 border-stone-800 text-stone-400 hover:border-stone-700'
                  }`}
                >
                  <span className="font-black text-xs block">Super Admin</span>
                  <span className="text-[10px] text-stone-400">State Directorate</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setSelectedRole('FORT_ADMIN');
                    setGateError('');
                  }}
                  className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                    selectedRole === 'FORT_ADMIN'
                      ? 'bg-amber-500/15 border-amber-500 text-amber-300'
                      : 'bg-stone-950 border-stone-800 text-stone-400 hover:border-stone-700'
                  }`}
                >
                  <span className="font-black text-xs block">Fort Admin</span>
                  <span className="text-[10px] text-stone-400">Sector Ranger</span>
                </button>
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-xs font-bold text-stone-300 mb-1.5">
                Officer Access Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={gatePassword}
                  onChange={(e) => setGatePassword(e.target.value)}
                  placeholder={
                    selectedRole === 'SUPER_ADMIN'
                      ? 'Enter Super Admin Password (admin123)'
                      : 'Enter Fort Admin Password (ranger123)'
                  }
                  className="w-full bg-stone-950/90 border border-stone-800 rounded-xl px-3.5 py-2.5 pr-10 text-sm text-stone-100 placeholder:text-stone-600 focus:outline-none focus:border-amber-500 transition-all font-mono"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 text-stone-400 hover:text-stone-200"
                  tabIndex={-1}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              <p className="text-[11px] text-stone-500 mt-1 italic">
                Authorized passwords: <span className="font-mono text-stone-400 font-bold">admin123</span> (Super Admin) · <span className="font-mono text-stone-400 font-bold">ranger123</span> (Fort Ranger)
              </p>
            </div>

            <button
              type="submit"
              disabled={isVerifying}
              className="w-full py-3.5 px-4 rounded-2xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-black text-sm shadow-xl shadow-amber-950/40 transition-all hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 mt-2"
            >
              {isVerifying ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Verifying Password...</span>
                </>
              ) : (
                <>
                  <Key className="w-4 h-4" />
                  <span>Verify Password & Unlock Desk</span>
                </>
              )}
            </button>
          </form>

          <div className="pt-2 text-center">
            <Link
              to="/home"
              className="text-xs text-stone-400 hover:text-stone-200 underline transition-colors"
            >
              ← Return to DurgYatra App
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0c10] text-stone-100 flex flex-col selection:bg-amber-600 selection:text-stone-950">
      {/* Admin Topbar */}
      <header className="sticky top-0 z-40 glass-panel bg-[#0c0e14]/92 border-b border-stone-800 backdrop-blur-xl px-4 sm:px-8 py-3.5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-amber-600 to-amber-400 p-0.5 flex items-center justify-center shadow-lg shadow-amber-950/40">
            <div className="w-full h-full bg-[#0c0e14] rounded-[10px] flex items-center justify-center">
              <Shield className="w-4 h-4 text-amber-500" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base sm:text-lg font-black text-stone-100 font-display">
                DurgYatra Admin Portal
              </h2>
              <span className="text-[10px] uppercase font-extrabold px-2 py-0.5 rounded-full bg-amber-600/20 text-amber-400 border border-amber-600/40">
                {getRoleBadgeLabel()}
              </span>
            </div>
            <p className="text-[11px] text-stone-400">
              Fort Trail Verification & Heritage Moderation Desk · {user.name}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/home"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-stone-900 border border-stone-800 hover:bg-stone-800 text-xs font-semibold text-stone-300 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to App</span>
          </Link>
        </div>
      </header>

      {/* Admin Subnav */}
      <div className="bg-stone-900/60 border-b border-stone-800/80 px-4 sm:px-8 py-2">
        <div className="max-w-7xl mx-auto flex items-center gap-2 overflow-x-auto no-scrollbar">
          {adminNav.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  isActive
                    ? 'bg-amber-600 text-stone-950 font-black shadow-md shadow-amber-950/40'
                    : 'text-stone-400 hover:text-stone-200 hover:bg-stone-800'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
                {item.badge !== undefined && item.badge > 0 && (
                  <span
                    className={`px-1.5 py-0.2 rounded-full text-[10px] font-black ${
                      isActive ? 'bg-stone-950 text-amber-400' : 'bg-amber-600 text-stone-950'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Main Admin Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-8 py-6">
        <Outlet />
      </main>
    </div>
  );
};
