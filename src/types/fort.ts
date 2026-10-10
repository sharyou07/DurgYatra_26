export type DifficultyLevel = 'Easy' | 'Moderate' | 'Hard' | 'Extreme';

export interface Coordinates {
  lat: number;
  lng: number;
}

export interface Fort {
  id: string;
  name: string;
  marathiName: string;
  district: string;
  state: string;
  coordinates: Coordinates;
  altitudeM: number;
  difficulty: DifficultyLevel;
  distanceKm: number;
  estimatedTime: string;
  coverImage: string;
  gallery: string[];
  rating: number;
  reviewCount: number;
  history: string;
  description: string;
  bestSeason: string;
  tips: string[];
  safetyInfo: string[];
  routeIds: string[];
  popularFeatures: string[];
  baseVillage: string;
  isPopular?: boolean;
}
