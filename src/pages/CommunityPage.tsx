import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useCommunity } from '../context/CommunityContext';
import { StateCommunityHeader } from '../components/community/StateCommunityHeader';
import { ChannelSidebar } from '../components/community/ChannelSidebar';
import { ChatMessageList } from '../components/community/ChatMessageList';
import { ChatInput } from '../components/community/ChatInput';

export const CommunityPage: React.FC = () => {
  const { user } = useAuth();
  const {
    selectedState,
    activeChannel,
    setActiveChannel,
    messages,
    isTyping,
    typingUser,
    sendMessage
  } = useCommunity();

  const handleSendMessage = (text: string) => {
    sendMessage(text, user);
  };

  return (
    <div className="space-y-6 text-left">
      {/* State Community Header */}
      <StateCommunityHeader state={selectedState} />

      {/* Main Chat Layout: Sidebar + Message List */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[640px]">
        {/* Left: Channels Sidebar */}
        <div className="hidden lg:block lg:col-span-4 h-full">
          <ChannelSidebar
            channels={selectedState.channels}
            activeChannel={activeChannel}
            onSelectChannel={setActiveChannel}
          />
        </div>

        {/* Mobile Horizontal Channel Selector */}
        <div className="lg:hidden flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          {selectedState.channels.map((ch) => (
            <button
              key={ch.id}
              onClick={() => setActiveChannel(ch)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap cursor-pointer ${
                activeChannel.id === ch.id
                  ? 'bg-amber-600 text-stone-950 font-black'
                  : 'bg-stone-900 border border-stone-800 text-stone-300'
              }`}
            >
              <span>{ch.icon}</span>
              <span>{ch.name}</span>
            </button>
          ))}
        </div>

        {/* Right: Active Channel Chat Window */}
        <div className="lg:col-span-8 h-full glass-panel rounded-3xl border border-stone-800 bg-[#121620]/90 flex flex-col overflow-hidden shadow-2xl">
          {/* Channel Header Bar */}
          <div className="px-5 py-3.5 border-b border-stone-800 bg-stone-950/60 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="text-xl">{activeChannel.icon}</span>
              <div>
                <h3 className="text-sm font-bold text-stone-100 font-display">
                  #{activeChannel.name}
                </h3>
                <p className="text-[11px] text-stone-400">{activeChannel.description}</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
              <span className="text-xs text-amber-400 font-semibold hidden sm:inline">
                Live Channel
              </span>
            </div>
          </div>

          {/* Messages Stream */}
          <ChatMessageList
            messages={messages}
            currentUser={user}
            isTyping={isTyping}
            typingUser={typingUser}
          />

          {/* Chat Message Input */}
          <ChatInput
            onSendMessage={handleSendMessage}
            placeholder={`Message in #${activeChannel.name}...`}
          />
        </div>
      </div>
    </div>
  );
};
