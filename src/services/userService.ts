import { User, Badge, CompletedTrek, Review } from '../types';
import { mockUsers, mockBadges, mockTrekHistory, mockReviews } from '../data';
import { authService } from './authService';

export const userService = {
  // GET /api/users/profile
  async getProfile(userId: string): Promise<User | null> {
    await new Promise((r) => setTimeout(r, 60));
    const current = authService.getCurrentUser();
    if (current && current.id === userId) return current;
    return mockUsers.find((u) => u.id === userId) || current || mockUsers[0];
  },

  // GET /api/users/:id/badges
  async getUserBadges(): Promise<Badge[]> {
    await new Promise((r) => setTimeout(r, 50));
    const current = authService.getCurrentUser();
    // If newly registered user with 0 treks completed, all badges are locked with 0% progress
    if (current && (current.totalTreksCount === 0 || current.isNewUser)) {
      return mockBadges.map((b) => ({
        ...b,
        isUnlocked: false,
        progressPercentage: 0,
        unlockedDate: undefined
      }));
    }
    return mockBadges;
  },

  // GET /api/users/:id/treks
  async getTrekHistory(): Promise<CompletedTrek[]> {
    await new Promise((r) => setTimeout(r, 60));
    const current = authService.getCurrentUser();
    // If newly registered user, trek history is completely empty (0 past treks)
    if (current && (current.totalTreksCount === 0 || current.isNewUser)) {
      return [];
    }
    return mockTrekHistory;
  },

  // GET /api/forts/:fortId/reviews
  async getFortReviews(fortId: string): Promise<Review[]> {
    await new Promise((r) => setTimeout(r, 60));
    return mockReviews.filter((rev) => rev.fortId === fortId);
  }
};
