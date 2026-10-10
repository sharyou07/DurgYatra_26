import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Mountain, Compass, Users, User as UserIcon, Bell, Navigation, Shield, Check, Menu, X } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useCommunity } from '../../context/CommunityContext';
import { Avatar } from './Avatar';
import { UserRole } from '../../types';

export const Navbar: React.FC = () => {
  const { user, role, isAuthenticated, logout } = useAuth();
  const { selectedState } = useCommunity();
  const location = useLocation();
  const navigate = useNavigate();

  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Home', path: '/home', icon: <Mountain className="w-4 h-4" /> },
    { label: 'Explore', path: '/explore', icon: <Compass className="w-4 h-4" /> },
    { label: 'Community', path: '/community', icon: <Users className="w-4 h-4" /> },
    { label: 'Passport', path: '/profile', icon: <UserIcon className="w-4 h-4" /> }
  ];

  const mockNotifications = [
    {
      id: 'n1',
      title: 'Discovery Verified by Ranger',
      body: 'Your "Gunjavane Stream Waterfall" pin is verified and live on the Rajgad map.',
      time: '10m ago',
      unread: true
    },
    {
      id: 'n2',
      title: 'Trail Advisory: Torna Ridge',
      body: 'Wind gusts of 28 km/h and mist advisory on Zunjar Machi.',
      time: '1h ago',
      unread: true
    },
    {
      id: 'n3',
      title: 'Summit Trail Reaction',
      body: 'Rajgad Balekilla summit waypoint verified.',
      time: '3h ago',
      unread: false
    }
  ];

  return (
    <header className="sticky top-0 z-40 w-full glass-panel border-b border-stone-800/80 backdrop-blur-xl bg-[#0c0e14]/92">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
        {/* Left: Brand Logo & State Badge */}
        <div className="flex items-center gap-3 sm:gap-6">
          <Link to="/home" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-2xl bg-amber-600/20 border border-amber-600/40 p-0.5 group-hover:scale-105 transition-transform flex items-center justify-center">
              <div className="w-full h-full bg-[#12141c] rounded-[14px] flex items-center justify-center">
                <Mountain className="w-5 h-5 text-amber-500" />
              </div>
            </div>
            <div>
              <span className="text-xl sm:text-2xl font-black tracking-tight font-display text-stone-100">
                Durg<span className="text-amber-500">Yatra</span>
              </span>
              <span className="hidden sm:block text-[10px] uppercase font-bold tracking-widest text-stone-400 -mt-1">
                Trails · Forts · Heritage
              </span>
            </div>
          </Link>

          {/* Current State Community Pill */}
          <Link
            to="/onboarding"
            className="hidden md:flex items-center gap-1.5 px-3 py-1 rounded-full bg-stone-900 border border-stone-800 hover:border-amber-600/40 text-xs font-semibold text-stone-300 transition-all hover:bg-stone-800"
            title="Change State Chapter"
          >
            <span className="w-2 h-2 rounded-full bg-amber-500" />
            <span className="text-amber-400 font-bold">{selectedState.tag}</span>
            <span className="text-stone-400">· {selectedState.name}</span>
          </Link>
        </div>

        {/* Center: Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1 bg-stone-900/80 p-1.5 rounded-2xl border border-stone-800">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-150 ${
                  isActive
                    ? 'bg-amber-600 text-stone-950 font-black shadow-md shadow-amber-950/40'
                    : 'text-stone-400 hover:text-stone-100 hover:bg-stone-800/60'
                }`}
              >
                {link.icon}
                <span>{link.label}</span>
              </Link>
            );
          })}

          {/* Admin link if Admin Role */}
          {(role === 'SUPER_ADMIN' || role === 'FORT_ADMIN') && (
            <Link
              to="/admin"
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-150 ${
                location.pathname.startsWith('/admin')
                  ? 'bg-orange-600 text-stone-950 font-black shadow-md shadow-orange-950/40'
                  : 'text-orange-400 hover:bg-orange-600/10'
              }`}
            >
              <Shield className="w-4 h-4" />
              <span>Admin Portal</span>
            </Link>
          )}
        </nav>

        {/* Right Section: Start Trek CTA, Notifications, Profile */}
        <div className="flex items-center gap-2.5 sm:gap-3.5">

          {/* Primary CTA: Start a Trek */}
          <Link
            to="/trek/start"
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-stone-950 font-extrabold text-sm shadow-lg shadow-amber-950/30 transition-all hover:scale-105 active:scale-95"
          >
            <Navigation className="w-4 h-4 text-stone-950 fill-current" />
            <span>Start Trek</span>
          </Link>

          {/* Notifications Trigger */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative p-2.5 rounded-xl bg-stone-900 border border-stone-800 text-stone-300 hover:text-white hover:bg-stone-800 transition-colors cursor-pointer"
              aria-label="Notifications"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-amber-500" />
            </button>

            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 rounded-2xl glass-panel bg-[#141722]/95 border border-stone-700 shadow-2xl p-3 z-50 animate-in fade-in zoom-in-95">
                <div className="flex items-center justify-between pb-2 mb-2 border-b border-stone-800">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-stone-300">
                    Trail Notifications
                  </h4>
                  <span className="text-[10px] font-semibold text-amber-400">2 Unread</span>
                </div>
                <div className="space-y-2">
                  {mockNotifications.map((n) => (
                    <div
                      key={n.id}
                      className={`p-2.5 rounded-xl text-left transition-colors ${
                        n.unread ? 'bg-stone-900 border border-amber-600/30' : 'bg-stone-950/50'
                      }`}
                    >
                      <p className="text-xs font-bold text-stone-200">{n.title}</p>
                      <p className="text-[11px] text-stone-400 mt-0.5 leading-relaxed">{n.body}</p>
                      <span className="text-[10px] text-stone-500 mt-1 block">{n.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* User Profile Avatar / Menu OR Sign In button */}
          {isAuthenticated && user.id !== 'guest' ? (
            <div className="relative">
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="flex items-center gap-2 focus:outline-none cursor-pointer"
              >
                <Avatar src={user.avatar} alt={user.name} size="sm" isOnline isVerified={user.isVerified} />
              </button>

              {showUserMenu && (
                <div className="absolute right-0 mt-2 w-52 rounded-2xl glass-panel bg-[#141722]/95 border border-stone-700 shadow-2xl p-2 z-50 animate-in fade-in zoom-in-95">
                  <div className="px-3 py-2 border-b border-stone-800">
                    <p className="text-xs font-bold text-stone-100 truncate">{user.name}</p>
                    <p className="text-[10px] text-stone-400">@{user.username}</p>
                  </div>
                  <div className="py-1 space-y-0.5">
                    <Link
                      to="/profile"
                      onClick={() => setShowUserMenu(false)}
                      className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-stone-300 hover:bg-stone-800 hover:text-white"
                    >
                      <UserIcon className="w-3.5 h-3.5" />
                      <span>My Summit Passport</span>
                    </Link>
                    <Link
                      to="/onboarding"
                      onClick={() => setShowUserMenu(false)}
                      className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-stone-300 hover:bg-stone-800 hover:text-white"
                    >
                      <Users className="w-3.5 h-3.5" />
                      <span>Switch State Chapter</span>
                    </Link>
                    <button
                      onClick={() => {
                        logout();
                        setShowUserMenu(false);
                        navigate('/');
                      }}
                      className="w-full text-left flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-rose-400 hover:bg-rose-500/10 cursor-pointer"
                    >
                      <span>Sign Out</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <Link
              to="/login"
              className="px-3.5 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-stone-950 font-black text-xs shadow-md shadow-amber-950/30 transition-all flex items-center gap-1.5"
            >
              <UserIcon className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Sign In / Register</span>
              <span className="sm:hidden">Sign In</span>
            </Link>
          )}

          {/* Mobile Hamburger menu toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl bg-stone-900 border border-stone-800 text-stone-300 hover:text-white"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-stone-800 bg-[#0c0e14]/95 px-4 py-4 space-y-2 animate-in slide-in-from-top-2">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setMobileMenuOpen(false)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold ${
                location.pathname === link.path
                  ? 'bg-amber-600 text-stone-950'
                  : 'text-stone-300 hover:bg-stone-900'
              }`}
            >
              {link.icon}
              <span>{link.label}</span>
            </Link>
          ))}
          {(role === 'SUPER_ADMIN' || role === 'FORT_ADMIN') && (
            <Link
              to="/admin"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold bg-amber-600/15 text-amber-300 border border-amber-600/30"
            >
              <Shield className="w-4 h-4" />
              <span>Admin Discovery Portal</span>
            </Link>
          )}
          <Link
            to="/trek/start"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-amber-600 text-stone-950 font-bold text-sm shadow-md"
          >
            <Navigation className="w-4 h-4" />
            <span>Start a Trek</span>
          </Link>
        </div>
      )}
    </header>
  );
};
