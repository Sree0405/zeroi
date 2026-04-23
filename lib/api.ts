import type {
  Profile,
  Post,
  Conversation,
  Message,
  Notification,
  SearchFilters,
  SearchResult,
  DashboardStats,
  ApiResponse,
  PaginatedResponse
} from '@/types';

import {
  profiles,
  currentProfile,
  featuredProfiles,
  providerProfiles
} from '@/data/profiles';

import {
  posts,
  getPostsByAuthor,
  getOpenPosts,
  getPostsByType
} from '@/data/posts';

import {
  conversations,
  messages,
  getConversation,
  getConversationMessages,
  getUserConversations
} from '@/data/conversations';

import {
  notifications,
  getUnreadCount,
  getUserNotifications
} from '@/data/notifications';

import { allSkills, trendingSkills } from '@/data/skills';

// Simulate network delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// ============ Profile APIs ============

export async function getProfiles(
  page = 1,
  pageSize = 10
): Promise<PaginatedResponse<Profile>> {
  await delay(100);
  const start = (page - 1) * pageSize;
  const end = start + pageSize;
  const data = profiles.slice(start, end);
  
  return {
    data,
    total: profiles.length,
    page,
    pageSize,
    hasMore: end < profiles.length
  };
}

export async function getProfileById(id: string): Promise<ApiResponse<Profile | null>> {
  await delay(50);
  const profile = profiles.find(p => p.id === id);
  
  return {
    data: profile || null,
    success: !!profile,
    message: profile ? undefined : 'Profile not found'
  };
}

export async function getCurrentProfile(): Promise<ApiResponse<Profile>> {
  await delay(50);
  return {
    data: currentProfile,
    success: true
  };
}

export async function getFeaturedProfiles(): Promise<ApiResponse<Profile[]>> {
  await delay(100);
  return {
    data: featuredProfiles,
    success: true
  };
}

export async function getProviderProfiles(): Promise<ApiResponse<Profile[]>> {
  await delay(100);
  return {
    data: providerProfiles,
    success: true
  };
}

export async function getRecentlyActiveProfiles(limit = 5): Promise<ApiResponse<Profile[]>> {
  await delay(100);
  const sorted = [...profiles].sort(
    (a, b) => new Date(b.activity.lastActive).getTime() - new Date(a.activity.lastActive).getTime()
  );
  return {
    data: sorted.slice(0, limit),
    success: true
  };
}

export async function getSuggestedProfiles(
  currentUserId: string,
  limit = 5
): Promise<ApiResponse<Profile[]>> {
  await delay(150);
  const suggested = profiles
    .filter(p => p.id !== currentUserId)
    .sort((a, b) => (b.rating || 0) - (a.rating || 0))
    .slice(0, limit);
    
  return {
    data: suggested,
    success: true
  };
}

// ============ Search APIs ============

