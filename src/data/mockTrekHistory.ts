import { CompletedTrek } from '../types';

export const mockTrekHistory: CompletedTrek[] = [
  {
    id: 'trek-h-1',
    userId: 'user-sharyou',
    fortId: 'fort-rajgad',
    fortName: 'Rajgad Fort',
    district: 'Pune',
    routeName: 'Main Route via Gunjavane (Chor Darwaza)',
    coverImage: 'https://images.unsplash.com/photo-1626014903708-309489569766?w=800&auto=format&fit=crop&q=80',
    date: '28 Aug 2024',
    stats: {
      distanceKm: 8.2,
      elevationGainM: 640,
      currentAltitudeM: 1376,
      durationSeconds: 13200, // 3h 40m
      steps: 11200,
      currentSpeedKmh: 0,
      avgSpeedKmh: 2.24,
      paceMinKm: '26:50',
      caloriesBurned: 780
    },
    photos: [
      'https://images.unsplash.com/photo-1626014903708-309489569766?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1596178065887-1198b6148b2b?w=800&auto=format&fit=crop&q=80'
    ],
    caption: 'Glorious morning ascent to Balekilla citadel. Unmatched clouds and views over Sahyadri ridges.'
  },
  {
    id: 'trek-h-2',
    userId: 'user-sharyou',
    fortId: 'fort-harishchandragad',
    fortName: 'Harishchandragad',
    district: 'Ahmednagar',
    routeName: 'Khireshwar via Tolar Khind',
    coverImage: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800&auto=format&fit=crop&q=80',
    date: '14 Aug 2024',
    stats: {
      distanceKm: 9.4,
      elevationGainM: 780,
      currentAltitudeM: 1424,
      durationSeconds: 16800, // 4h 40m
      steps: 13900,
      avgSpeedKmh: 2.01,
      currentSpeedKmh: 0,
      paceMinKm: '29:50',
      caloriesBurned: 940
    },
    photos: [
      'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800&auto=format&fit=crop&q=80'
    ],
    caption: 'Reverse waterfall phenomenon at Konkan Kada. Unforgettable fog and wind intensity.'
  },
  {
    id: 'trek-h-3',
    userId: 'user-sharyou',
    fortId: 'fort-sinhagad',
    fortName: 'Sinhagad Fort',
    district: 'Pune',
    routeName: 'Kalyan Darwaza Trek Route',
    coverImage: 'https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?w=800&auto=format&fit=crop&q=80',
    date: '02 Aug 2024',
    stats: {
      distanceKm: 4.2,
      elevationGainM: 450,
      currentAltitudeM: 1312,
      durationSeconds: 7200, // 2h 00m
      steps: 6200,
      avgSpeedKmh: 2.1,
      currentSpeedKmh: 0,
      paceMinKm: '28:30',
      caloriesBurned: 420
    },
    photos: [
      'https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?w=800&auto=format&fit=crop&q=80'
    ],
    caption: 'Classic weekend dawn scramble with friends!'
  }
];
