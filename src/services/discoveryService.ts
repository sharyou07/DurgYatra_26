import { Discovery, DiscoveryStatus, DiscoveryType, Coordinates, User } from '../types';
import { mockDiscoveries } from '../data';

const STORAGE_KEY = 'durgyatra_discoveries';

function getStoredDiscoveries(): Discovery[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (data) return JSON.parse(data);
  } catch (e) {
    console.error('Error reading discoveries from storage', e);
  }
  return mockDiscoveries;
}

function saveDiscoveries(list: Discovery[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch (e) {
    console.error('Error saving discoveries to storage', e);
  }
}

export const discoveryService = {
  // GET /api/discoveries (all or filtered by fort / status)
  async getDiscoveries(filter?: {
    fortId?: string;
    status?: DiscoveryStatus | 'ALL';
    type?: DiscoveryType;
  }): Promise<Discovery[]> {
    await new Promise((r) => setTimeout(r, 60));
    let items = getStoredDiscoveries();

    if (filter) {
      if (filter.fortId) {
        items = items.filter((d) => d.fortId === filter.fortId);
      }
      if (filter.status && filter.status !== 'ALL') {
        items = items.filter((d) => d.status === filter.status);
      }
      if (filter.type) {
        items = items.filter((d) => d.type === filter.type);
      }
    }
    return items;
  },

  // GET /api/discoveries/pending
  async getPendingDiscoveries(): Promise<Discovery[]> {
    return this.getDiscoveries({ status: 'PENDING' });
  },

  // POST /api/discoveries
  async submitDiscovery(payload: {
    fortId: string;
    fortName: string;
    type: DiscoveryType;
    title: string;
    description: string;
    photoUrl: string;
    coordinates: Coordinates;
    submittedBy: User;
  }): Promise<Discovery> {
    await new Promise((r) => setTimeout(r, 100));
    const newDiscovery: Discovery = {
      id: `disc-${Date.now()}`,
      ...payload,
      status: 'PENDING',
      createdAt: new Date().toISOString().split('T')[0],
      votesCount: 0
    };

    const currentList = getStoredDiscoveries();
    const updated = [newDiscovery, ...currentList];
    saveDiscoveries(updated);
    return newDiscovery;
  },

  // PUT /api/discoveries/:id/approve
  async approveDiscovery(discoveryId: string): Promise<Discovery> {
    await new Promise((r) => setTimeout(r, 80));
    const currentList = getStoredDiscoveries();
    const updated = currentList.map((d) =>
      d.id === discoveryId ? { ...d, status: 'APPROVED' as DiscoveryStatus } : d
    );
    saveDiscoveries(updated);
    const approved = updated.find((d) => d.id === discoveryId);
    if (!approved) throw new Error('Discovery not found');
    return approved;
  },

  // PUT /api/discoveries/:id/reject
  async rejectDiscovery(discoveryId: string, feedback?: string): Promise<Discovery> {
    await new Promise((r) => setTimeout(r, 80));
    const currentList = getStoredDiscoveries();
    const updated = currentList.map((d) =>
      d.id === discoveryId
        ? { ...d, status: 'REJECTED' as DiscoveryStatus, adminFeedback: feedback || 'Rejected by Admin review' }
        : d
    );
    saveDiscoveries(updated);
    const rejected = updated.find((d) => d.id === discoveryId);
    if (!rejected) throw new Error('Discovery not found');
    return rejected;
  }
};
