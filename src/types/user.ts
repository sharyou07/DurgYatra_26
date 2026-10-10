export type UserRole = 'USER' | 'FORT_ADMIN' | 'SUPER_ADMIN';

export interface User {
  id: string;
  username: string;
  name: string;
  firstName?: string;
  surname?: string;
  phoneNumber?: string;
  city?: string;
  experienceLevel?: string;
  emergencyContact?: string;
  password?: string;
  avatar: string;
  role: UserRole;
  state: string;
  bio: string;
  badgesCount: number;
  totalDistanceKm: number;
  totalElevationM: number;
  totalTreksCount: number;
  followersCount: number;
  followingCount: number;
  joinedDate: string;
  isVerified?: boolean;
  isNewUser?: boolean;
}

