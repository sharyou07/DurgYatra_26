import { User } from './user';
import { Fort } from './fort';
import { TrekStats } from './trek';

export interface Comment {
  id: string;
  user: User;
  content: string;
  createdAt: string;
  likesCount?: number;
}

export interface Post {
  id: string;
  user: User;
  fort: Pick<Fort, 'id' | 'name' | 'district' | 'state'>;
  trekStats: {
    distanceKm: number;
    elevationGainM: number;
    duration: string;
    steps: number;
    routeName?: string;
  };
  photos: string[];
  caption: string;
  likesCount: number;
  commentsCount: number;
  isLiked: boolean;
  createdAt: string;
  comments: Comment[];
  locationTag?: string;
}
