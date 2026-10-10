import React from 'react';
import { Discovery } from '../../types';
import { Avatar } from '../common/Avatar';
import { Droplets, Eye, AlertTriangle, Compass, MapPin, CheckCircle2 } from 'lucide-react';

interface DiscoveryCardProps {
  discovery: Discovery;
}

export const DiscoveryCard: React.FC<DiscoveryCardProps> = ({ discovery }) => {
  const getTypeBadge = (type: Discovery['type']) => {
    switch (type) {
      case 'WATERFALL':
        return {
          icon: <Droplets className="w-3.5 h-3.5" />,
          label: 'Waterfall',
          color: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40'
        };
      case 'VIEWPOINT':
        return {
          icon: <Eye className="w-3.5 h-3.5" />,
          label: 'Viewpoint',
          color: 'bg-amber-500/20 text-amber-300 border-amber-500/40'
        };
      case 'DANGER_ZONE':
        return {
          icon: <AlertTriangle className="w-3.5 h-3.5" />,
          label: 'Hazard Alert',
          color: 'bg-rose-500/20 text-rose-300 border-rose-500/40'
        };
      case 'WATER_SOURCE':
        return {
          icon: <Droplets className="w-3.5 h-3.5" />,
          label: 'Water Cistern',
          color: 'bg-blue-500/20 text-blue-300 border-blue-500/40'
        };
      default:
        return {
          icon: <Compass className="w-3.5 h-3.5" />,
          label: 'Alternate Path',
          color: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
        };
    }
  };

  const badge = getTypeBadge(discovery.type);

  return (
    <div className="glass-panel rounded-3xl overflow-hidden border border-slate-800 bg-slate-900/60 shadow-lg flex flex-col justify-between group hover:border-slate-700 transition-all">
      <div>
        {/* Photo preview */}
        {discovery.photoUrl && (
          <div className="relative aspect-video overflow-hidden">
            <img
              src={discovery.photoUrl}
              alt={discovery.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />

            <div className="absolute top-3 left-3">
              <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold border backdrop-blur-md shadow-md ${badge.color}`}>
                {badge.icon}
                <span>{badge.label}</span>
              </span>
            </div>

            <div className="absolute top-3 right-3 flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-950/80 text-emerald-300 border border-emerald-500/40 text-[10px] font-bold backdrop-blur-md">
              <CheckCircle2 className="w-3 h-3 text-emerald-400" />
              <span>Verified Pin</span>
            </div>
          </div>
        )}

        <div className="p-4 sm:p-5">
          <h4 className="text-base font-bold text-slate-100 font-display mb-1.5 group-hover:text-emerald-400 transition-colors">
            {discovery.title}
          </h4>

          <p className="text-xs text-slate-300 leading-relaxed line-clamp-3 mb-4">
            {discovery.description}
          </p>

          <div className="flex items-center gap-1 text-[11px] text-slate-400 font-mono bg-slate-950/60 p-2 rounded-xl border border-slate-800/80 mb-3">
            <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span>
              {discovery.coordinates.lat.toFixed(4)}° N, {discovery.coordinates.lng.toFixed(4)}° E
            </span>
          </div>
        </div>
      </div>

      {/* Submitter Footer */}
      <div className="px-4 pb-4 sm:px-5 sm:pb-5 pt-0 border-t border-slate-800/60 flex items-center justify-between text-xs text-slate-400">
        <div className="flex items-center gap-2 pt-3">
          <Avatar
            src={discovery.submittedBy.avatar}
            alt={discovery.submittedBy.name}
            size="xs"
            isVerified={discovery.submittedBy.isVerified}
          />
          <span>Submitted by @{discovery.submittedBy.username}</span>
        </div>

        <span className="text-[10px] text-slate-500 pt-3">{discovery.createdAt}</span>
      </div>
    </div>
  );
};
