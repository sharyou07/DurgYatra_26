import React from 'react';
import { ShieldCheck } from 'lucide-react';

interface AvatarProps {
  src: string;
  alt: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  isOnline?: boolean;
  isVerified?: boolean;
  className?: string;
}

export const Avatar: React.FC<AvatarProps> = ({
  src,
  alt,
  size = 'md',
  isOnline,
  isVerified,
  className = ''
}) => {
  const sizeMap = {
    xs: 'w-6 h-6',
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-14 h-14',
    xl: 'w-20 h-20'
  };

  return (
    <div className={`relative inline-block select-none shrink-0 ${className}`}>
      <img
        src={src}
        alt={alt}
        className={`${sizeMap[size]} rounded-full object-cover ring-2 ring-stone-800/90 bg-stone-900 shadow-md`}
        onError={(e) => {
          // Fallback avatar
          (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(alt)}&background=161A26&color=F59E0B`;
        }}
      />
      {isOnline && (
        <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-amber-500 ring-2 ring-[#0a0c10]" />
      )}
      {isVerified && (
        <span
          className="absolute -top-1 -right-1 bg-amber-500 text-stone-950 rounded-full p-0.5 ring-2 ring-[#0a0c10] shadow-sm"
          title="Verified Account"
        >
          <ShieldCheck className="w-3 h-3" />
        </span>
      )}
    </div>
  );
};
