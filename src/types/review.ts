import { User } from './user';

export interface Review {
  id: string;
  fortId: string;
  user: User;
  rating: number; // 1 to 5
  trailCondition: 'Dry' | 'Muddy' | 'Rocky' | 'Slippery' | 'Optimal';
  crowdLevel: 'Low' | 'Moderate' | 'Heavy';
  comment: string;
  photos?: string[];
  createdAt: string;
  helpfulCount: number;
}
