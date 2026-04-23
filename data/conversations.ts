import type { Conversation, Message } from '@/types';
import { profiles } from './profiles';

export const conversations: Conversation[] = [
  {
    id: 'conv-1',
    participants: [
      profiles.find(p => p.id === 'profile-1')!,
      profiles.find(p => p.id === 'profile-2')!
    ],
    lastMessage: {
      id: 'msg-1-5',
      conversationId: 'conv-1',
      senderId: 'profile-2',
      content: 'That sounds great! I can start next week if that works for you.',
      timestamp: '2024-03-22T10:30:00Z',
      status: 'delivered'
    },
    unreadCount: 1,
    createdAt: '2024-03-18T09:00:00Z',
    updatedAt: '2024-03-22T10:30:00Z',
    pinned: true
  },
  {
    id: 'conv-2',
    participants: [
      profiles.find(p => p.id === 'profile-1')!,
      profiles.find(p => p.id === 'profile-3')!
    ],
    lastMessage: {
      id: 'msg-2-3',
      conversationId: 'conv-2',
      senderId: 'profile-1',
      content: 'Would love to discuss the AI integration project further. When are you available for a call?',
      timestamp: '2024-03-21T16:45:00Z',
      status: 'read'
    },
    unreadCount: 0,
    createdAt: '2024-03-15T14:00:00Z',
    updatedAt: '2024-03-21T16:45:00Z'
  },
  {
    id: 'conv-3',
    participants: [
      profiles.find(p => p.id === 'profile-1')!,
      profiles.find(p => p.id === 'profile-5')!
    ],
    lastMessage: {
      id: 'msg-3-4',
      conversationId: 'conv-3',
      senderId: 'profile-5',
      content: 'I reviewed your growth metrics. I think we can achieve 3x growth in 6 months with the right strategy.',
      timestamp: '2024-03-20T11:15:00Z',
      status: 'read'
    },
    unreadCount: 0,
    createdAt: '2024-03-12T10:30:00Z',
    updatedAt: '2024-03-20T11:15:00Z'
  },
  {
    id: 'conv-4',
    participants: [
      profiles.find(p => p.id === 'profile-1')!,
      profiles.find(p => p.id === 'profile-6')!
    ],
    lastMessage: {
      id: 'msg-4-2',
      conversationId: 'conv-4',
      senderId: 'profile-6',
      content: 'I have some initial brand concepts ready. Should I send them over?',
      timestamp: '2024-03-19T09:00:00Z',
      status: 'read'
    },
    unreadCount: 0,
    createdAt: '2024-03-17T15:00:00Z',
    updatedAt: '2024-03-19T09:00:00Z'
  }
];

export const messages: Record<string, Message[]> = {
  'conv-1': [
    {
      id: 'msg-1-1',
      conversationId: 'conv-1',
      senderId: 'profile-1',
      content: 'Hi Sarah! I came across your portfolio and I am really impressed with your work on the FinanceApp redesign.',
      timestamp: '2024-03-18T09:00:00Z',
      status: 'read'
    },
    {
      id: 'msg-1-2',
      conversationId: 'conv-1',
      senderId: 'profile-2',
      content: 'Thank you Alex! I saw your post about needing a product designer. The creator economy space sounds really exciting.',
      timestamp: '2024-03-18T09:15:00Z',
      status: 'read'
    },
    {
      id: 'msg-1-3',
      conversationId: 'conv-1',
      senderId: 'profile-1',
      content: 'Yes! We are building tools to help creators monetize their audience. We need someone who can help us design the dashboard experience. Would you be interested in discussing this further?',
      timestamp: '2024-03-18T09:30:00Z',
      status: 'read'
    },
    {
      id: 'msg-1-4',
      conversationId: 'conv-1',
      senderId: 'profile-2',
      content: 'Absolutely! I have worked on several dashboard projects and I love designing for complex data. What is your timeline looking like?',
      timestamp: '2024-03-22T10:00:00Z',
      status: 'read'
    },
    {
      id: 'msg-1-5',
      conversationId: 'conv-1',
      senderId: 'profile-2',
      content: 'That sounds great! I can start next week if that works for you.',
      timestamp: '2024-03-22T10:30:00Z',
      status: 'delivered'
    }
  ],
  'conv-2': [
    {
      id: 'msg-2-1',
      conversationId: 'conv-2',
      senderId: 'profile-3',
      content: 'Hey Alex! I saw you are looking for someone with AI integration experience. I have been working with LLMs for the past year.',
      timestamp: '2024-03-15T14:00:00Z',
      status: 'read'
    },
    {
      id: 'msg-2-2',
      conversationId: 'conv-2',
      senderId: 'profile-1',
      content: 'Hi James! That is exactly what we need. We want to add AI-powered recommendations to our creator platform. What kind of projects have you worked on?',
      timestamp: '2024-03-15T14:30:00Z',
      status: 'read'
    },
    {
      id: 'msg-2-3',
      conversationId: 'conv-2',
      senderId: 'profile-1',
      content: 'Would love to discuss the AI integration project further. When are you available for a call?',
      timestamp: '2024-03-21T16:45:00Z',
      status: 'read'
    }
  ],
  'conv-3': [
    {
      id: 'msg-3-1',
      conversationId: 'conv-3',
      senderId: 'profile-1',
      content: 'Hi Marcus! I have been following your growth marketing work. We are at 10K creators and want to scale to 100K. Can you help?',
      timestamp: '2024-03-12T10:30:00Z',
      status: 'read'
    },
    {
      id: 'msg-3-2',
      conversationId: 'conv-3',
      senderId: 'profile-5',
      content: 'Hey Alex! Sounds like an exciting challenge. I have helped 3 YC companies scale past 100K users. What is your current acquisition channel mix?',
      timestamp: '2024-03-12T11:00:00Z',
      status: 'read'
    },
    {
      id: 'msg-3-3',
      conversationId: 'conv-3',
      senderId: 'profile-1',
      content: 'Mostly organic and referral right now. About 60% organic, 30% referral, 10% paid. We want to diversify.',
      timestamp: '2024-03-12T11:30:00Z',
      status: 'read'
    },
    {
      id: 'msg-3-4',
      conversationId: 'conv-3',
      senderId: 'profile-5',
      content: 'I reviewed your growth metrics. I think we can achieve 3x growth in 6 months with the right strategy.',
      timestamp: '2024-03-20T11:15:00Z',
      status: 'read'
    }
  ],
  'conv-4': [
    {
      id: 'msg-4-1',
      conversationId: 'conv-4',
      senderId: 'profile-1',
      content: 'Hi Lisa! We are looking to refresh our brand identity. Your work on the fintech brand caught my eye. Would you be interested?',
      timestamp: '2024-03-17T15:00:00Z',
      status: 'read'
    },
    {
      id: 'msg-4-2',
      conversationId: 'conv-4',
      senderId: 'profile-6',
      content: 'I have some initial brand concepts ready. Should I send them over?',
      timestamp: '2024-03-19T09:00:00Z',
      status: 'read'
    }
  ]
};

export const getConversation = (id: string) => 
  conversations.find(c => c.id === id);

export const getConversationMessages = (conversationId: string) => 
  messages[conversationId] || [];

export const getUserConversations = (userId: string) =>
  conversations.filter(c => 
    c.participants.some(p => p.id === userId)
  ).sort((a, b) => 
    new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
  );