export async function searchProfiles(
  filters: SearchFilters,
  page = 1,
  pageSize = 10
): Promise<PaginatedResponse<SearchResult>> {
  await delay(200);
  
  let filtered = [...profiles];
  
  // Apply filters
  if (filters.role && filters.role !== 'all') {
    filtered = filtered.filter(p => p.role === filters.role);
  }
  
  if (filters.skills && filters.skills.length > 0) {
    filtered = filtered.filter(p =>
      filters.skills!.some(skill =>
        p.skills.some(s => s.name.toLowerCase() === skill.toLowerCase())
      )
    );
  }
  
  if (filters.availability && filters.availability.length > 0) {
    filtered = filtered.filter(p => filters.availability!.includes(p.availability));
  }
  
  if (filters.query) {
    const query = filters.query.toLowerCase();
    filtered = filtered.filter(p =>
      p.name.toLowerCase().includes(query) ||
      p.bio.toLowerCase().includes(query) ||
      p.headline?.toLowerCase().includes(query) ||
      p.skills.some(s => s.name.toLowerCase().includes(query))
    );
  }
  
  if (filters.budgetMin !== undefined) {
    filtered = filtered.filter(p => p.preferences.budget.max >= filters.budgetMin!);
  }
  
  if (filters.budgetMax !== undefined) {
    filtered = filtered.filter(p => p.preferences.budget.min <= filters.budgetMax!);
  }
  
  if (filters.remoteOnly) {
    filtered = filtered.filter(p => p.preferences.remoteOnly);
  }
  
  // Sort
  switch (filters.sortBy) {
    case 'rating':
      filtered.sort((a, b) => (b.rating || 0) - (a.rating || 0));
      break;
    case 'recent':
      filtered.sort((a, b) => 
        new Date(b.activity.lastActive).getTime() - new Date(a.activity.lastActive).getTime()
      );
      break;
    case 'active':
      filtered.sort((a, b) => b.activity.responseRate - a.activity.responseRate);
      break;
    default:
      // relevance - featured first, then by rating
      filtered.sort((a, b) => {
        if (a.featured !== b.featured) return b.featured ? 1 : -1;
        return (b.rating || 0) - (a.rating || 0);
      });
  }
  
  // Calculate match scores
  const results: SearchResult[] = filtered.map(profile => {
    const ZEROIeasons: string[] = [];
    let matchScore = 70; // Base score
    
    if (profile.verified) {
      matchScore += 5;
      ZEROIeasons.push('Verified profile');
    }
    
    if (profile.featured) {
      matchScore += 5;
      ZEROIeasons.push('Featured provider');
    }
    
    if (profile.availability === 'available') {
      matchScore += 5;
      ZEROIeasons.push('Available now');
    }
    
    if (profile.activity.responseRate > 90) {
      matchScore += 5;
      ZEROIeasons.push('Fast responder');
    }
    
    if (filters.skills && filters.skills.length > 0) {
      const matchedSkills = profile.skills.filter(s =>
        filters.skills!.some(skill => s.name.toLowerCase() === skill.toLowerCase())
      );
      const skillBonus = Math.min(10, matchedSkills.length * 3);
      matchScore += skillBonus;
      if (matchedSkills.length > 0) {
        ZEROIeasons.push(`${matchedSkills.length} skill match${matchedSkills.length > 1 ? 'es' : ''}`);
      }
    }
    
    return {
      profile,
      matchScore: Math.min(99, matchScore),
      ZEROIeasons
    };
  });
  
  // Sort by match score
  results.sort((a, b) => b.matchScore - a.matchScore);
  
  const start = (page - 1) * pageSize;
  const end = start + pageSize;
  const paginatedData = results.slice(start, end);
  
  return {
    data: paginatedData,
    total: results.length,
    page,
    pageSize,
    hasMore: end < results.length
  };
}

// ============ Post APIs ============

export async function getPosts(
  page = 1,
  pageSize = 10
): Promise<PaginatedResponse<Post>> {
  await delay(100);
  const openPosts = getOpenPosts();
  const start = (page - 1) * pageSize;
  const end = start + pageSize;
  
  return {
    data: openPosts.slice(start, end),
    total: openPosts.length,
    page,
    pageSize,
    hasMore: end < openPosts.length
  };
}

export async function getPostById(id: string): Promise<ApiResponse<Post | null>> {
  await delay(50);
  const post = posts.find(p => p.id === id);
  
  return {
    data: post || null,
    success: !!post,
    message: post ? undefined : 'Post not found'
  };
}

export async function getMyPosts(authorId: string): Promise<ApiResponse<Post[]>> {
  await delay(100);
  return {
    data: getPostsByAuthor(authorId),
    success: true
  };
}

export async function getPostsByCategory(type: Post['type']): Promise<ApiResponse<Post[]>> {
  await delay(100);
  return {
    data: getPostsByType(type),
    success: true
  };
}

