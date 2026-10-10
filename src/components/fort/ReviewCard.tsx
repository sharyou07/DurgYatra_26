import React, { useState } from 'react';
import { Star, ThumbsUp } from 'lucide-react';
import { Review } from '../../types';
import { Avatar } from '../common/Avatar';

interface ReviewCardProps {
  review: Review;
}

export const ReviewCard: React.FC<ReviewCardProps> = ({ review }) => {
  const [helpfulCount, setHelpfulCount] = useState(review.helpfulCount);
  const [hasVoted, setHasVoted] = useState(false);

  const handleHelpful = () => {
    if (hasVoted) {
      setHelpfulCount((c) => c - 1);
      setHasVoted(false);
    } else {
      setHelpfulCount((c) => c + 1);
      setHasVoted(true);
    }
  };

  return (
    <div className="glass-panel rounded-3xl p-5 border border-slate-800 bg-slate-900/60 space-y-3">
      {/* Header */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Avatar src={review.user.avatar} alt={review.user.name} size="sm" isVerified={review.user.isVerified} />
          <div>
            <h5 className="text-sm font-bold text-slate-100">{review.user.name}</h5>
            <p className="text-[11px] text-slate-500 font-medium">{review.createdAt}</p>
          </div>
        </div>

        {/* Rating Stars */}
        <div className="flex items-center gap-1 bg-amber-500/10 px-2.5 py-1 rounded-full border border-amber-500/20">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`w-3.5 h-3.5 ${
                i < review.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-600'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Conditions Tag */}
      <div className="flex items-center gap-2">
        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
          Trail: {review.trailCondition}
        </span>
        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
          Crowd: {review.crowdLevel}
        </span>
      </div>

      {/* Comment */}
      <p className="text-xs text-slate-300 leading-relaxed">{review.comment}</p>

      {/* Helpful Button */}
      <div className="pt-2 border-t border-slate-800/80 flex items-center justify-end">
        <button
          onClick={handleHelpful}
          className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-xl transition-all cursor-pointer ${
            hasVoted
              ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
          }`}
        >
          <ThumbsUp className="w-3.5 h-3.5" />
          <span>Helpful ({helpfulCount})</span>
        </button>
      </div>
    </div>
  );
};
