import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, MessageCircle, Share2, MapPin, Route as RouteIcon, Mountain, Clock, Footprints } from 'lucide-react';
import { Post } from '../../types';
import { Avatar } from '../common/Avatar';
import { useAuth } from '../../context/AuthContext';
import { usePosts } from '../../context/PostContext';
import { CommentDrawer } from './CommentDrawer';
import { ShareModal } from './ShareModal';

interface FeedPostCardProps {
  post: Post;
}

export const FeedPostCard: React.FC<FeedPostCardProps> = ({ post }) => {
  const { user } = useAuth();
  const { toggleLike } = usePosts();

  const [activePhotoIdx, setActivePhotoIdx] = useState(0);
  const [showComments, setShowComments] = useState(false);
  const [showShare, setShowShare] = useState(false);
  const [heartPop, setHeartPop] = useState(false);

  const handleLikeClick = () => {
    setHeartPop(true);
    setTimeout(() => setHeartPop(false), 500);
    toggleLike(post.id);
  };

  return (
    <article className="glass-panel rounded-2xl overflow-hidden border border-stone-800/90 bg-stone-900/80 shadow-md transition-all duration-300 hover:border-amber-500/40">
      {/* Post Author Header */}
      <div className="p-4 sm:p-5 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Link to="/profile">
            <Avatar
              src={post.user.avatar}
              alt={post.user.name}
              size="md"
              isVerified={post.user.isVerified}
            />
          </Link>

          <div>
            <div className="flex items-center gap-2">
              <Link
                to="/profile"
                className="text-sm font-bold text-stone-100 hover:text-amber-400 transition-colors font-display"
              >
                {post.user.name}
              </Link>
              <span className="text-xs text-stone-400 font-medium">@{post.user.username}</span>
            </div>

            <div className="flex items-center gap-1.5 text-xs text-amber-500 font-semibold mt-0.5">
              <MapPin className="w-3.5 h-3.5" />
              <Link to={`/fort/${post.fort.id}`} className="hover:underline">
                {post.locationTag || post.fort.name}
              </Link>
              <span className="text-stone-600">·</span>
              <span className="text-stone-400 font-normal">{post.createdAt}</span>
            </div>
          </div>
        </div>

        <Link
          to={`/fort/${post.fort.id}`}
          className="hidden sm:inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-stone-800/90 hover:bg-amber-600 hover:text-white text-xs font-bold text-stone-300 transition-all border border-stone-700"
        >
          <span>Explore Fort</span>
        </Link>
      </div>

      {/* Photography Carousel / Image */}
      {post.photos.length > 0 && (
        <div className="relative aspect-[16/10] bg-stone-950 overflow-hidden select-none">
          <img
            src={post.photos[activePhotoIdx]}
            alt={post.fort.name}
            className="w-full h-full object-cover"
            onDoubleClick={handleLikeClick}
          />

          {/* Multiple Photo Dots */}
          {post.photos.length > 1 && (
            <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-1.5 z-10">
              {post.photos.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActivePhotoIdx(i)}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    activePhotoIdx === i ? 'w-6 bg-amber-500' : 'w-1.5 bg-white/50'
                  }`}
                />
              ))}
            </div>
          )}

          {/* Double tap heart animation pop */}
          {heartPop && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none animate-in zoom-in-50 fade-in duration-300">
              <Heart className="w-20 h-20 text-rose-500 fill-rose-500 filter drop-shadow-lg animate-bounce" />
            </div>
          )}
        </div>
      )}

      {/* Field Activity Metrics Strip */}
      <div className="grid grid-cols-4 gap-2 px-4 py-3 bg-stone-950/90 border-y border-stone-800 text-center">
        <div>
          <div className="flex items-center justify-center gap-1 text-[10px] uppercase font-bold text-stone-400">
            <RouteIcon className="w-3 h-3 text-amber-500" />
            <span>Dist</span>
          </div>
          <p className="text-sm font-black text-stone-100 font-display">
            {post.trekStats.distanceKm} <span className="text-[10px] font-normal text-stone-400">km</span>
          </p>
        </div>

        <div>
          <div className="flex items-center justify-center gap-1 text-[10px] uppercase font-bold text-stone-400">
            <Mountain className="w-3 h-3 text-amber-500" />
            <span>Elev</span>
          </div>
          <p className="text-sm font-black text-stone-100 font-display">
            +{post.trekStats.elevationGainM} <span className="text-[10px] font-normal text-stone-400">m</span>
          </p>
        </div>

        <div>
          <div className="flex items-center justify-center gap-1 text-[10px] uppercase font-bold text-stone-400">
            <Clock className="w-3 h-3 text-amber-500" />
            <span>Time</span>
          </div>
          <p className="text-sm font-black text-stone-100 font-display">
            {post.trekStats.duration}
          </p>
        </div>

        <div>
          <div className="flex items-center justify-center gap-1 text-[10px] uppercase font-bold text-stone-400">
            <Footprints className="w-3 h-3 text-amber-500" />
            <span>Steps</span>
          </div>
          <p className="text-sm font-black text-stone-100 font-display">
            {post.trekStats.steps.toLocaleString()}
          </p>
        </div>
      </div>

      {/* Actions & Caption */}
      <div className="p-4 sm:p-5">
        <div className="flex items-center justify-between gap-4 mb-3">
          <div className="flex items-center gap-4">
            <button
              onClick={handleLikeClick}
              className={`flex items-center gap-1.5 text-xs font-bold transition-transform active:scale-125 cursor-pointer ${
                post.isLiked ? 'text-rose-500' : 'text-stone-400 hover:text-rose-400'
              }`}
            >
              <Heart className={`w-5 h-5 ${post.isLiked ? 'fill-rose-500' : ''}`} />
              <span>{post.likesCount}</span>
            </button>

            <button
              onClick={() => setShowComments(true)}
              className="flex items-center gap-1.5 text-xs font-bold text-stone-400 hover:text-stone-200 transition-colors cursor-pointer"
            >
              <MessageCircle className="w-5 h-5" />
              <span>{post.commentsCount}</span>
            </button>
          </div>

          <button
            onClick={() => setShowShare(true)}
            className="p-1.5 rounded-lg text-stone-400 hover:text-amber-400 hover:bg-stone-800 transition-colors cursor-pointer"
            title="Share Trek"
          >
            <Share2 className="w-4 h-4" />
          </button>
        </div>

        {/* Caption */}
        <p className="text-xs sm:text-sm text-stone-200 leading-relaxed font-normal">
          <Link to="/profile" className="font-bold text-stone-100 hover:text-amber-400 mr-2">
            @{post.user.username}
          </Link>
          {post.caption}
        </p>

        {/* View all comments quick trigger */}
        {post.comments.length > 0 && (
          <button
            onClick={() => setShowComments(true)}
            className="mt-2 text-xs font-semibold text-stone-400 hover:text-amber-400 cursor-pointer"
          >
            View all {post.comments.length} comments
          </button>
        )}
      </div>

      {/* Comment Drawer Modal */}
      <CommentDrawer
        isOpen={showComments}
        onClose={() => setShowComments(false)}
        post={post}
        currentUser={user}
      />

      {/* Share Modal */}
      <ShareModal
        isOpen={showShare}
        onClose={() => setShowShare(false)}
        post={post}
      />
    </article>
  );
};
