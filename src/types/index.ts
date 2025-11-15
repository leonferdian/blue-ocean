// User Types
export type UserRole = 'freelancer' | 'company';
export type UserAvailability = 'full-time' | 'part-time' | 'contract';
export type SubscriptionPlan = 'weekly' | 'monthly' | 'yearly';

export interface UserProfile {
  name: string;
  avatar: string;
  linkedinId?: string;
  phone?: string;
  location: string;
  timezone: string;
}

export interface FreelancerData {
  skills: string[];
  hourlyRate: number;
  portfolio: Array<{ title: string; url: string }>;
  bio: string;
  availability: UserAvailability;
}

export interface CompanyData {
  companyName: string;
  industry: string;
  size: string;
  verified: boolean;
  subscriptionPlan: SubscriptionPlan;
  subscriptionEndDate: number;
  calendlyLink?: string;
  organizationChart?: Record<string, unknown>;
}

export interface User {
  uid: string;
  role: UserRole;
  email: string;
  profile: UserProfile;
  freelancerData?: FreelancerData;
  companyData?: CompanyData;
  createdAt: number;
  updatedAt: number;
}

// Job Types
export type JobType = 'full-time' | 'part-time' | 'contract' | 'freelance';
export type JobLocation = 'remote' | 'onsite' | 'hybrid';
export type JobStatus = 'active' | 'closed' | 'filled';

export interface JobRequirements {
  skills: string[];
  experienceLevel: string;
  optionalSkills: string[];
}

export interface JobBudget {
  min: number;
  max: number;
  currency: string;
}

export interface AISuggestions {
  recommendedSkills: string[];
  salaryRange: { min: number; max: number };
}

export interface Job {
  jobId: string;
  companyId: string;
  title: string;
  description: string;
  requirements: JobRequirements;
  budget: JobBudget;
  location: JobLocation;
  jobType: JobType;
  applicationCount: number;
  deadline: number;
  renewalEnabled: boolean;
  status: JobStatus;
  aiSuggestions: AISuggestions;
  createdAt: number;
  updatedAt: number;
}

// Application Types
export type ApplicationStatus = 'pending' | 'shortlisted' | 'interview' | 'rejected' | 'accepted';

export interface InterviewSchedule {
  scheduledAt: number;
  meetingLink: string;
  status: 'scheduled' | 'completed' | 'cancelled';
}

export interface Application {
  applicationId: string;
  jobId: string;
  freelancerId: string;
  companyId: string;
  status: ApplicationStatus;
  matchScore: number;
  coverLetter?: string;
  proposedRate?: number;
  availableStartDate: number;
  interviewSchedule?: InterviewSchedule;
  appliedAt: number;
  updatedAt: number;
}

// Contract Types
export type PaymentSchedule = 'hourly' | 'milestone' | 'fixed';
export type ContractStatus = 'draft' | 'pending' | 'active' | 'completed' | 'cancelled';
export type EscrowStatus = 'pending' | 'active' | 'completed' | 'disputed';

export interface Milestone {
  description: string;
  amount: number;
  dueDate: number;
}

export interface ContractTerms {
  startDate: number;
  endDate?: number;
  paymentAmount: number;
  paymentSchedule: PaymentSchedule;
  milestones?: Milestone[];
}

export interface Signature {
  signed: boolean;
  signatureUrl: string;
  signedAt: number;
}

export interface ContractSignatures {
  freelancer: Signature;
  company: Signature;
}

export interface Escrow {
  depositedAmount: number;
  releasedAmount: number;
  status: EscrowStatus;
}

export interface Contract {
  contractId: string;
  jobId: string;
  freelancerId: string;
  companyId: string;
  terms: ContractTerms;
  signatures: ContractSignatures;
  escrow: Escrow;
  status: ContractStatus;
  createdAt: number;
  updatedAt: number;
}

// Payment Types
export type PaymentStatus = 'pending' | 'processing' | 'completed' | 'failed' | 'refunded';

export interface Payment {
  paymentId: string;
  contractId: string;
  amount: number;
  platformFee: number;
  netAmount: number;
  status: PaymentStatus;
  paymentMethod: string;
  stripePaymentId?: string;
  createdAt: number;
  completedAt?: number;
}

// Rating Types
export type RaterType = 'freelancer' | 'company';
export type RatingVisibility = 'public' | 'private';

export interface RatingCriteria {
  communication: number;
  quality: number;
  timeliness: number;
}

export interface Rating {
  ratingId: string;
  contractId: string;
  raterId: string;
  ratedId: string;
  raterType: RaterType;
  rating: number;
  review: string;
  criteria: RatingCriteria;
  visibility: RatingVisibility;
  createdAt: number;
}

// Auth Types
export interface AuthCredentials {
  email: string;
  password: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  hasMore: boolean;
}

// Notification Types
export type NotificationType =
  | 'application_received'
  | 'interview_scheduled'
  | 'payment_released'
  | 'message_received'
  | 'status_update';

export interface Notification {
  notificationId: string;
  userId: string;
  type: NotificationType;
  title: string;
  body: string;
  data: Record<string, unknown>;
  read: boolean;
  timestamp: number;
}

// Chat Types
export interface Message {
  messageId: string;
  senderId: string;
  text: string;
  timestamp: number;
  read: boolean;
}

export interface Chat {
  chatId: string;
  participants: string[];
  lastMessage: string;
  lastMessageAt: number;
  messages: Record<string, Message>;
}
