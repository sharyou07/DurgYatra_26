import React, { useState } from 'react';
import { useDiscoveries } from '../context/DiscoveryContext';
import { AdminDiscoveryCard } from '../components/discovery/AdminDiscoveryCard';
import { FilterChips } from '../components/common/FilterChips';
import { EmptyState } from '../components/common/EmptyState';
import { DiscoveryStatus } from '../types';
import { Filter } from 'lucide-react';

export const AdminDiscoveriesPage: React.FC = () => {
  const { discoveries, approveDiscovery, rejectDiscovery } = useDiscoveries();
  const [statusFilter, setStatusFilter] = useState<DiscoveryStatus | 'ALL'>('PENDING');
  const [fortFilter, setFortFilter] = useState<string>('ALL');

  const filteredDiscoveries = discoveries.filter((d) => {
    if (statusFilter !== 'ALL' && d.status !== statusFilter) return false;
    if (fortFilter !== 'ALL' && d.fortName !== fortFilter) return false;
    return true;
  });

  const statusOptions = [
    {
      id: 'PENDING' as const,
      label: 'Pending Review',
      count: discoveries.filter((d) => d.status === 'PENDING').length
    },
    {
      id: 'APPROVED' as const,
      label: 'Approved & Live',
      count: discoveries.filter((d) => d.status === 'APPROVED').length
    },
    {
      id: 'REJECTED' as const,
      label: 'Rejected',
      count: discoveries.filter((d) => d.status === 'REJECTED').length
    },
    {
      id: 'ALL' as const,
      label: 'All Submissions',
      count: discoveries.length
    }
  ];

  return (
    <div className="space-y-6 text-left">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 mb-1">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-400 font-display">
            Moderation Queue
          </span>
        </div>
        <h1 className="text-3xl font-black text-stone-100 font-display tracking-tight">
          Community Discovery Review
        </h1>
        <p className="text-xs sm:text-sm text-stone-400">
          Verify coordinate accuracies, safety conditions, and photo clarity before making pins visible on public fort maps.
        </p>
      </div>

      {/* Filter Tabs Bar */}
      <div className="glass-panel rounded-3xl p-4 border border-stone-800 bg-[#121620]/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <FilterChips
          options={statusOptions}
          selected={statusFilter}
          onSelect={setStatusFilter}
        />

        <div className="flex items-center gap-2">
          <Filter className="w-3.5 h-3.5 text-stone-400" />
          <select
            value={fortFilter}
            onChange={(e) => setFortFilter(e.target.value)}
            className="bg-stone-950 border border-stone-800 rounded-xl px-3 py-1.5 text-xs font-bold text-stone-200 focus:outline-none focus:border-amber-500 cursor-pointer"
          >
            <option value="ALL">All Forts</option>
            <option value="Rajgad Fort">Rajgad Fort</option>
            <option value="Harishchandragad">Harishchandragad</option>
            <option value="Sinhagad Fort">Sinhagad Fort</option>
            <option value="Torna Fort (Prachandagad)">Torna Fort</option>
            <option value="Lohagad Fort">Lohagad Fort</option>
          </select>
        </div>
      </div>

      {/* Discoveries List */}
      {filteredDiscoveries.length === 0 ? (
        <EmptyState
          title="All Caught Up!"
          description={`There are no discoveries matching the "${statusFilter}" status.`}
          actionText="View All Discoveries"
          onAction={() => setStatusFilter('ALL')}
        />
      ) : (
        <div className="space-y-4">
          {filteredDiscoveries.map((discovery) => (
            <AdminDiscoveryCard
              key={discovery.id}
              discovery={discovery}
              onApprove={approveDiscovery}
              onReject={rejectDiscovery}
            />
          ))}
        </div>
      )}
    </div>
  );
};
