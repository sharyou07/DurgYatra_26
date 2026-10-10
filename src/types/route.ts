import { Coordinates, DifficultyLevel } from './fort';

export interface Waypoint {
  id: string;
  name: string;
  type: 'BASE' | 'WATERFALL' | 'VIEWPOINT' | 'WATER_SOURCE' | 'TEMPLE' | 'CAVE' | 'DANGER_ZONE' | 'SUMMIT';
  coordinates: Coordinates;
  elevationM: number;
  description?: string;
  order: number;
}

export interface Route {
  id: string;
  fortId: string;
  name: string;
  difficulty: DifficultyLevel;
  distanceKm: number;
  elevationGainM: number;
  durationHours: string;
  startPoint: string;
  summitPoint: string;
  description: string;
  waypoints: Waypoint[];
  pathCoordinates: [number, number][]; // Lat, Lng coordinates for path
  isMainRoute?: boolean;
}
