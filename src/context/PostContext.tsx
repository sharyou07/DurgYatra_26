import React, { createContext, useContext, useState, useEffect } from 'react';
import { Post, User } from '../types';
import { postService } from '../services/postService';

interface PostContextType {
  posts: Post[];
  isLoading: boolean;
  createPost: (postData: {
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
  }) => Promise<Post>;
  toggleLike: (postId: string) => Promise<void>;
  addComment: (postId: string, user: User, content: string) => Promise<void>;
  refreshPosts: () => Promise<void>;
}

const PostContext = createContext<PostContextType | undefined>(undefined);

export const PostProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const fetchPosts = async () => {
    setIsLoading(true);
    try {
      const data = await postService.getPosts();
      setPosts(data);
    } catch (e) {
      console.error('Failed to load posts', e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const createPost = async (postData: {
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
  }) => {
    const newPost = await postService.createPost(postData);
    setPosts((prev) => [newPost, ...prev]);
    return newPost;
  };

  const toggleLike = async (postId: string) => {
    // Optimistic UI update
    setPosts((prev) =>
      prev.map((p) => {
        if (p.id === postId) {
          const nextLiked = !p.isLiked;
          const nextCount = nextLiked ? p.likesCount + 1 : Math.max(0, p.likesCount - 1);
          return { ...p, isLiked: nextLiked, likesCount: nextCount };
        }
        return p;
      })
    );
    await postService.toggleLike(postId);
  };

  const addComment = async (postId: string, user: User, content: string) => {
    const newComment = await postService.addComment(postId, user, content);
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId
          ? {
              ...p,
              commentsCount: p.commentsCount + 1,
              comments: [...p.comments, newComment]
            }
          : p
      )
    );
  };

  return (
    <PostContext.Provider
      value={{
        posts,
        isLoading,
        createPost,
        toggleLike,
        addComment,
        refreshPosts: fetchPosts
      }}
    >
      {children}
    </PostContext.Provider>
  );
};

export const usePosts = () => {
  const context = useContext(PostContext);
  if (!context) {
    throw new Error('usePosts must be used within PostProvider');
  }
  return context;
};
