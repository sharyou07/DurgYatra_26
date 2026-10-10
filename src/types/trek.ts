import { Coordinates } from './fort';

export interface BreadcrumbPoint {
  lat: number;
  lng: number;
  elevationM: number;
  timestamp: number;
  speedKmh: number;
}

export interface TrekStats {
  distanceKm: number;
  elevationGainM: number;
  currentAltitudeM: number;
  durationSeconds: number;
  steps: number;
  currentSpeedKmh: number;
  avgSpeedKmh: number;
  paceMinKm: string;
  caloriesBurned: number;
}

export interface ActiveTrekSession {
  id: string;
  fortId: string;
  fortName: string;
  routeId: string;
  routeName: string;
  startTime: number;
  isPaused: boolean;
  pausedDurationSeconds: number;
  stats: TrekStats;
  breadcrumbs: BreadcrumbPoint[];
}

export interface CompletedTrek {
  id: string;
  userId: string;
  fortId: string;
  fortName: string;
  district: string;
  routeName: string;
  coverImage: string;
  date: string;
  stats: TrekStats;
  photos: string[];
  caption: string;
}
