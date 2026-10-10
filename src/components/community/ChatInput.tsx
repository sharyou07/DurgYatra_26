import React, { useState } from 'react';
import { Send } from 'lucide-react';

interface ChatInputProps {
  onSendMessage: (text: string) => void;
  placeholder?: string;
}

export const ChatInput: React.FC<ChatInputProps> = ({
  onSendMessage,
  placeholder = 'Post a verified field update...'
}) => {
  const [text, setText] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    onSendMessage(text.trim());
    setText('');
  };

  const sampleQuickEmojis = ['🚩', '⛰️', '💧', '🥾', '🪵', '🧭'];

  return (
    <div className="p-3 sm:p-4 border-t border-stone-800 bg-stone-950/90">
      {/* Quick emoji reaction bar */}
      <div className="flex items-center gap-1.5 mb-2 overflow-x-auto no-scrollbar">
        <span className="text-[10px] uppercase font-bold text-stone-400 mr-1">Quick:</span>
        {sampleQuickEmojis.map((emoji) => (
          <button
            key={emoji}
            type="button"
            onClick={() => setText((prev) => prev + emoji)}
            className="px-2 py-0.5 rounded-lg bg-stone-900 hover:bg-stone-800 text-xs transition-colors cursor-pointer"
          >
            {emoji}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="flex items-center gap-2">
        <div className="relative flex-1 flex items-center">
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={placeholder}
            className="w-full bg-stone-900 border border-stone-800 rounded-xl pl-4 pr-4 py-2.5 text-xs sm:text-sm text-stone-100 placeholder:text-stone-500 focus:outline-none focus:border-amber-500"
          />
        </div>

        <button
          type="submit"
          disabled={!text.trim()}
          className="p-2.5 sm:p-3 rounded-xl bg-amber-600 hover:bg-amber-500 disabled:opacity-40 text-white font-bold transition-all shadow-md shadow-amber-600/20 cursor-pointer"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
};
