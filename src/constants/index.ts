// API Configuration
export const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';
export const API_TIMEOUT = 30000;

// Firebase Configuration
export const FIREBASE_CONFIG = {
  apiKey: process.env.REACT_APP_FIREBASE_API_KEY || '',
  authDomain: process.env.REACT_APP_FIREBASE_AUTH_DOMAIN || '',
  projectId: process.env.REACT_APP_FIREBASE_PROJECT_ID || '',
  storageBucket: process.env.REACT_APP_FIREBASE_STORAGE_BUCKET || '',
  messagingSenderId: process.env.REACT_APP_FIREBASE_MESSAGING_SENDER_ID || '',
  appId: process.env.REACT_APP_FIREBASE_APP_ID || '',
};

// OAuth Configuration
export const LINKEDIN_CONFIG = {
  clientId: process.env.REACT_APP_LINKEDIN_CLIENT_ID || '',
  clientSecret: process.env.REACT_APP_LINKEDIN_CLIENT_SECRET || '',
  redirectUri: process.env.REACT_APP_LINKEDIN_REDIRECT_URI || '',
};

// Payment Configuration
export const STRIPE_CONFIG = {
  publishableKey: process.env.REACT_APP_STRIPE_PUBLISHABLE_KEY || '',
};

export const PAYPAL_CONFIG = {
  clientId: process.env.REACT_APP_PAYPAL_CLIENT_ID || '',
  mode: process.env.REACT_APP_PAYPAL_MODE || 'sandbox',
};

// App Constants
export const APP_NAME = 'Blue Ocean';
export const APP_VERSION = '0.1.0';

// User Roles
export const USER_ROLES = {
  FREELANCER: 'freelancer',
  COMPANY: 'company',
} as const;

// Job Types
export const JOB_TYPES = {
  FULL_TIME: 'full-time',
  PART_TIME: 'part-time',
  CONTRACT: 'contract',
  FREELANCE: 'freelance',
} as const;

// Job Locations
export const JOB_LOCATIONS = {
  REMOTE: 'remote',
  ONSITE: 'onsite',
  HYBRID: 'hybrid',
} as const;

// Job Status
export const JOB_STATUS = {
  ACTIVE: 'active',
  CLOSED: 'closed',
  FILLED: 'filled',
} as const;

// Application Status
export const APPLICATION_STATUS = {
  PENDING: 'pending',
  SHORTLISTED: 'shortlisted',
  INTERVIEW: 'interview',
  REJECTED: 'rejected',
  ACCEPTED: 'accepted',
} as const;

// Contract Status
export const CONTRACT_STATUS = {
  DRAFT: 'draft',
  PENDING: 'pending',
  ACTIVE: 'active',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
} as const;

// Payment Status
export const PAYMENT_STATUS = {
  PENDING: 'pending',
  PROCESSING: 'processing',
  COMPLETED: 'completed',
  FAILED: 'failed',
  REFUNDED: 'refunded',
} as const;

// Subscription Plans
export const SUBSCRIPTION_PLANS = {
  WEEKLY: 'weekly',
  MONTHLY: 'monthly',
  YEARLY: 'yearly',
} as const;

// Availability Types
export const AVAILABILITY_TYPES = {
  FULL_TIME: 'full-time',
  PART_TIME: 'part-time',
  CONTRACT: 'contract',
} as const;

// Platform Fee
export const PLATFORM_FEE_PERCENTAGE = 5;

// Pagination
export const DEFAULT_PAGE_SIZE = 20;
export const MAX_PAGE_SIZE = 100;

// Validation Rules
export const VALIDATION = {
  MIN_PASSWORD_LENGTH: 8,
  MIN_BIO_LENGTH: 10,
  MAX_BIO_LENGTH: 500,
  MIN_HOURLY_RATE: 5,
  MAX_HOURLY_RATE: 10000,
  MIN_BUDGET: 100,
  MAX_BUDGET: 1000000,
  MIN_RATING: 1,
  MAX_RATING: 5,
} as const;

