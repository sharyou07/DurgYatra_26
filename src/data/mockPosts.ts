import { Post } from '../types';
import { mockUsers } from './mockUsers';

export const mockPosts: Post[] = [
  {
    id: 'post-1',
    user: mockUsers[0], // Sharyou Kulkarni (User)
    fort: {
      id: 'fort-rajgad',
      name: 'Rajgad Fort',
      district: 'Pune',
      state: 'Maharashtra'
    },
    trekStats: {
      distanceKm: 7.8,
      elevationGainM: 620,
      duration: '3h 45m',
      steps: 11200,
      routeName: 'Main Route via Gunjavane (Chor Darwaza)'
    },
    photos: [
      'https://images.unsplash.com/photo-1626014903708-309489569766?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1596178065887-1198b6148b2b?w=1200&auto=format&fit=crop&q=80'
    ],
    caption: 'Dawn ascent to Balekilla citadel. The rock patch through Chor Darwaza is in solid condition with strong steel cables secured by the local conservation committee. 🚩⛰️ #Rajgad #SahyadriBhatkanti #DurgYatra',
    likesCount: 148,
    commentsCount: 2,
    isLiked: true,
    createdAt: '2 hours ago',
    locationTag: 'Rajgad Fort, Balekilla Citadel (1,376 m)',
    comments: [
      {
        id: 'c1',
        user: mockUsers[1], // Sharyou Kulkarni (Fort Admin)
        content: 'Trail inspection confirmed. Steel cables along Chor Darwaza were re-torqued and verified this Tuesday.',
        createdAt: '1 hour ago'
      },
      {
        id: 'c2',
        user: mockUsers[2], // Sharyou Kulkarni (Super Admin)
        content: 'Official registration logged for Balekilla sector trail. Excellent ascent pace!',
        createdAt: '30 mins ago'
      }
    ]
  },
  {
    id: 'post-2',
    user: mockUsers[1], // Sharyou Kulkarni (Fort Admin)
    fort: {
      id: 'fort-harishchandragad',
      name: 'Harishchandragad',
      district: 'Ahmednagar',
      state: 'Maharashtra'
    },
    trekStats: {
      distanceKm: 8.9,
      elevationGainM: 720,
      duration: '4h 30m',
      steps: 13800,
      routeName: 'Khireshwar via Tolar Khind'
    },
    photos: [
      'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1200&auto=format&fit=crop&q=80'
    ],
    caption: 'Ranger Trail Inspection: Standing atop the 1,800-foot crescent vertical drop of Konkan Kada. Valley updrafts create strong reverse waterfall mist. Trekkers advised to maintain 5m safety margin from rim. 🌧️🌊 #KonkanKada #Harishchandragad #RangerDesk',
    likesCount: 232,
    commentsCount: 1,
    isLiked: false,
    createdAt: '5 hours ago',
    locationTag: 'Konkan Kada Overhang (1,424 m)',
    comments: [
      {
        id: 'c3',
        user: mockUsers[0], // Sharyou Kulkarni (User)
        content: 'Water at Kedareshwar cave spring is flowing cold and clean as well.',
        createdAt: '3 hours ago'
      }
    ]
  },
  {
    id: 'post-3',
    user: mockUsers[0], // Sharyou Kulkarni (User)
    fort: {
      id: 'fort-torna',
      name: 'Torna Fort (Prachandagad)',
      district: 'Pune',
      state: 'Maharashtra'
    },
    trekStats: {
      distanceKm: 8.5,
      elevationGainM: 840,
      duration: '4h 30m',
      steps: 12400,
      routeName: 'Velhe Ridge Direct Ascent'
    },
    photos: [
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&auto=format&fit=crop&q=80'
    ],
    caption: 'Strenuous climb up to Zunjar Machi today! Torna never fails to test mountain endurance. Started at 06:00 AM from Velhe base to beat the afternoon fog. 🥾⛰️',
    likesCount: 95,
    commentsCount: 0,
    isLiked: false,
    createdAt: '1 day ago',
    locationTag: 'Torna — Zunjar Machi (1,403 m)',
    comments: []
  },
  {
    id: 'post-4',
    user: mockUsers[2], // Sharyou Kulkarni (Super Admin)
    fort: {
      id: 'fort-sinhagad',
      name: 'Sinhagad Fort',
      district: 'Pune',
      state: 'Maharashtra'
    },
    trekStats: {
      distanceKm: 4.2,
      elevationGainM: 450,
      duration: '1h 55m',
      steps: 6400,
      routeName: 'Kalyan Darwaza Trail'
    },
    photos: [
      'https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?w=1200&auto=format&fit=crop&q=80'
    ],
    caption: 'Council Heritage Assessment: Reviewing stone masonry conservation at Kalyan Darwaza gateway. Historic stepped bastions in excellent preservation state. 🍲🌱 #HeritageCouncil #Sinhagad #SahyadriConservation',
    likesCount: 180,
    commentsCount: 0,
    isLiked: true,
    createdAt: '2 days ago',
    locationTag: 'Sinhagad Fort Top (1,312 m)',
    comments: []
  }
];
