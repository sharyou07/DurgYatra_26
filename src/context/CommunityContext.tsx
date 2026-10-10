import React, { createContext, useContext, useState, useEffect } from 'react';
import { CommunityState, Channel, ChatMessage, User } from '../types';
import { communityService } from '../services/communityService';
import { mockCommunityStates, mockUsers } from '../data';

interface CommunityContextType {
  selectedState: CommunityState;
  setSelectedState: (state: CommunityState) => void;
  activeChannel: Channel;
  setActiveChannel: (ch: Channel) => void;
  messages: ChatMessage[];
  isTyping: boolean;
  typingUser: string | null;
  sendMessage: (content: string, user: User) => Promise<void>;
  switchStateById: (stateId: string) => void;
}

const CommunityContext = createContext<CommunityContextType | undefined>(undefined);

const SELECTED_STATE_KEY = 'durgyatra_selected_state';

export const CommunityProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [selectedState, setSelectedState] = useState<CommunityState>(() => {
    try {
      const stored = localStorage.getItem(SELECTED_STATE_KEY);
      if (stored) {
        const found = mockCommunityStates.find((s) => s.id === stored || s.name === stored);
        if (found) return found;
      }
    } catch (e) {
      console.error(e);
    }
    return mockCommunityStates[0]; // Maharashtra
  });

  const [activeChannel, setActiveChannel] = useState<Channel>(() => selectedState.channels[0]);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const [typingUser, setTypingUser] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem(SELECTED_STATE_KEY, selectedState.id);
    if (!selectedState.channels.find((c) => c.id === activeChannel?.id)) {
      setActiveChannel(selectedState.channels[0]);
    }
  }, [selectedState]);

  useEffect(() => {
    if (selectedState && activeChannel) {
      communityService.getMessages(selectedState.id, activeChannel.id).then((msgs) => {
        setMessages(msgs);
      });
    }
  }, [selectedState.id, activeChannel.id]);

  const switchStateById = (stateId: string) => {
    const found = mockCommunityStates.find((s) => s.id === stateId || s.name.toLowerCase() === stateId.toLowerCase());
    if (found) {
      setSelectedState(found);
      setActiveChannel(found.channels[0]);
    }
  };

  const sendMessage = async (content: string, user: User) => {
    const newMsg = await communityService.sendMessage({
      stateId: selectedState.id,
      channelId: activeChannel.id,
      user,
      content
    });
    setMessages((prev) => [...prev, newMsg]);

    // Simulate occasional dynamic response from fort admin after 2.5 seconds
    if (Math.random() > 0.4) {
      setTimeout(() => {
        setIsTyping(true);
        setTypingUser('Sharyou Kulkarni (Fort Admin)');
        setTimeout(async () => {
          setIsTyping(false);
          setTypingUser(null);
          const autoReplies = [
            'Solid info! Thanks for keeping the Sahyadri trails safe and documented 🚩',
            'Trail inspection update: Rock patch cables are secured. Enjoy the summit!',
            'Great update! Safe trekking and make sure to carry extra drinking water.'
          ];
          const randomReply = autoReplies[Math.floor(Math.random() * autoReplies.length)];
          const replyMsg = await communityService.sendMessage({
            stateId: selectedState.id,
            channelId: activeChannel.id,
            user: mockUsers[1],
            content: randomReply
          });
          setMessages((prev) => [...prev, replyMsg]);
        }, 2200);
      }, 1000);
    }
  };

  return (
    <CommunityContext.Provider
      value={{
        selectedState,
        setSelectedState,
        activeChannel,
        setActiveChannel,
        messages,
        isTyping,
        typingUser,
        sendMessage,
        switchStateById
      }}
    >
      {children}
    </CommunityContext.Provider>
  );
};

export const useCommunity = () => {
  const context = useContext(CommunityContext);
  if (!context) {
    throw new Error('useCommunity must be used within CommunityProvider');
  }
  return context;
};
