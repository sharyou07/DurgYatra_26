import { Post, Comment, User } from '../types';
import { mockPosts } from '../data';

const STORAGE_KEY = 'durgyatra_posts';

function getStoredPosts(): Post[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (data) return JSON.parse(data);
  } catch (e) {
    console.error('Error reading posts from storage', e);
  }
  return mockPosts;
}

function savePosts(posts: Post[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
  } catch (e) {
    console.error('Error saving posts to storage', e);
  }
}

export const postService = {
  // GET /api/posts
  async getPosts(): Promise<Post[]> {
    await new Promise((r) => setTimeout(r, 60));
    return getStoredPosts();
  },

  // POST /api/posts
  async createPost(newPostData: {
    user: User;
    fort: { id: string; name: string; district: string; state: string };
    trekStats: {
      distanceKm: number;
      elevationGainM: number;
      duration: string;
      steps: number;
      routeName?: string;
    };
    photos: string[];
    caption: string;
    locationTag?: string;
  }): Promise<Post> {
    await new Promise((r) => setTimeout(r, 100));
    const newPost: Post = {
      id: `post-${Date.now()}`,
      user: newPostData.user,
      fort: newPostData.fort,
      trekStats: newPostData.trekStats,
      photos: newPostData.photos.length > 0 ? newPostData.photos : ['https://images.unsplash.com/photo-1626014903708-309489569766?w=1200&auto=format&fit=crop&q=80'],
      caption: newPostData.caption,
      likesCount: 1,
      commentsCount: 0,
      isLiked: true,
      createdAt: 'Just now',
      comments: [],
      locationTag: newPostData.locationTag || newPostData.fort.name
    };

    const currentPosts = getStoredPosts();
    const updated = [newPost, ...currentPosts];
    savePosts(updated);
    return newPost;
  },

  // POST /api/posts/:id/like
  async toggleLike(postId: string): Promise<{ isLiked: boolean; likesCount: number }> {
    const posts = getStoredPosts();
    let result = { isLiked: false, likesCount: 0 };
    const updated = posts.map((p) => {
      if (p.id === postId) {
        const nextLiked = !p.isLiked;
        const nextCount = nextLiked ? p.likesCount + 1 : Math.max(0, p.likesCount - 1);
        result = { isLiked: nextLiked, likesCount: nextCount };
        return { ...p, isLiked: nextLiked, likesCount: nextCount };
      }
      return p;
    });
    savePosts(updated);
    return result;
  },

  // POST /api/posts/:id/comments
  async addComment(postId: string, user: User, content: string): Promise<Comment> {
    const newComment: Comment = {
      id: `c-${Date.now()}`,
      user,
      content,
      createdAt: 'Just now'
    };

    const posts = getStoredPosts();
    const updated = posts.map((p) => {
      if (p.id === postId) {
        return {
          ...p,
          commentsCount: p.commentsCount + 1,
          comments: [...p.comments, newComment]
        };
      }
      return p;
    });
    savePosts(updated);
    return newComment;
  }
};
