import { Fort, Route, DifficultyLevel } from '../types';
import { mockForts, mockRoutes } from '../data';

export const fortService = {
  // GET /api/forts
  async getForts(filter?: {
    difficulty?: DifficultyLevel | 'All';
    district?: string;
    state?: string;
    searchQuery?: string;
    maxAltitude?: number;
  }): Promise<Fort[]> {
    // Simulate slight network latency for realistic feel
    await new Promise((r) => setTimeout(r, 80));

    let forts = [...mockForts];

    if (filter) {
      if (filter.searchQuery && filter.searchQuery.trim() !== '') {
        const q = filter.searchQuery.toLowerCase().trim();
        forts = forts.filter(
          (f) =>
            f.name.toLowerCase().includes(q) ||
            f.district.toLowerCase().includes(q) ||
            f.state.toLowerCase().includes(q) ||
            f.popularFeatures.some((feat) => feat.toLowerCase().includes(q)) ||
            f.marathiName.toLowerCase().includes(q)
        );
      }

      if (filter.difficulty && filter.difficulty !== 'All') {
        forts = forts.filter((f) => f.difficulty === filter.difficulty);
      }

      if (filter.district) {
        forts = forts.filter((f) => f.district.toLowerCase() === filter.district?.toLowerCase());
      }

      if (filter.state && filter.state !== 'All') {
        forts = forts.filter((f) => f.state.toLowerCase() === filter.state?.toLowerCase());
      }
    }

    return forts;
  },

  // GET /api/forts/:id
  async getFortById(id: string): Promise<Fort | null> {
    await new Promise((r) => setTimeout(r, 60));
    const fort = mockForts.find((f) => f.id === id);
    return fort || null;
  },

  // GET /api/forts/:id/routes
  async getRoutesByFortId(fortId: string): Promise<Route[]> {
    await new Promise((r) => setTimeout(r, 60));
    return mockRoutes.filter((route) => route.fortId === fortId);
  },

  // GET /api/routes/:id
  async getRouteById(routeId: string): Promise<Route | null> {
    await new Promise((r) => setTimeout(r, 50));
    const route = mockRoutes.find((r) => r.id === routeId);
    return route || null;
  }
};
