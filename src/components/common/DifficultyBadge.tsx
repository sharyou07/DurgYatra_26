import React from 'react';
import { DifficultyLevel } from '../../types';

interface DifficultyBadgeProps {
  difficulty: DifficultyLevel;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const DifficultyBadge: React.FC<DifficultyBadgeProps> = ({
  difficulty,
  className = '',
  size = 'md'
}) => {
  const getStyles = () => {
    switch (difficulty) {
      case 'Easy':
        return 'bg-emerald-950/40 text-emerald-400 border-emerald-600/40';
      case 'Moderate':
        return 'bg-amber-950/40 text-amber-400 border-amber-600/40';
      case 'Hard':
        return 'bg-orange-950/40 text-orange-400 border-orange-600/40';
      case 'Extreme':
        return 'bg-rose-950/40 text-rose-400 border-rose-600/40';
      default:
        return 'bg-stone-800 text-stone-300 border-stone-700';
    }
  };

  const getSize = () => {
    switch (size) {
      case 'sm':
        return 'text-xs px-2 py-0.5';
      case 'lg':
        return 'text-sm px-3.5 py-1.5 font-semibold';
      default:
        return 'text-xs px-2.5 py-1 font-medium';
    }
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border tracking-wide uppercase font-display ${getStyles()} ${getSize()} ${className}`}
    >
      <span
        className={`w-1.5 h-1.5 rounded-full ${
          difficulty === 'Easy'
            ? 'bg-emerald-500'
            : difficulty === 'Moderate'
            ? 'bg-amber-500'
            : difficulty === 'Hard'
            ? 'bg-orange-500'
            : 'bg-rose-500'
        }`}
      />
      {difficulty}
    </span>
  );
};
