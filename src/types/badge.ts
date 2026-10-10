export interface Badge {
  id: string;
  name: string;
  marathiTitle?: string;
  icon: string;
  description: string;
  category: 'EXPLORATION' | 'ELEVATION' | 'DISTANCE' | 'SPECIAL';
  isUnlocked: boolean;
  unlockedDate?: string;
  progressPercentage?: number;
}
