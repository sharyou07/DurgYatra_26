import { ActiveTrekSession, TrekStats, CompletedTrek } from '../types';
import { mockForts, mockRoutes } from '../data';

const STORAGE_SESSION_KEY = 'durgyatra_active_trek';

export const trekService = {
  // POST /api/treks/start
  async startTrek(fortId: string, routeId: string): Promise<ActiveTrekSession> {
    const fort = mockForts.find((f) => f.id === fortId) || mockForts[0];
    const route = mockRoutes.find((r) => r.id === routeId) || mockRoutes[0];

    const initialSession: ActiveTrekSession = {
      id: `trek-${Date.now()}`,
      fortId: fort.id,
      fortName: fort.name,
      routeId: route.id,
      routeName: route.name,
      startTime: Date.now(),
      isPaused: false,
      pausedDurationSeconds: 0,
      stats: {
        distanceKm: 0.1,
        elevationGainM: 15,
        currentAltitudeM: route.waypoints[0]?.elevationM || 740,
        durationSeconds: 0,
        steps: 120,
        currentSpeedKmh: 4.2,
        avgSpeedKmh: 4.2,
        paceMinKm: '14:15',
        caloriesBurned: 18
      },
      breadcrumbs: [
        {
          lat: route.waypoints[0]?.coordinates.lat || fort.coordinates.lat - 0.01,
          lng: route.waypoints[0]?.coordinates.lng || fort.coordinates.lng - 0.01,
          elevationM: route.waypoints[0]?.elevationM || 740,
          timestamp: Date.now(),
          speedKmh: 4.2
        }
      ]
    };

    localStorage.setItem(STORAGE_SESSION_KEY, JSON.stringify(initialSession));
    return initialSession;
  },

  getActiveSession(): ActiveTrekSession | null {
    try {
      const data = localStorage.getItem(STORAGE_SESSION_KEY);
      if (data) return JSON.parse(data);
    } catch (e) {
      console.error('Error fetching active trek session', e);
    }
    return null;
  },

  saveActiveSession(session: ActiveTrekSession | null) {
    if (!session) {
      localStorage.removeItem(STORAGE_SESSION_KEY);
    } else {
      localStorage.setItem(STORAGE_SESSION_KEY, JSON.stringify(session));
    }
  },

  // POST /api/treks/:id/finish
  async finishTrek(session: ActiveTrekSession, photos: string[] = [], caption: string = ''): Promise<CompletedTrek> {
    const completed: CompletedTrek = {
      id: session.id,
      userId: 'user-sharyou',
      fortId: session.fortId,
      fortName: session.fortName,
      district: 'Pune',
      routeName: session.routeName,
      coverImage: photos[0] || 'https://images.unsplash.com/photo-1626014903708-309489569766?w=800&auto=format&fit=crop&q=80',
      date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
      stats: session.stats,
      photos,
      caption
    };

    this.saveActiveSession(null);
    return completed;
  }
};
