import { Coordinates } from './fort';
import { User } from './user';

export type DiscoveryType = 'WATERFALL' | 'ALTERNATE_PATH' | 'VIEWPOINT' | 'WATER_SOURCE' | 'DANGER_ZONE';
export type DiscoveryStatus = 'PENDING' | 'APPROVED' | 'REJECTED';

export interface Discovery {
  id: string;
  fortId: string;
  fortName: string;
  type: DiscoveryType;
  title: string;
  description: string;
  photoUrl: string;
  coordinates: Coordinates;
  submittedBy: User;
  status: DiscoveryStatus;
  createdAt: string;
  adminFeedback?: string;
  votesCount?: number;
}
