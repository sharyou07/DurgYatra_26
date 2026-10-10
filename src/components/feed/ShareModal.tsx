import React, { useState } from 'react';
import { Post } from '../../types';
import { Modal } from '../common/Modal';
import { Copy, Check, Send, MessageCircle } from 'lucide-react';

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  post: Post;
}

export const ShareModal: React.FC<ShareModalProps> = ({ isOpen, onClose, post }) => {
  const [copied, setCopied] = useState(false);
  const shareUrl = `${window.location.origin}/fort/${post.fort.id}?post=${post.id}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Share Trek Story" maxWidth="sm">
      <div className="space-y-4">
        {/* Post Preview Snippet */}
        <div className="flex items-center gap-3 p-3 rounded-xl bg-stone-900 border border-stone-800">
          <img
            src={post.photos[0]}
            alt={post.fort.name}
            className="w-12 h-12 rounded-lg object-cover"
          />
          <div className="flex-1 min-w-0">
            <h5 className="text-xs font-bold text-stone-100 truncate">{post.fort.name}</h5>
            <p className="text-[11px] text-amber-500 font-semibold">
              {post.trekStats.distanceKm} km · {post.trekStats.duration}
            </p>
          </div>
        </div>

        {/* Share buttons */}
        <div className="grid grid-cols-3 gap-2 pt-1">
          <button
            onClick={handleCopy}
            className="flex flex-col items-center justify-center p-3 rounded-xl bg-stone-900 hover:bg-stone-800 border border-stone-800 text-stone-300 hover:text-amber-400 transition-all cursor-pointer"
          >
            <div className="p-2 rounded-lg bg-amber-500/10 text-amber-500 mb-1.5">
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            </div>
            <span className="text-[11px] font-semibold">{copied ? 'Copied!' : 'Copy Link'}</span>
          </button>

          <a
            href={`https://wa.me/?text=${encodeURIComponent(`Check out this trek route to ${post.fort.name} on DurgYatra: ${shareUrl}`)}`}
            target="_blank"
            rel="noreferrer"
            className="flex flex-col items-center justify-center p-3 rounded-xl bg-stone-900 hover:bg-stone-800 border border-stone-800 text-stone-300 hover:text-amber-400 transition-all"
          >
            <div className="p-2 rounded-lg bg-amber-500/10 text-amber-500 mb-1.5">
              <MessageCircle className="w-4 h-4" />
            </div>
            <span className="text-[11px] font-semibold">WhatsApp</span>
          </a>

          <a
            href={`https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(`Trek to ${post.fort.name}`)}`}
            target="_blank"
            rel="noreferrer"
            className="flex flex-col items-center justify-center p-3 rounded-xl bg-stone-900 hover:bg-stone-800 border border-stone-800 text-stone-300 hover:text-amber-400 transition-all"
          >
            <div className="p-2 rounded-lg bg-stone-800 text-stone-300 mb-1.5">
              <Send className="w-4 h-4" />
            </div>
            <span className="text-[11px] font-semibold">Telegram</span>
          </a>
        </div>

        {/* Link Input Bar */}
        <div className="flex items-center gap-2 p-2 rounded-xl bg-stone-950 border border-stone-800">
          <input
            type="text"
            readOnly
            value={shareUrl}
            className="w-full bg-transparent text-[11px] text-stone-400 px-2 focus:outline-none"
          />
          <button
            onClick={handleCopy}
            className="px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold shrink-0 cursor-pointer"
          >
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>
      </div>
    </Modal>
  );
};
