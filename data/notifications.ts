import type { Notification } from '@/types';

export const notifications: Notification[] = [
  {
    id: 'notif-1',
    userId: 'user-1',
    type: 'message',
    title: 'New message from Sarah Miller',
    message: 'That sounds great! I can start next week if that works for you.',
    link: '/chat/conv-1',
    read: false,
    createdAt: '2024-03-22T10:30:00Z',
    metadata: {
      senderId: 'profile-2',
      conversationId: 'conv-1'
    }
  },
  {
    id: 'notif-2',
    userId: 'user-1',
    type: 'application',
    title: 'New application received',
    message: 'A new candidate applied to "Senior Full-Stack Engineer for Creator Platform"',
    link: '/posts/post-1',
    read: false,
    createdAt: '2024-03-22T09:15:00Z',
    metadata: {
      postId: 'post-1',
      applicantId: 'profile-8'
    }
  },
  {
    id: 'notif-3',
    userId: 'user-1',
    type: 'match',
    title: 'New profile match!',
    message: 'James Wilson matches 92% with your project requirements',
    link: '/profile/profile-3',
    read: false,
    createdAt: '2024-03-22T08:00:00Z',
    metadata: {
      profileId: 'profile-3',
      matchScore: 92
    }
  },
  {
    id: 'notif-4',
    userId: 'user-1',
    type: 'profile_view',
    title: 'Your profile was viewed',
    message: 'Emily Zhang viewed your profile',
    link: '/profile/profile-4',
    read: true,
    createdAt: '2024-03-21T18:30:00Z',
    metadata: {
      viewerId: 'profile-4'
    }
  },
  {
    id: 'notif-5',
    userId: 'user-1',
    type: 'post_interest',
    title: 'Interest in your post',
    message: '5 new views on "Senior Full-Stack Engineer for Creator Platform"',
    link: '/posts/post-1',
    read: true,
    createdAt: '2024-03-21T15:00:00Z',
    metadata: {
      postId: 'post-1',
      viewCount: 5
    }
  },
  {
    id: 'notif-6',
    userId: 'user-1',
    type: 'review',
    title: 'New review received',
    message: 'Marcus Johnson left you a 5-star review',
    link: '/profile/profile-1#reviews',
    read: true,
    createdAt: '2024-03-20T14:00:00Z',
    metadata: {
      reviewerId: 'profile-5',
      rating: 5
    }
  },
  {
    id: 'notif-7',
    userId: 'user-1',
    type: 'system',
    title: 'Welcome to the platform!',
    message: 'Complete your profile to increase your visibility',
    link: '/settings/profile',
    read: true,
    createdAt: '2024-01-15T10:00:00Z'
  }
];

export const getUnreadCount = (userId: string) =>
  notifications.filter(n => n.userId === userId && !n.read).length;

export const getUserNotifications = (userId: string) =>
  notifications
    .filter(n => n.userId === userId)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