export async function createPost(post: Omit<Post, 'id' | 'createdAt' | 'updatedAt'>): Promise<ApiResponse<Post>> {
  await delay(200);
  const newPost: Post = {
    ...post,
    id: `post-${Date.now()}`,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  
  return {
    data: newPost,
    success: true,
    message: 'Post created successfully'
  };
}

// ============ Chat APIs ============

export async function getConversations(userId: string): Promise<ApiResponse<Conversation[]>> {
  await delay(100);
  return {
    data: getUserConversations(userId),
    success: true
  };
}

export async function getConversationById(id: string): Promise<ApiResponse<Conversation | null>> {
  await delay(50);
  const conversation = getConversation(id);
  
  return {
    data: conversation || null,
    success: !!conversation,
    message: conversation ? undefined : 'Conversation not found'
  };
}

export async function getMessages(conversationId: string): Promise<ApiResponse<Message[]>> {
  await delay(100);
  return {
    data: getConversationMessages(conversationId),
    success: true
  };
}

export async function sendMessage(
  conversationId: string,
  senderId: string,
  content: string
): Promise<ApiResponse<Message>> {
  await delay(150);
  
  const newMessage: Message = {
    id: `msg-${Date.now()}`,
    conversationId,
    senderId,
    content,
    timestamp: new Date().toISOString(),
    status: 'sent'
  };
  
  return {
    data: newMessage,
    success: true
  };
}

// ============ Notification APIs ============

export async function getNotifications(userId: string): Promise<ApiResponse<Notification[]>> {
  await delay(100);
  return {
    data: getUserNotifications(userId),
    success: true
  };
}

export async function getNotificationCount(userId: string): Promise<ApiResponse<number>> {
  await delay(50);
  return {
    data: getUnreadCount(userId),
    success: true
  };
}

export async function markNotificationAsRead(id: string): Promise<ApiResponse<boolean>> {
  await delay(50);
  return {
    data: true,
    success: true
  };
}

// ============ Skills APIs ============

export async function getAllSkills(): Promise<ApiResponse<string[]>> {
  await delay(50);
  return {
    data: allSkills,
    success: true
  };
}

export async function getTrendingSkills(): Promise<ApiResponse<string[]>> {
  await delay(50);
  return {
    data: trendingSkills,
    success: true
  };
}

// ============ Dashboard APIs ============

export async function getDashboardStats(userId: string): Promise<ApiResponse<DashboardStats>> {
  await delay(150);
  
  return {
    data: {
      profileViews: 1247,
      profileViewsChange: 12.5,
      messages: 34,
      messagesChange: 8.3,
      applications: 24,
      applicationsChange: -5.2,
      savedProfiles: 18
    },
    success: true
  };
}

// ============ Saved Profiles APIs ============

const savedProfileIds = new Set(['profile-2', 'profile-3', 'profile-5']);

export async function getSavedProfiles(userId: string): Promise<ApiResponse<Profile[]>> {
  await delay(100);
  const saved = profiles.filter(p => savedProfileIds.has(p.id));
  return {
    data: saved,
    success: true
  };
}

export async function saveProfile(profileId: string): Promise<ApiResponse<boolean>> {
  await delay(50);
  savedProfileIds.add(profileId);
  return {
    data: true,
    success: true
  };
}

export async function unsaveProfile(profileId: string): Promise<ApiResponse<boolean>> {
  await delay(50);
  savedProfileIds.delete(profileId);
  return {
    data: true,
    success: true
  };
}

export async function isProfileSaved(profileId: string): Promise<ApiResponse<boolean>> {
  await delay(25);
  return {
    data: savedProfileIds.has(profileId),
    success: true
  };
}

// Temporary compatibility export for UI pages that still expect namespaced api methods.
export const api = {
  profiles: {
    list: async ({ limit = 10 }: { limit?: number } = {}) => {
      const result = await getProfiles(1, limit);
      return result.data.map((profile) => ({
        ...profile,
        displayName: profile.name,
        title: profile.headline ?? profile.bio
      }));
    }
  },
  notifications: {
    list: async (userId = 'user-1') => {
      const result = await getNotifications(userId);
      return result.data.map((notification) => ({
        ...notification,
        content: notification.message,
        fromName: 'Platform',
        fromAvatar: '/placeholder.svg'
      }));
    },
    markAsRead: async (id: string) => {
      await markNotificationAsRead(id);
      return true;
    },
    markAllAsRead: async () => true
  },
  conversations: {
    list: async (userId = 'profile-1') => {
      const result = await getConversations(userId);
      return result.data.map((conversation) => {
        const participant =
          conversation.participants.find((profile) => profile.id !== userId) ??
          conversation.participants[0];

        return {
          ...conversation,
          participantName: participant?.name ?? 'Unknown',
          participantAvatar: participant?.avatar ?? '/placeholder.svg',
          isOnline: participant?.availability === 'available',
          lastMessage: conversation.lastMessage?.content ?? '',
          lastMessageAt: conversation.lastMessage?.timestamp ?? conversation.updatedAt
        };
      });
    }
  },
  messages: {
    list: async (conversationId: string) => {
      const result = await getMessages(conversationId);
      return result.data.map((message) => ({
        ...message,
        createdAt: message.timestamp
      }));
    },
    send: async (conversationId: string, content: string) => {
      const result = await sendMessage(conversationId, 'current-user', content);
      return {
        ...result.data,
        createdAt: result.data.timestamp
      };
    }
  }
};
