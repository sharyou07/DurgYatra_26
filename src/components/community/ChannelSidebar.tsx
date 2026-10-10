import React from 'react';
import { Channel } from '../../types';

interface ChannelSidebarProps {
  channels: Channel[];
  activeChannel: Channel;
  onSelectChannel: (channel: Channel) => void;
}

export const ChannelSidebar: React.FC<ChannelSidebarProps> = ({
  channels,
  activeChannel,
  onSelectChannel
}) => {
  return (
    <div className="glass-panel rounded-2xl p-4 border border-stone-800 bg-stone-900/90 h-full flex flex-col">
      <div className="pb-3 mb-3 border-b border-stone-800">
        <h4 className="text-xs font-extrabold uppercase tracking-wider text-stone-400 font-display">
          Field Dispatch Channels
        </h4>
      </div>

      <div className="space-y-1 overflow-y-auto flex-1 pr-1">
        {channels.map((channel) => {
          const isActive = activeChannel.id === channel.id;
          return (
            <button
              key={channel.id}
              onClick={() => onSelectChannel(channel)}
              className={`w-full flex items-center justify-between p-3 rounded-xl text-left transition-all duration-150 cursor-pointer ${
                isActive
                  ? 'bg-amber-600 text-white font-bold shadow-md shadow-amber-600/20'
                  : 'text-stone-300 hover:bg-stone-800/80 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="text-base shrink-0">{channel.icon}</span>
                <div className="min-w-0">
                  <p className="text-xs font-bold truncate">{channel.name}</p>
                  <p
                    className={`text-[10px] truncate ${
                      isActive ? 'text-amber-100 font-medium' : 'text-stone-400'
                    }`}
                  >
                    {channel.description}
                  </p>
                </div>
              </div>

              {channel.unreadCount && !isActive && (
                <span className="px-2 py-0.5 rounded-full bg-amber-500 text-stone-950 text-[10px] font-extrabold">
                  {channel.unreadCount}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
