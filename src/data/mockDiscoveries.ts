import { Discovery } from '../types';
import { mockUsers } from './mockUsers';

export const mockDiscoveries: Discovery[] = [
  {
    id: 'disc-1',
    fortId: 'fort-rajgad',
    fortName: 'Rajgad Fort',
    type: 'WATERFALL',
    title: 'Gunjavane Stream Waterfall Cascade',
    description: 'Pristine 40-ft waterfall 15 mins off the main Gunjavane trail before the Chor Darwaza rock traverse. Clean natural water pool.',
    photoUrl: 'https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=800&auto=format&fit=crop&q=80',
    coordinates: { lat: 18.2542, lng: 73.6838 },
    submittedBy: mockUsers[0], // Sharyou Kulkarni (User)
    status: 'APPROVED',
    createdAt: '2026-08-20',
    votesCount: 42
  },
  {
    id: 'disc-2',
    fortId: 'fort-rajgad',
    fortName: 'Rajgad Fort',
    type: 'VIEWPOINT',
    title: 'Suvela Machi Sunset Ridge Point',
    description: 'Natural rock ridge past the Nedhe rock-hole where the sun sets behind Torna Fort and the backwaters of Bhatghar dam.',
    photoUrl: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800&auto=format&fit=crop&q=80',
    coordinates: { lat: 18.2438, lng: 73.6965 },
    submittedBy: mockUsers[0], // Sharyou Kulkarni (User)
    status: 'APPROVED',
    createdAt: '2026-08-24',
    votesCount: 56
  },
  {
    id: 'disc-3',
    fortId: 'fort-rajgad',
    fortName: 'Rajgad Fort',
    type: 'WATER_SOURCE',
    title: 'Padmavati North Rock Cistern',
    description: 'Perennial natural rock-filtered potable spring inside the secondary cavern near Padmavati lake. Safe, cold drinking water.',
    photoUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&auto=format&fit=crop&q=80',
    coordinates: { lat: 18.2465, lng: 73.6830 },
    submittedBy: mockUsers[1], // Sharyou Kulkarni (Fort Admin)
    status: 'APPROVED',
    createdAt: '2026-08-25',
    votesCount: 31
  },
  {
    id: 'disc-4',
    fortId: 'fort-harishchandragad',
    fortName: 'Harishchandragad',
    type: 'VIEWPOINT',
    title: 'Taramati Peak Dawn Panorama',
    description: '1,429 m vantage summit providing 360-degree views of Ajoba hill, Ghanchakkar, and the Alang-Madan-Kulang massif.',
    photoUrl: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800&auto=format&fit=crop&q=80',
    coordinates: { lat: 19.3835, lng: 73.7710 },
    submittedBy: mockUsers[2], // Sharyou Kulkarni (Super Admin)
    status: 'APPROVED',
    createdAt: '2026-08-22',
    votesCount: 88
  },
  {
    id: 'disc-5',
    fortId: 'fort-harishchandragad',
    fortName: 'Harishchandragad',
    type: 'DANGER_ZONE',
    title: 'Loose Scree on Upper Tolar Khind',
    description: 'Recent rock weathering has loosened scree just before the plateau. Trekkers should maintain three points of contact on iron railings.',
    photoUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&auto=format&fit=crop&q=80',
    coordinates: { lat: 19.3832, lng: 73.7842 },
    submittedBy: mockUsers[1], // Sharyou Kulkarni (Fort Admin)
    status: 'APPROVED',
    createdAt: '2026-08-26',
    votesCount: 64
  },
  // --- PENDING DISCOVERIES FOR RANGER REVIEW ---
  {
    id: 'disc-6',
    fortId: 'fort-rajgad',
    fortName: 'Rajgad Fort',
    type: 'ALTERNATE_PATH',
    title: 'Bhor Forest Direct Ridge Path',
    description: 'Unmarked forest trail avoiding the heavy weekend rush near Gunjavane. Connects to Sanjivani Machi from the southern flank.',
    photoUrl: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=800&auto=format&fit=crop&q=80',
    coordinates: { lat: 18.2395, lng: 73.6760 },
    submittedBy: mockUsers[0], // Sharyou Kulkarni (User)
    status: 'PENDING',
    createdAt: '2026-08-29',
    votesCount: 0
  },
  {
    id: 'disc-7',
    fortId: 'fort-sinhagad',
    fortName: 'Sinhagad Fort',
    type: 'WATERFALL',
    title: 'Donje Monsoonal Plunge Pool',
    description: 'Natural mountain stream plunge pool halfway up the Kalyan route nestled among ferns.',
    photoUrl: 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=800&auto=format&fit=crop&q=80',
    coordinates: { lat: 18.3690, lng: 73.7548 },
    submittedBy: mockUsers[0], // Sharyou Kulkarni (User)
    status: 'PENDING',
    createdAt: '2026-08-30',
    votesCount: 0
  },
  {
    id: 'disc-8',
    fortId: 'fort-torna',
    fortName: 'Torna Fort (Prachandagad)',
    type: 'DANGER_ZONE',
    title: 'Worn Chain Anchor near Bini Darwaza',
    description: 'The second chain anchor on the exposed ridge traverse requires re-securing. Trekkers should exercise caution.',
    photoUrl: 'https://images.unsplash.com/photo-1508873696983-2df5293cb32f?w=800&auto=format&fit=crop&q=80',
    coordinates: { lat: 18.2770, lng: 73.6200 },
    submittedBy: mockUsers[0], // Sharyou Kulkarni (User)
    status: 'PENDING',
    createdAt: '2026-08-31',
    votesCount: 0
  },
  {
    id: 'disc-9',
    fortId: 'fort-lohagad',
    fortName: 'Lohagad Fort',
    type: 'WATER_SOURCE',
    title: 'Potable Water Cistern Behind Ganesh Gate',
    description: 'Rock-carved tank with clean potable water during post-monsoon and winter seasons located behind the second bastion.',
    photoUrl: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&auto=format&fit=crop&q=80',
    coordinates: { lat: 18.6975, lng: 73.4805 },
    submittedBy: mockUsers[1], // Sharyou Kulkarni (Fort Admin)
    status: 'PENDING',
    createdAt: '2026-08-31',
    votesCount: 0
  }
];
