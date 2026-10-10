import React, { useState } from 'react';
import { Post, User } from '../../types';
import { usePosts } from '../../context/PostContext';
import { Modal } from '../common/Modal';
import { Avatar } from '../common/Avatar';
import { Send } from 'lucide-react';

interface CommentDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  post: Post;
  currentUser: User;
}

export const CommentDrawer: React.FC<CommentDrawerProps> = ({
  isOpen,
  onClose,
  post,
  currentUser
}) => {
  const { addComment } = usePosts();
  const [commentText, setCommentText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim() || isSubmitting) return;

    setIsSubmitting(true);
    try {
      await addComment(post.id, currentUser, commentText.trim());
      setCommentText('');
    } catch (e) {
      console.error(e);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`Comments (${post.comments.length})`}
      maxWidth="md"
    >
      <div className="flex flex-col h-[400px]">
        {/* Comments List */}
        <div className="flex-1 overflow-y-auto space-y-4 pr-1 mb-4">
          {post.comments.length === 0 ? (
            <div className="text-center py-12 text-stone-500 text-xs">
              No comments yet. Start the conversation!
            </div>
          ) : (
            post.comments.map((c) => (
              <div key={c.id} className="flex items-start gap-3 text-left">
                <Avatar src={c.user.avatar} alt={c.user.name} size="sm" isVerified={c.user.isVerified} />
                <div className="flex-1 bg-stone-900/90 rounded-xl p-3 border border-stone-800">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-xs font-bold text-stone-200">{c.user.name}</span>
                    <span className="text-[10px] text-stone-500">{c.createdAt}</span>
                  </div>
                  <p className="text-xs text-stone-300 leading-relaxed">{c.content}</p>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Add Comment Input */}
        <form onSubmit={handleSubmit} className="flex items-center gap-2 pt-3 border-t border-stone-800">
          <Avatar src={currentUser.avatar} alt={currentUser.name} size="xs" />
          <input
            type="text"
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            placeholder="Add a field note or comment..."
            className="flex-1 bg-stone-900 border border-stone-800 rounded-xl px-3.5 py-2.5 text-xs text-stone-100 placeholder:text-stone-500 focus:outline-none focus:border-amber-500"
          />
          <button
            type="submit"
            disabled={!commentText.trim() || isSubmitting}
            className="p-2.5 rounded-xl bg-amber-600 hover:bg-amber-500 disabled:opacity-50 text-white font-bold transition-all cursor-pointer"
          >
            <Send className="w-3.5 h-3.5" />
          </button>
        </form>
      </div>
    </Modal>
  );
};
