import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Mountain, Compass, Users, User as UserIcon, Navigation } from 'lucide-react';

export const MobileBottomNav: React.FC = () => {
  const location = useLocation();

  // Hide on active trek tracking screen to maximize map real-estate
  if (location.pathname === '/trek/active') return null;

  const navItems = [
    { label: 'Home', path: '/home', icon: <Mountain className="w-5 h-5" /> },
    { label: 'Explore', path: '/explore', icon: <Compass className="w-5 h-5" /> },
    { label: 'Trek', path: '/trek/start', isFloating: true, icon: <Navigation className="w-6 h-6 text-stone-950 fill-current" /> },
    { label: 'Community', path: '/community', icon: <Users className="w-5 h-5" /> },
    { label: 'Passport', path: '/profile', icon: <UserIcon className="w-5 h-5" /> }
  ];

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#0c0e14]/95 backdrop-blur-xl border-t border-stone-800/80 px-3 py-2">
      <div className="flex items-center justify-around max-w-md mx-auto relative">
        {navItems.map((item) => {
          if (item.isFloating) {
            return (
              <Link
                key={item.path}
                to={item.path}
                className="relative -top-5 flex flex-col items-center justify-center group"
                aria-label="Start Trek"
              >
                <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-amber-600 to-orange-500 p-0.5 shadow-xl shadow-amber-950/50 group-active:scale-95 transition-transform flex items-center justify-center ring-4 ring-[#0c0e14]">
                  <div className="w-full h-full rounded-full bg-amber-500 flex items-center justify-center">
                    {item.icon}
                  </div>
                </div>
                <span className="text-[10px] font-extrabold text-amber-400 mt-0.5 font-display">START</span>
              </Link>
            );
          }

          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex flex-col items-center justify-center py-1 px-3 rounded-xl transition-all duration-150 ${
                isActive ? 'text-amber-500 font-bold scale-105' : 'text-stone-400 hover:text-stone-200'
              }`}
            >
              {item.icon}
              <span className="text-[10px] mt-1 font-display">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
};
