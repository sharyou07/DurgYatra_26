import { CommunityState, ChatMessage } from '../types';
import { mockUsers } from './mockUsers';

export const mockCommunityStates: CommunityState[] = [
  {
    id: 'state-mh',
    name: 'Maharashtra',
    region: 'Sahyadri & Western Ghats',
    tag: 'MH',
    coverImage: 'https://images.unsplash.com/photo-1626014903708-309489569766?w=800&auto=format&fit=crop&q=80',
    membersCount: 14280,
    onlineCount: 324,
    featuredForts: ['Rajgad', 'Harishchandragad', 'Torna', 'Sinhagad', 'Raigad'],
    description: 'The heart of Maratha heritage, ancient hill fortresses, Konkan sea forts, and thrilling Sahyadri mountain traverses.',
    channels: [
      { id: 'ch-general', name: 'General Trekking', description: 'General trail notes, route conditions & updates', icon: '💬' },
      { id: 'ch-help', name: 'Trail Safety & Guides', description: 'Route safety, water sources & GPS tracks', icon: '🧭' },
      { id: 'ch-food', name: 'Village Stays & Food', description: 'Base village homestays & local contacts', icon: '🍲' },
      { id: 'ch-meetups', name: 'Weekend Carpooling', description: 'Carpooling and expedition planning from Pune/Mumbai', icon: '🎒' },
      { id: 'ch-gear', name: 'Gear Reviews', description: 'Boots, rucksacks, rope gear & monsoon essentials', icon: '⛺' }
    ]
  },
  {
    id: 'state-ka',
    name: 'Karnataka',
    region: 'Western Ghats & Deccan',
    tag: 'KA',
    coverImage: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800&auto=format&fit=crop&q=80',
    membersCount: 8940,
    onlineCount: 180,
    featuredForts: ['Madhugiri', 'Kavaledurga', 'Chitradurga', 'Kumara Parvatha'],
    description: 'Misty shola forests, monolithic granite monoliths, and historic Vijayanagara bastions.',
    channels: [
      { id: 'ch-ka-gen', name: 'General Karnataka', description: 'Trekking Karnataka peaks and forts', icon: '💬' },
      { id: 'ch-ka-help', name: 'Permits & Forest Guides', description: 'KFD online booking & safety alerts', icon: '📋' }
    ]
  },
  {
    id: 'state-tn',
    name: 'Tamil Nadu',
    region: 'Nilgiris & Eastern Ghats',
    tag: 'TN',
    coverImage: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&auto=format&fit=crop&q=80',
    membersCount: 5410,
    onlineCount: 94,
    featuredForts: ['Gingee Fort', 'Dindigul Rock Fort', 'Vellore Fort'],
    description: 'The impregnable Troy of the East at Gingee, high Nilgiri peaks, and sacred mountain paths.',
    channels: [
      { id: 'ch-tn-gen', name: 'General Tamil Nadu', description: 'Forts & Nilgiris trekking group', icon: '💬' }
    ]
  },
  {
    id: 'state-rj',
    name: 'Rajasthan',
    region: 'Aravalli Range & Thar',
    tag: 'RJ',
    coverImage: 'https://images.unsplash.com/photo-1596178065887-1198b6148b2b?w=800&auto=format&fit=crop&q=80',
    membersCount: 6820,
    onlineCount: 112,
    featuredForts: ['Kumbhalgarh', 'Chittorgarh', 'Mehrangarh', 'Ranthambore'],
    description: 'The Great Wall of India at Kumbhalgarh, towering citadel walls, and desert hill fortresses.',
    channels: [
      { id: 'ch-rj-gen', name: 'General Rajasthan', description: 'Aravalli ridge hikes & desert forts', icon: '💬' }
    ]
  },
  {
    id: 'state-uk',
    name: 'Uttarakhand',
    region: 'Garhwal & Kumaon Himalayas',
    tag: 'UK',
    coverImage: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&auto=format&fit=crop&q=80',
    membersCount: 11200,
    onlineCount: 260,
    featuredForts: ['Pithoragarh Fort', 'Lal Mandi Fort', 'Chaukhutia Forts'],
    description: 'High Himalayan passes, alpine bugyals, snow ridges, and historic Katyuri garrisons.',
    channels: [
      { id: 'ch-uk-gen', name: 'General Himalayas', description: 'High altitude treks and permits', icon: '🏔️' }
    ]
  }
];

export const mockChatMessages: ChatMessage[] = [
  {
    id: 'msg-1',
    channelId: 'ch-general',
    stateId: 'state-mh',
    user: mockUsers[0], // Sharyou Kulkarni (User)
    content: 'Ascending Rajgad via Gunjavane trail tomorrow morning. Verified the water cistern near Padmavati temple is active and potable.',
    timestamp: '10:14 AM',
    reactions: [{ emoji: '🚩', count: 6, users: ['user-sharyou-fortadmin', 'user-sharyou-superadmin'] }]
  },
  {
    id: 'msg-2',
    channelId: 'ch-general',
    stateId: 'state-mh',
    user: mockUsers[1], // Sharyou Kulkarni (Fort Admin)
    content: 'Official Ranger advisory: Padmavati temple cistern (Rajgad) and Mengai temple tank (Torna) have clean, cold potable water. Note: dense fog sets in after 16:30 along Zunjar Machi ridge.',
    timestamp: '10:25 AM',
    reactions: [{ emoji: '🙏', count: 12, users: ['user-sharyou', 'user-sharyou-superadmin'] }]
  },
  {
    id: 'msg-3',
    channelId: 'ch-general',
    stateId: 'state-mh',
    user: mockUsers[2], // Sharyou Kulkarni (Super Admin)
    content: 'Notice from Heritage Council: Trail registration is open for all Western Ghats winter expeditions. Remember to carry your trash down and preserve the stone bastions.',
    timestamp: '10:32 AM',
    reactions: [{ emoji: '💧', count: 8, users: ['user-sharyou', 'user-sharyou-fortadmin'] }]
  },
  {
    id: 'msg-4',
    channelId: 'ch-help',
    stateId: 'state-mh',
    user: mockUsers[0], // Sharyou Kulkarni (User)
    content: 'Can someone advise if Nalichi Vat route up Harishchandragad is safe for solo hiking currently?',
    timestamp: 'Yesterday at 4:10 PM'
  },
  {
    id: 'msg-5',
    channelId: 'ch-help',
    stateId: 'state-mh',
    user: mockUsers[1], // Sharyou Kulkarni (Fort Admin)
    content: 'Strictly NO for solo attempts. Nalichi Vat features 7 vertical rock gullies. Always hike with a certified mountaineering leader, helmet, and technical rope protection.',
    timestamp: 'Yesterday at 4:35 PM'
  }
];
