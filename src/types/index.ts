// Enums matching backend Prisma schema
export type Role = 'HIRER' | 'INFLUENCER';
export type Platform = 'INSTAGRAM' | 'YOUTUBE' | 'TIKTOK' | 'TWITTER' | 'FACEBOOK' | 'LINKEDIN';
export type CampaignStatus = 'DRAFT' | 'ACTIVE' | 'PAUSED' | 'CLOSED' | 'COMPLETED';
export type ApplicationStatus = 'PENDING' | 'SHORTLISTED' | 'REJECTED' | 'ACCEPTED' | 'WITHDRAWN';
export type OfferStatus = 'PENDING' | 'ACCEPTED' | 'DECLINED' | 'COUNTER_OFFERED' | 'REVISED' | 'EXPIRED' | 'COMPLETED';
export type ContentStatus = 'DRAFT' | 'SUBMITTED' | 'IN_REVIEW' | 'REVISION_REQUESTED' | 'APPROVED' | 'REJECTED';
export type PaymentStatus = 'ESCROW_PENDING' | 'ESCROW_HELD' | 'RELEASED' | 'REFUNDED' | 'FAILED';

// Models
export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: Role;
  profileImageUrl?: string;
  createdAt: string;
}

export interface HirerProfile {
  id: string;
  userId: string;
  companyName: string;
  industry?: string;
  website?: string;
  description?: string;
  logoUrl?: string;
  gstNumber?: string;
  city?: string;
  state?: string;
  verified: boolean;
}

export interface InfluencerProfile {
  id: string;
  userId: string;
  bio?: string;
  platforms: Platform[];
  niches: string[];
  followersCount: number;
  engagementRate: number;
  portfolioUrls: string[];
  rateCardMin?: number;
  rateCardMax?: number;
  city?: string;
  state?: string;
  verified: boolean;
  user?: User;
}

export interface Campaign {
  id: string;
  hirerId: string;
  title: string;
  description: string;
  platform: Platform;
  campaignType?: string;
  deliverables: string[];
  budgetMin: number;
  budgetMax: number;
  requirements: string[];
  hashtags: string[];
  contentDos?: string;
  contentDonts?: string;
  startDate?: string;
  endDate?: string;
  status: CampaignStatus;
  createdAt: string;
  hirer?: { companyName: string; logoUrl?: string; verified: boolean };
  _count?: { applications: number };
}

export interface Application {
  id: string;
  campaignId: string;
  influencerId: string;
  pitchNote?: string;
  proposedRate?: number;
  status: ApplicationStatus;
  createdAt: string;
  influencer?: InfluencerProfile & { user: User };
  campaign?: Campaign;
}

export interface Offer {
  id: string;
  campaignId: string;
  hirerId: string;
  influencerId: string;
  applicationId?: string;
  deliverables: { type: string; quantity: number; description?: string }[];
  agreedRate: number;
  milestones: { title: string; amount: number; dueDate?: string }[];
  timeline: { label: string; date: string }[];
  status: OfferStatus;
  notes?: string;
  createdAt: string;
  campaign?: Campaign;
  hirer?: HirerProfile;
  influencer?: InfluencerProfile & { user: User };
}

export interface Message {
  id: string;
  offerId: string;
  senderId: string;
  content: string;
  type: 'TEXT' | 'SYSTEM' | 'OFFER_UPDATE';
  createdAt: string;
  sender?: User;
}

export interface ContentSubmission {
  id: string;
  offerId: string;
  influencerId: string;
  mediaUrls: string[];
  caption?: string;
  notes?: string;
  contentLink?: string;
  status: ContentStatus;
  feedback?: string;
  createdAt: string;
}

export interface Payment {
  id: string;
  offerId: string;
  amount: number;
  status: PaymentStatus;
  milestoneIndex?: number;
  razorpayOrderId?: string;
  paidAt?: string;
  createdAt: string;
}

export interface Review {
  id: string;
  offerId: string;
  reviewerId: string;
  revieweeId: string;
  rating: number;
  comment?: string;
  tags: string[];
  createdAt: string;
  reviewer?: User;
}

export interface Notification {
  id: string;
  userId: string;
  type: string;
  title: string;
  body: string;
  data?: Record<string, string>;
  read: boolean;
  createdAt: string;
}

// API response envelope
export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export interface PaginatedResponse<T> {
  success: boolean;
  message: string;
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// Auth
export interface AuthTokens {
  token: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  name: string;
  email: string;
  phone?: string;
  password: string;
  role: Role;
}
