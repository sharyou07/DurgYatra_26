import { Review } from '../types';
import { mockUsers } from './mockUsers';

export const mockReviews: Review[] = [
  {
    id: 'rev-1',
    fortId: 'fort-rajgad',
    user: mockUsers[0], // Sharyou Kulkarni (User)
    rating: 5,
    trailCondition: 'Optimal',
    crowdLevel: 'Moderate',
    comment: 'Took the 06:15 AM ST bus from Swargate to Gunjavane. The rock patch before Chor Darwaza now has fresh, sturdy steel cables installed by the local Sahyadri conservation team. Reached Padmavati temple in 2h 45m. Water at Padmavati cistern is cold and clean.',
    createdAt: '3 days ago',
    helpfulCount: 24
  },
  {
    id: 'rev-2',
    fortId: 'fort-rajgad',
    user: mockUsers[1], // Sharyou Kulkarni (Fort Admin)
    rating: 5,
    trailCondition: 'Dry',
    crowdLevel: 'Heavy',
    comment: 'Ascended via Pali route for sector survey. Wide stone-stepped path suitable for carrying equipment and family ascents. Checked water potability at Padmavati cistern—passed filtration standards.',
    createdAt: '1 week ago',
    helpfulCount: 18
  },
  {
    id: 'rev-3',
    fortId: 'fort-harishchandragad',
    user: mockUsers[2], // Sharyou Kulkarni (Super Admin)
    rating: 5,
    trailCondition: 'Slippery',
    crowdLevel: 'Moderate',
    comment: 'Conducted field assessment of Khireshwar route via Tolar Khind. Rock patch iron railings are intact. Cloud inversion at Konkan Kada around 17:00 exhibited vivid circular rainbow optics (Brocken Spectre).',
    createdAt: '4 days ago',
    helpfulCount: 39
  },
  {
    id: 'rev-4',
    fortId: 'fort-sinhagad',
    user: mockUsers[0], // Sharyou Kulkarni (User)
    rating: 5,
    trailCondition: 'Optimal',
    crowdLevel: 'Heavy',
    comment: 'Early morning 05:45 AM ascent from Donje base. Trail was clean with cool breeze throughout. Summited in 1h 20m and stopped at Tanaji Katta for piping hot Pitla Bhakri and fresh earthen-pot Matka Dahi.',
    createdAt: '5 days ago',
    helpfulCount: 15
  }
];
