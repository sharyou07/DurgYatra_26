import React, { useEffect, useRef } from 'react';
import { ChatMessage, User } from '../../types';
import { Avatar } from '../common/Avatar';

interface ChatMessageListProps {
  messages: ChatMessage[];
  currentUser: User;
  isTyping?: boolean;
  typingUser?: string | null;
}

export const ChatMessageList: React.FC<ChatMessageListProps> = ({
  messages,
  currentUser,
  isTyping,
  typingUser
}) => {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  return (
    <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
      {messages.length === 0 ? (
        <div className="text-center py-16 text-stone-500 text-xs font-display">
          No messages yet in this channel. Share a field update from the trail!
        </div>
      ) : (
        messages.map((msg) => {
          const isOwn = msg.user.id === currentUser.id;

          return (
            <div
              key={msg.id}
              className={`flex items-start gap-3 text-left ${
                isOwn ? 'flex-row-reverse' : 'flex-row'
              }`}
            >
              <Avatar
                src={msg.user.avatar}
                alt={msg.user.name}
                size="sm"
                isVerified={msg.user.isVerified}
              />

              <div
                className={`max-w-md sm:max-w-lg rounded-2xl p-3.5 shadow-sm ${
                  isOwn
                    ? 'bg-amber-600 text-stone-950 font-medium rounded-tr-none'
                    : msg.user.role === 'FORT_ADMIN'
                    ? 'bg-[#141824] border border-amber-600/40 text-stone-100 rounded-tl-none'
                    : msg.user.role === 'SUPER_ADMIN'
                    ? 'bg-[#141824] border border-amber-500/50 text-stone-100 rounded-tl-none'
                    : 'bg-[#141824] border border-stone-800 text-stone-200 rounded-tl-none'
                }`}
              >
                {/* User info line */}
                <div className="flex items-center gap-2 mb-1">
                  <span
                    className={`text-xs font-bold ${
                      isOwn ? 'text-stone-950 font-display' : 'text-stone-200'
                    }`}
                  >
                    {isOwn ? 'You' : msg.user.name}
                  </span>
                  {msg.user.role === 'FORT_ADMIN' && (
                    <span className="text-[9px] font-extrabold uppercase px-1.5 py-0.2 rounded bg-amber-600/20 text-amber-400 border border-amber-600/30">
                      Fort Admin
                    </span>
                  )}
                  {msg.user.role === 'SUPER_ADMIN' && (
                    <span className="text-[9px] font-extrabold uppercase px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40">
                      Super Admin
                    </span>
                  )}
                  <span
                    className={`text-[10px] ${
                      isOwn ? 'text-stone-800' : 'text-stone-500'
                    }`}
                  >
                    {msg.timestamp}
                  </span>
                </div>

                {/* Message Body */}
                <p className="text-xs sm:text-sm leading-relaxed whitespace-pre-wrap">
                  {msg.content}
                </p>

                {/* Reactions */}
                {msg.reactions && msg.reactions.length > 0 && (
                  <div className="flex items-center gap-1.5 mt-2">
                    {msg.reactions.map((r, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-full bg-stone-950/60 border border-stone-700/50"
                      >
                        <span>{r.emoji}</span>
                        <span className="font-bold text-stone-300">{r.count}</span>
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          );
        })
      )}

      {/* Typing indicator */}
      {isTyping && (
        <div className="flex items-center gap-2 text-xs text-amber-400 italic animate-pulse pl-12">
          <span>{typingUser || 'Fort Admin Sharyou'} is drafting...</span>
        </div>
      )}

      <div ref={bottomRef} />
    </div>
  );
};
