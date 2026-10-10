import { User } from './user';

export interface Channel {
  id: string;
  name: string;
  description: string;
  icon: string;
  unreadCount?: number;
}

export interface ChatMessage {
  id: string;
  channelId: string;
  stateId: string;
  user: User;
  content: string;
  timestamp: string;
  attachments?: string[];
  replyTo?: {
    id: string;
    username: string;
    content: string;
  };
  reactions?: {
    emoji: string;
    count: number;
    users: string[]; // user ids
  }[];
}

export interface CommunityState {
  id: string;
  name: string;
  region: string;
  tag: string;
  coverImage: string;
  membersCount: number;
  onlineCount: number;
  featuredForts: string[];
  description: string;
  channels: Channel[];
}
