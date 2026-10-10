import React from 'react';
import { Link } from 'react-router-dom';
import { Mountain } from 'lucide-react';
import { AuthGateway } from '../components/auth/AuthGateway';

export const LoginPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#0c0e14] text-slate-100 flex flex-col justify-center items-center p-4 sm:p-6 relative overflow-hidden selection:bg-orange-600 selection:text-white">
      {/* Background Graphic */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-amber-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-orange-600/10 rounded-full blur-3xl pointer-events-none" />

      {/* Main Container */}
      <div className="relative w-full max-w-lg z-10 space-y-6">
        {/* Brand Icon & Heading */}
        <div className="text-center">
          <Link to="/" className="inline-flex items-center gap-3 group">
            <div className="w-12 h-12 rounded-2xl bg-amber-600/20 border border-amber-600/40 p-0.5 group-hover:scale-105 transition-transform flex items-center justify-center">
              <div className="w-full h-full bg-[#0c0e14] rounded-[14px] flex items-center justify-center">
                <Mountain className="w-6 h-6 text-amber-500" />
              </div>
            </div>
            <div className="text-left">
              <span className="text-2xl font-black font-display tracking-tight text-stone-100">
                Durg<span className="text-amber-500">Yatra</span>
              </span>
              <span className="block text-[10px] uppercase font-bold tracking-widest text-stone-400">
                Trails · Forts · Heritage
              </span>
            </div>
          </Link>
        </div>

        {/* Unified Auth Gateway (Register / Login with OTP) */}
        <AuthGateway initialTab="register" />

        <div className="text-center">
          <Link
            to="/"
            className="text-xs text-stone-400 hover:text-stone-200 underline font-medium transition-colors"
          >
            ← Back to Sahyadri Overview & Fort Directory
          </Link>
        </div>
      </div>
    </div>
  );
};
