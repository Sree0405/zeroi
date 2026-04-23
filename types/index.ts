// Core User Types
export interface User {
  id: string;
  email: string;
  name: string;
  avatar: string;
  role: 'founder' | 'provider';
  createdAt: string;
  updatedAt: string;
}

// Skill with proficiency level
export interface Skill {
  name: string;
  level: 'beginner' | 'intermediate' | 'advanced' | 'expert';
  yearsOfExperience?: number;
}

// Experience entry
export interface Experience {
  id: string;
  title: string;
  company: string;
  duration: string;
  startDate: string;
  endDate?: string;
  description: string;
  current?: boolean;
}

// Portfolio/Case study entry
export interface PortfolioItem {
  id: string;
  title: string;
  problem: string;
  solution: string;
  outcome: string;
  images?: string[];
  link?: string;
  tags?: string[];
}

// User preferences
export interface Preferences {
  budget: {
    min: number;
    max: number;
    currency: string;
  };
  workType: ('full-time' | 'part-time' | 'contract' | 'project-based')[];
  timezone: string;
  remoteOnly: boolean;
}

// Activity indicators
export interface Activity {
  lastActive: string;
  responseTime: string;
  responseRate: number;
  completedProjects: number;
}

// Full Profile
export interface Profile {
  id: string;
  userId: string;
  name: string;
  role: 'founder' | 'provider';
  avatar: string;
  coverImage?: string;
  bio: string;
  headline?: string;
  location?: string;
  website?: string;
  skills: Skill[];
  experience: Experience[];
  portfolio: PortfolioItem[];
  availability: 'available' | 'busy' | 'unavailable';
  preferences: Preferences;
  activity: Activity;
  verified?: boolean;
  featured?: boolean;
  rating?: number;
  reviewCount?: number;
}

// Post types
export type PostType = 'job' | 'project' | 'collaboration' | 'service';
export type PostStatus = 'open' | 'in-progress' | 'closed';

export interface Post {
  id: string;
  authorId: string;
  author: Profile;
  type: PostType;
  title: string;
  description: string;
  requirements?: string[];
  budget?: {
    min: number;
    max: number;
    currency: string;
    type: 'fixed' | 'hourly';
  };
  skills: string[];
  duration?: string;
  location?: string;
  remote: boolean;
  status: PostStatus;
  applicants?: number;
  views?: number;
  createdAt: string;
  updatedAt: string;
  deadline?: string;
}

// Chat/Messaging types
export interface Conversation {
  id: string;
  participants: Profile[];
  lastMessage: Message | null;
  unreadCount: number;
  createdAt: string;
  updatedAt: string;
  archived?: boolean;
  pinned?: boolean;
}

export type MessageStatus = 'sending' | 'sent' | 'delivered' | 'read' | 'failed';

export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  content: string;
  timestamp: string;
  status: MessageStatus;
  attachments?: Attachment[];
  replyTo?: string;
  edited?: boolean;
}

export interface Attachment {
  id: string;
  type: 'image' | 'file' | 'link';
  url: string;
  name: string;
  size?: number;
}

// Notification types
export type NotificationType = 
  | 'message' 
  | 'application' 
  | 'match' 
  | 'review' 
  | 'system' 
  | 'profile_view'
  | 'post_interest';

export interface Notification {
  id: string;
  userId: string;
  type: NotificationType;
  title: string;
  message: string;
  link?: string;
  read: boolean;
  createdAt: string;
  metadata?: Record<string, unknown>;
}

// Search types
export interface SearchFilters {
  query?: string;
  role?: 'founder' | 'provider' | 'all';
  skills?: string[];
  availability?: Profile['availability'][];
  budgetMin?: number;
  budgetMax?: number;
  workType?: Preferences['workType'];
  location?: string;
  remoteOnly?: boolean;
  sortBy?: 'relevance' | 'rating' | 'recent' | 'active';
}

export interface SearchResult {
  profile: Profile;
  matchScore: number;
  ZEROIeasons: string[];
}

// Dashboard stats
export interface DashboardStats {
  profileViews: number;
  profileViewsChange: number;
  messages: number;
  messagesChange: number;
  applications: number;
  applicationsChange: number;
  savedProfiles: number;
}

// API Response types
export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  hasMore: boolean;
}
