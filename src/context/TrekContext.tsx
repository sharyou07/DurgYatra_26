import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { ActiveTrekSession, CompletedTrek } from '../types';
import { trekService } from '../services/trekService';

interface TrekContextType {
  activeSession: ActiveTrekSession | null;
  isTracking: boolean;
  isPaused: boolean;
  startTrek: (fortId: string, routeId: string) => Promise<ActiveTrekSession>;
  pauseTrek: () => void;
  resumeTrek: () => void;
  finishTrek: (photos?: string[], caption?: string) => Promise<CompletedTrek | null>;
  addWaypointMarker: (name: string, type: 'VIEWPOINT' | 'WATER_SOURCE' | 'DANGER_ZONE') => void;
  lastCompletedTrek: CompletedTrek | null;
}

const TrekContext = createContext<TrekContextType | undefined>(undefined);

export const TrekProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeSession, setActiveSession] = useState<ActiveTrekSession | null>(() =>
    trekService.getActiveSession()
  );
  const [lastCompletedTrek, setLastCompletedTrek] = useState<CompletedTrek | null>(null);
  const timerRef = useRef<any>(null);

  // Synchronize session to localStorage
  useEffect(() => {
    trekService.saveActiveSession(activeSession);
  }, [activeSession]);

  // Live simulation ticker
  useEffect(() => {
    if (activeSession && !activeSession.isPaused) {
      timerRef.current = setInterval(() => {
        setActiveSession((prev) => {
          if (!prev || prev.isPaused) return prev;

          const durationSeconds = prev.stats.durationSeconds + 1;
          // Simulate realistic trail metrics incrementing every 2 seconds
          const distanceKm = +(prev.stats.distanceKm + 0.0018).toFixed(3);
          const steps = prev.stats.steps + Math.floor(Math.random() * 3 + 2);
          const elevationGainM = prev.stats.elevationGainM + (Math.random() > 0.6 ? 1 : 0);
          const currentAltitudeM = prev.stats.currentAltitudeM + (Math.random() > 0.7 ? 1 : 0);
          const currentSpeedKmh = +(4.0 + (Math.random() * 0.8 - 0.4)).toFixed(1);
          const avgSpeedKmh = +((distanceKm / (durationSeconds / 3600)) || 4.2).toFixed(2);
          const caloriesBurned = Math.floor(distanceKm * 65);

          // Format pace: min:sec per km
          const paceSeconds = Math.floor(3600 / (currentSpeedKmh || 4.0));
          const paceMins = Math.floor(paceSeconds / 60);
          const paceSecs = paceSeconds % 60;
          const paceMinKm = `${paceMins}:${paceSecs < 10 ? '0' : ''}${paceSecs}`;

          // Add simulated breadcrumb every 10 seconds
          let breadcrumbs = prev.breadcrumbs;
          if (durationSeconds % 8 === 0 && breadcrumbs.length > 0) {
            const lastPoint = breadcrumbs[breadcrumbs.length - 1];
            const newPoint = {
              lat: +(lastPoint.lat + (Math.random() * 0.0003 - 0.0001)).toFixed(6),
              lng: +(lastPoint.lng + (Math.random() * 0.0003 - 0.0001)).toFixed(6),
              elevationM: currentAltitudeM,
              timestamp: Date.now(),
              speedKmh: currentSpeedKmh
            };
            breadcrumbs = [...breadcrumbs, newPoint];
          }

          return {
            ...prev,
            stats: {
              ...prev.stats,
              durationSeconds,
              distanceKm,
              steps,
              elevationGainM,
              currentAltitudeM,
              currentSpeedKmh,
              avgSpeedKmh,
              paceMinKm,
              caloriesBurned
            },
            breadcrumbs
          };
        });
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [activeSession?.isPaused, activeSession?.id]);

  const startTrek = async (fortId: string, routeId: string) => {
    const session = await trekService.startTrek(fortId, routeId);
    setActiveSession(session);
    return session;
  };

  const pauseTrek = () => {
    setActiveSession((prev) => (prev ? { ...prev, isPaused: true } : null));
  };

  const resumeTrek = () => {
    setActiveSession((prev) => (prev ? { ...prev, isPaused: false } : null));
  };

  const addWaypointMarker = (name: string, type: 'VIEWPOINT' | 'WATER_SOURCE' | 'DANGER_ZONE') => {
    console.log(`Waypoint added: ${name} (${type})`);
  };

  const finishTrek = async (photos: string[] = [], caption: string = '') => {
    if (!activeSession) return null;
    const completed = await trekService.finishTrek(activeSession, photos, caption);
    setLastCompletedTrek(completed);
    setActiveSession(null);
    return completed;
  };

  return (
    <TrekContext.Provider
      value={{
        activeSession,
        isTracking: !!activeSession,
        isPaused: !!activeSession?.isPaused,
        startTrek,
        pauseTrek,
        resumeTrek,
        finishTrek,
        addWaypointMarker,
        lastCompletedTrek
      }}
    >
      {children}
    </TrekContext.Provider>
  );
};

export const useTrek = () => {
  const context = useContext(TrekContext);
  if (!context) {
    throw new Error('useTrek must be used within TrekProvider');
  }
  return context;
};
