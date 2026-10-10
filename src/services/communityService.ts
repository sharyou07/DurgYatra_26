import { CommunityState, ChatMessage, User } from '../types';
import { mockCommunityStates, mockChatMessages } from '../data';

const STORAGE_KEY = 'durgyatra_chat_messages';

function getStoredMessages(): ChatMessage[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (data) return JSON.parse(data);
  } catch (e) {
    console.error('Error reading chat messages', e);
  }
  return mockChatMessages;
}

function saveMessages(msgs: ChatMessage[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(msgs));
  } catch (e) {
    console.error('Error saving chat messages', e);
  }
}

export const communityService = {
  // GET /api/communities
  async getStates(): Promise<CommunityState[]> {
    await new Promise((r) => setTimeout(r, 50));
    return mockCommunityStates;
  },

  // GET /api/communities/:stateId
  async getStateById(stateId: string): Promise<CommunityState | null> {
    await new Promise((r) => setTimeout(r, 50));
    const state = mockCommunityStates.find((s) => s.id === stateId || s.tag.toLowerCase() === stateId.toLowerCase());
    return state || mockCommunityStates[0];
  },

  // GET /api/chat/:stateId/:channelId/messages
  async getMessages(stateId: string, channelId: string): Promise<ChatMessage[]> {
    await new Promise((r) => setTimeout(r, 60));
    const all = getStoredMessages();
    return all.filter((m) => m.stateId === stateId && m.channelId === channelId);
  },

  // POST /api/chat/:stateId/:channelId/messages
  async sendMessage(params: {
    stateId: string;
    channelId: string;
    user: User;
    content: string;
  }): Promise<ChatMessage> {
    const newMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      channelId: params.channelId,
      stateId: params.stateId,
      user: params.user,
      content: params.content,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      reactions: []
    };

    const all = getStoredMessages();
    const updated = [...all, newMsg];
    saveMessages(updated);
    return newMsg;
  }
};