// Error Messages
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network error. Please check your connection.',
  INVALID_CREDENTIALS: 'Invalid email or password.',
  USER_NOT_FOUND: 'User not found.',
  EMAIL_ALREADY_EXISTS: 'Email already registered.',
  INVALID_EMAIL: 'Invalid email address.',
  WEAK_PASSWORD: 'Password must be at least 8 characters.',
  UNAUTHORIZED: 'Unauthorized access.',
  FORBIDDEN: 'Access forbidden.',
  NOT_FOUND: 'Resource not found.',
  SERVER_ERROR: 'Server error. Please try again later.',
  VALIDATION_ERROR: 'Validation error.',
  UNKNOWN_ERROR: 'An unknown error occurred.',
} as const;

// Success Messages
export const SUCCESS_MESSAGES = {
  LOGIN_SUCCESS: 'Logged in successfully.',
  LOGOUT_SUCCESS: 'Logged out successfully.',
  REGISTRATION_SUCCESS: 'Account created successfully.',
  PROFILE_UPDATED: 'Profile updated successfully.',
  JOB_POSTED: 'Job posted successfully.',
  APPLICATION_SUBMITTED: 'Application submitted successfully.',
  CONTRACT_SIGNED: 'Contract signed successfully.',
  PAYMENT_COMPLETED: 'Payment completed successfully.',
} as const;

// Routes
export const ROUTES = {
  // Auth
  LOGIN: 'Login',
  REGISTER: 'Register',
  FORGOT_PASSWORD: 'ForgotPassword',
  ROLE_SELECTION: 'RoleSelection',
  ONBOARDING: 'Onboarding',

  // Freelancer
  FREELANCER_HOME: 'FreelancerHome',
  FREELANCER_PROFILE: 'FreelancerProfile',
  JOB_LISTING: 'JobListing',
  JOB_DETAIL: 'JobDetail',
  APPLICATION_FORM: 'ApplicationForm',

  // Company
  COMPANY_HOME: 'CompanyHome',
  COMPANY_PROFILE: 'CompanyProfile',
  JOB_POSTING: 'JobPosting',
  APPLICATIONS: 'Applications',
  APPLICATION_DETAIL: 'ApplicationDetail',

  // Shared
  CHAT: 'Chat',
  CHAT_LIST: 'ChatList',
  CONTRACTS: 'Contracts',
  CONTRACT_DETAIL: 'ContractDetail',
  PAYMENTS: 'Payments',
  SETTINGS: 'Settings',
  NOTIFICATIONS: 'Notifications',
} as const;

// Notification Types
export const NOTIFICATION_TYPES = {
  APPLICATION_RECEIVED: 'application_received',
  INTERVIEW_SCHEDULED: 'interview_scheduled',
  PAYMENT_RELEASED: 'payment_released',
  MESSAGE_RECEIVED: 'message_received',
  STATUS_UPDATE: 'status_update',
} as const;

// Rating Criteria
export const RATING_CRITERIA = {
  COMMUNICATION: 'communication',
  QUALITY: 'quality',
  TIMELINESS: 'timeliness',
} as const;

// Currencies
export const CURRENCIES = {
  USD: 'USD',
  EUR: 'EUR',
  GBP: 'GBP',
  INR: 'INR',
  AUD: 'AUD',
} as const;

// Date Formats
export const DATE_FORMATS = {
  DISPLAY: 'MMM dd, yyyy',
  DISPLAY_WITH_TIME: 'MMM dd, yyyy HH:mm',
  INPUT: 'yyyy-MM-dd',
  ISO: "yyyy-MM-dd'T'HH:mm:ss.SSSxxx",
} as const;

// Debounce Delays
export const DEBOUNCE_DELAYS = {
  SEARCH: 300,
  INPUT: 500,
  SCROLL: 200,
} as const;
