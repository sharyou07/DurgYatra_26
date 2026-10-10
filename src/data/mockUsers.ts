import { User } from '../types';

export const mockUsers: User[] = [
  {
    id: 'user-sharyou',
    username: 'sharyou.kulkarni',
    name: 'Sharyou Kulkarni',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80',
    role: 'USER',
    state: 'Maharashtra',
    bio: 'Sahyadri Bhatkanti Explorer · 18 Fort Summits · Grade III Sahyadri Mountaineer · Pune Chapter 🚩',
    badgesCount: 9,
    totalDistanceKm: 128.4,
    totalElevationM: 8420,
    totalTreksCount: 18,
    followersCount: 1240,
    followingCount: 382,
    joinedDate: 'Joined March 2024',
    isVerified: true
  },
  {
    id: 'user-sharyou-fortadmin',
    username: 'sharyou.fortadmin',
    name: 'Sharyou Kulkarni',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80',
    role: 'FORT_ADMIN',
    state: 'Maharashtra',
    bio: 'Fort Administrator & Range Officer · Western Ghats Fort Protection & Safety Cell · Rajgad-Torna Sector',
    badgesCount: 14,
    totalDistanceKm: 412.0,
    totalElevationM: 28900,
    totalTreksCount: 76,
    followersCount: 4200,
    followingCount: 120,
    joinedDate: 'Joined January 2023',
    isVerified: true
  },
  {
    id: 'user-sharyou-superadmin',
    username: 'sharyou.superadmin',
    name: 'Sharyou Kulkarni',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400&auto=format&fit=crop&q=80',
    role: 'SUPER_ADMIN',
    state: 'Maharashtra',
    bio: 'State Directorate of Archaeology & Fort Conservation Trail Registry HQ · Super Administrator',
    badgesCount: 20,
    totalDistanceKm: 980.5,
    totalElevationM: 64200,
    totalTreksCount: 154,
    followersCount: 18900,
    followingCount: 45,
    joinedDate: 'Joined August 2022',
    isVerified: true
  }
];

export const currentUser = mockUsers[0];
