import type { User } from '@/types';

export const users: User[] = [
  {
    id: 'user-1',
    email: 'alex.chen@example.com',
    name: 'Alex Chen',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    role: 'founder',
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-03-20T14:30:00Z'
  },
  {
    id: 'user-2',
    email: 'sarah.miller@example.com',
    name: 'Sarah Miller',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face',
    role: 'provider',
    createdAt: '2024-02-01T09:00:00Z',
    updatedAt: '2024-03-19T16:45:00Z'
  },
  {
    id: 'user-3',
    email: 'james.wilson@example.com',
    name: 'James Wilson',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    role: 'provider',
    createdAt: '2024-01-20T11:30:00Z',
    updatedAt: '2024-03-21T09:15:00Z'
  },
  {
    id: 'user-4',
    email: 'emily.zhang@example.com',
    name: 'Emily Zhang',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    role: 'founder',
    createdAt: '2024-02-10T14:00:00Z',
    updatedAt: '2024-03-18T11:20:00Z'
  },
  {
    id: 'user-5',
    email: 'marcus.johnson@example.com',
    name: 'Marcus Johnson',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
    role: 'provider',
    createdAt: '2024-01-25T08:45:00Z',
    updatedAt: '2024-03-22T10:00:00Z'
  },
  {
    id: 'user-6',
    email: 'lisa.park@example.com',
    name: 'Lisa Park',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face',
    role: 'provider',
    createdAt: '2024-02-05T13:15:00Z',
    updatedAt: '2024-03-20T17:30:00Z'
  },
  {
    id: 'user-7',
    email: 'david.kumar@example.com',
    name: 'David Kumar',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop&crop=face',
    role: 'founder',
    createdAt: '2024-01-30T10:30:00Z',
    updatedAt: '2024-03-21T14:45:00Z'
  },
  {
    id: 'user-8',
    email: 'nina.rodriguez@example.com',
    name: 'Nina Rodriguez',
    avatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=150&h=150&fit=crop&crop=face',
    role: 'provider',
    createdAt: '2024-02-15T09:00:00Z',
    updatedAt: '2024-03-19T12:00:00Z'
  }
];

export const currentUser = users[0];
