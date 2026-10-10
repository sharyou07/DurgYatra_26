import React, { useState } from 'react';
import { Discovery } from '../../types';
import { Avatar } from '../common/Avatar';
import { Check, X, MapPin, Droplets, Eye, AlertTriangle, Compass, Clock, CheckCircle2, XCircle } from 'lucide-react';

interface AdminDiscoveryCardProps {
  discovery: Discovery;
  onApprove: (id: string) => Promise<void>;
  onReject: (id: string, reason?: string) => Promise<void>;
}

export const AdminDiscoveryCard: React.FC<AdminDiscoveryCardProps> = ({
  discovery,
  onApprove,
  onReject
}) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [showRejectInput, setShowRejectInput] = useState(false);
  const [rejectReason, setRejectReason] = useState('');

  const getTypeIcon = (type: Discovery['type']) => {
    switch (type) {
      case 'WATERFALL':
        return <Droplets className="w-4 h-4 text-cyan-400" />;
      case 'VIEWPOINT':
        return <Eye className="w-4 h-4 text-amber-400" />;
      case 'DANGER_ZONE':
        return <AlertTriangle className="w-4 h-4 text-rose-400" />;
      case 'WATER_SOURCE':
        return <Droplets className="w-4 h-4 text-blue-400" />;
      default:
        return <Compass className="w-4 h-4 text-emerald-400" />;
    }
  };

  const handleApprove = async () => {
    setIsProcessing(true);
    try {
      await onApprove(discovery.id);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleReject = async () => {
    setIsProcessing(true);
    try {
      await onReject(discovery.id, rejectReason);
      setShowRejectInput(false);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="glass-panel rounded-3xl p-5 border border-slate-800 bg-slate-900/80 shadow-xl transition-all">
      <div className="flex flex-col md:flex-row gap-5">
        {/* Photo preview */}
        {discovery.photoUrl && (
          <div className="relative w-full md:w-56 aspect-video md:aspect-auto rounded-2xl overflow-hidden shrink-0 border border-slate-800 bg-slate-950">
            <img
              src={discovery.photoUrl}
              alt={discovery.title}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        {/* Content details */}
        <div className="flex-1 flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <div className="flex items-center gap-2">
                <span className="p-1.5 rounded-xl bg-slate-800 border border-slate-700">
                  {getTypeIcon(discovery.type)}
                </span>
                <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-400 font-display">
                  {discovery.fortName}
                </span>
                <span className="text-slate-600">·</span>
                <span className="text-xs text-slate-400 font-medium">{discovery.type}</span>
              </div>

              {/* Status Badge */}
              <div>
                {discovery.status === 'PENDING' && (
                  <span className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30">
                    <Clock className="w-3 h-3" />
                    <span>Pending Review</span>
                  </span>
                )}
                {discovery.status === 'APPROVED' && (
                  <span className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                    <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                    <span>Approved & Published</span>
                  </span>
                )}
                {discovery.status === 'REJECTED' && (
                  <span className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full bg-rose-500/15 text-rose-300 border border-rose-500/30">
                    <XCircle className="w-3 h-3 text-rose-400" />
                    <span>Rejected</span>
                  </span>
                )}
              </div>
            </div>

            <h4 className="text-base sm:text-lg font-bold text-slate-100 font-display mb-1.5">
              {discovery.title}
            </h4>

            <p className="text-xs text-slate-300 leading-relaxed mb-3">{discovery.description}</p>

            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400">
              <div className="flex items-center gap-1.5 font-mono text-[11px]">
                <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                <span>
                  {discovery.coordinates.lat.toFixed(4)}° N, {discovery.coordinates.lng.toFixed(4)}° E
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                <Avatar src={discovery.submittedBy.avatar} alt={discovery.submittedBy.name} size="xs" />
                <span>By @{discovery.submittedBy.username}</span>
              </div>

              <span>Submitted {discovery.createdAt}</span>
            </div>
          </div>

          {/* Admin Action Buttons */}
          {discovery.status === 'PENDING' && (
            <div className="pt-4 mt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs text-slate-400">
                Verify safety & coordinates before publishing to public fort map.
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setShowRejectInput(!showRejectInput)}
                  disabled={isProcessing}
                  className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-rose-500/20 text-rose-400 border border-slate-700 hover:border-rose-500/40 text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>Reject</span>
                </button>

                <button
                  onClick={handleApprove}
                  disabled={isProcessing}
                  className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold transition-all shadow-md shadow-emerald-500/20 flex items-center gap-1.5 cursor-pointer"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>Approve Discovery</span>
                </button>
              </div>
            </div>
          )}

          {/* Reject Reason input box */}
          {showRejectInput && discovery.status === 'PENDING' && (
            <div className="mt-3 p-3 rounded-2xl bg-slate-950 border border-rose-500/30 space-y-2">
              <input
                type="text"
                value={rejectReason}
                onChange={(e) => setRejectReason(e.target.value)}
                placeholder="Reason for rejection (e.g., Inaccurate GPS location, private land)"
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-rose-500"
              />
              <div className="flex justify-end gap-2">
                <button
                  onClick={() => setShowRejectInput(false)}
                  className="px-3 py-1 text-xs text-slate-400 hover:text-slate-200"
                >
                  Cancel
                </button>
                <button
                  onClick={handleReject}
                  className="px-3 py-1 bg-rose-600 hover:bg-rose-500 text-white rounded-lg text-xs font-bold"
                >
                  Confirm Reject
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
