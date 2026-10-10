import React from 'react';

export const FortCardSkeleton: React.FC = () => {
  return (
    <div className="glass-panel rounded-3xl overflow-hidden border border-slate-800 animate-pulse">
      <div className="aspect-[16/10] bg-slate-800 shimmer-effect" />
      <div className="p-5 space-y-3">
        <div className="flex justify-between items-center">
          <div className="h-6 w-32 bg-slate-800 rounded-lg" />
          <div className="h-5 w-16 bg-slate-800 rounded-full" />
        </div>
        <div className="h-4 w-24 bg-slate-800/60 rounded" />
        <div className="grid grid-cols-3 gap-2 pt-2">
          <div className="h-10 bg-slate-800/40 rounded-xl" />
          <div className="h-10 bg-slate-800/40 rounded-xl" />
          <div className="h-10 bg-slate-800/40 rounded-xl" />
        </div>
      </div>
    </div>
  );
};

export const PostSkeleton: React.FC = () => {
  return (
    <div className="glass-panel rounded-3xl p-5 space-y-4 border border-slate-800 animate-pulse">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-slate-800" />
        <div className="space-y-1.5 flex-1">
          <div className="h-4 w-28 bg-slate-800 rounded" />
          <div className="h-3 w-20 bg-slate-800/60 rounded" />
        </div>
      </div>
      <div className="h-4 w-3/4 bg-slate-800 rounded" />
      <div className="aspect-[16/10] bg-slate-800 rounded-2xl shimmer-effect" />
    </div>
  );
};
