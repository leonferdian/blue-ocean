# Blue Ocean Platform - Development Architecture Prompt

## Project Overview
Build a dual-sided freelance platform connecting freelancers with companies. Core unique value: candidates cannot see competitor applications (no tender visibility), promoting confident applications.

---

## Tech Stack Requirements

### Core Technologies
- **Frontend**: React Native (Web + Mobile iOS/Android)
- **Backend**: Firebase Cloud Functions (Node.js)
- **Database**: 
  - Firestore (structured data: users, jobs, contracts)
  - Realtime Database (live features: chat, notifications, presence)
- **Authentication**: Firebase Auth + LinkedIn OAuth
- **Storage**: Firebase Storage (documents, signatures, portfolios)
- **Hosting**: Firebase Hosting (web app)

### Third-Party Integrations
- Stripe/PayPal (payment processing)
- Calendly API (interview scheduling)
- Google Calendar API (calendar sync)
- Google Meet API (video interviews)
- LinkedIn API (profile import, job posting)
- SendGrid/Twilio (email/SMS notifications)
- OpenAI API (AI assistant, skill matching)

### Development Tools
- TypeScript (type safety)
- ESLint + Prettier (code quality)
- Jest + React Native Testing Library (unit tests)
- Detox (E2E mobile testing)
- GitHub Actions (CI/CD)
- Firebase Emulator Suite (local testing)

---

## Project Structure

```
blue-ocean/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── common/          # Buttons, inputs, cards
│   │   ├── freelancer/      # Freelancer-specific components
│   │   └── company/         # Company-specific components
│   ├── screens/             # Screen/page components
│   │   ├── auth/            # Login, register, onboarding
│   │   ├── freelancer/      # Freelancer dashboard, profile
│   │   ├── company/         # Company dashboard, job posting
│   │   └── shared/          # Contracts, chat, settings
│   ├── navigation/          # Navigation configuration
│   ├── services/            # API calls, Firebase interactions
│   │   ├── auth.service.ts
│   │   ├── job.service.ts
│   │   ├── payment.service.ts
│   │   ├── ai.service.ts
│   │   └── notification.service.ts
│   ├── hooks/               # Custom React hooks
│   ├── utils/               # Helper functions
│   ├── constants/           # App constants, enums
│   ├── types/               # TypeScript type definitions
│   └── store/               # State management (Zustand/Redux)
├── functions/               # Firebase Cloud Functions
│   ├── src/
│   │   ├── triggers/        # Database triggers
│   │   ├── scheduled/       # Cron jobs
│   │   ├── api/             # HTTP endpoints
│   │   └── integrations/    # Third-party integrations
├── firestore.rules          # Firestore security rules
├── database.rules.json      # Realtime DB security rules
├── storage.rules            # Storage security rules
├── firebase.json            # Firebase configuration
├── .github/workflows/       # CI/CD pipelines
└── PROGRESS.md              # Development progress tracker
```

---

## Database Schema

### Firestore Collections

#### users
```typescript
{
  uid: string
  role: 'freelancer' | 'company'
  email: string
  profile: {
    name: string
    avatar: string
    linkedinId?: string
    phone?: string
    location: string
    timezone: string
  }
  // Role-specific data
  freelancerData?: {
    skills: string[]
    hourlyRate: number
    portfolio: { title: string, url: string }[]
    bio: string
    availability: 'full-time' | 'part-time' | 'contract'
  }
  companyData?: {
    companyName: string
    industry: string
    size: string
    verified: boolean
    subscriptionPlan: 'weekly' | 'monthly' | 'yearly'
    subscriptionEndDate: timestamp
    calendlyLink?: string
    organizationChart?: object
  }
  createdAt: timestamp
  updatedAt: timestamp
}
```

#### jobs
```typescript
{
  jobId: string
  companyId: string
  title: string
  description: string
  requirements: {
    skills: string[]
    experienceLevel: string
    optionalSkills: string[]
  }
  budget: {
    min: number
    max: number
    currency: string
  }
  location: 'remote' | 'onsite' | 'hybrid'
  jobType: 'full-time' | 'part-time' | 'contract' | 'freelance'
  applicationCount: number
  deadline: timestamp
  renewalEnabled: boolean
  status: 'active' | 'closed' | 'filled'
  aiSuggestions: {
    recommendedSkills: string[]
    salaryRange: { min: number, max: number }
  }
  createdAt: timestamp
  updatedAt: timestamp
}
```

#### applications
```typescript
{
  applicationId: string
  jobId: string
  freelancerId: string
  companyId: string
  status: 'pending' | 'shortlisted' | 'interview' | 'rejected' | 'accepted'
  matchScore: number  // AI-calculated 0-100
  coverLetter?: string
  proposedRate?: number
  availableStartDate: timestamp
  interviewSchedule?: {
    scheduledAt: timestamp
    meetingLink: string
    status: 'scheduled' | 'completed' | 'cancelled'
  }
  appliedAt: timestamp
  updatedAt: timestamp
}
```

#### contracts
```typescript
{
  contractId: string
  jobId: string
  freelancerId: string
  companyId: string
  terms: {
    startDate: timestamp
    endDate?: timestamp
    paymentAmount: number
    paymentSchedule: 'hourly' | 'milestone' | 'fixed'
    milestones?: { description: string, amount: number, dueDate: timestamp }[]
  }
  signatures: {
    freelancer: { signed: boolean, signatureUrl: string, signedAt: timestamp }
    company: { signed: boolean, signatureUrl: string, signedAt: timestamp }
  }
  escrow: {
    depositedAmount: number
    releasedAmount: number
    status: 'pending' | 'active' | 'completed' | 'disputed'
  }
  status: 'draft' | 'pending' | 'active' | 'completed' | 'cancelled'
  createdAt: timestamp
  updatedAt: timestamp
}
```

#### payments
```typescript
{
  paymentId: string
  contractId: string
  amount: number
  platformFee: number  // 5%
  netAmount: number
  status: 'pending' | 'processing' | 'completed' | 'failed' | 'refunded'
  paymentMethod: string
  stripePaymentId?: string
  createdAt: timestamp
  completedAt?: timestamp
}
```

#### ratings
```typescript
{
  ratingId: string
  contractId: string
  raterId: string  // who gave the rating
  ratedId: string  // who received the rating
  raterType: 'freelancer' | 'company'
  rating: number  // 1-5
  review: string
  criteria: {
    communication: number
    quality: number
    timeliness: number
  }
  visibility: 'public' | 'private'  // companies rate candidates (public), candidates rate companies (private - payment commitment only)
  createdAt: timestamp
}
```

### Realtime Database Structure

```
{
  "chats": {
    "<chatId>": {
      "participants": ["userId1", "userId2"],
      "lastMessage": "...",
      "lastMessageAt": timestamp,
      "messages": {
        "<messageId>": {
          "senderId": "userId",
          "text": "...",
          "timestamp": timestamp,
          "read": boolean
        }
      }
    }
  },
  "notifications": {
    "<userId>": {
      "<notificationId>": {
        "type": "application_received | interview_scheduled | payment_released",
        "title": "...",
        "body": "...",
        "data": {},
        "read": boolean,
        "timestamp": timestamp
      }
    }
  },
  "presence": {
    "<userId>": {
      "online": boolean,
      "lastSeen": timestamp
    }
  },
  "autoApplyTriggers": {
    "<freelancerId>": {
      "enabled": boolean,
      "triggers": {
        "skillMatchThreshold": 80,
        "budgetMin": number,
        "budgetMax": number,
        "locations": ["remote", "hybrid"],
        "industries": ["tech", "finance"],
        "autoApplyTime": "off-peak"
      }
    }
  }
}
```

---

## Development Phases

### Phase 1: Foundation Setup (Week 1)
**Manual Setup Required:**
- [ ] Create Firebase project
- [ ] Enable Authentication (Email, LinkedIn)
- [ ] Create Firestore database
- [ ] Create Realtime Database
- [ ] Enable Firebase Storage
- [ ] Configure Firebase Hosting
- [ ] Set up Stripe/PayPal accounts
- [ ] Obtain API keys (LinkedIn, Calendly, OpenAI, SendGrid, Twilio)

**Automated Development:**
- [ ] Initialize React Native project
- [ ] Configure Firebase SDK
- [ ] Set up project structure
- [ ] Configure TypeScript
- [ ] Set up ESLint + Prettier
- [ ] Create base navigation structure
- [ ] Implement authentication service
- [ ] Create reusable UI components library

**Pause Point**: Wait for Firebase project setup and API keys configuration

---

### Phase 2: Core Features - Authentication & Profiles (Week 2)
**Automated Development:**
- [ ] Build login/register screens
- [ ] Implement LinkedIn OAuth flow
- [ ] Create role selection (Freelancer/Company)
- [ ] Build freelancer profile creation flow
  - Skills input with AI suggestions
  - Portfolio upload
  - Hourly rate calculator
- [ ] Build company profile creation flow
  - Company verification
  - Subscription plan selection
  - Organization chart import (optional)
- [ ] Implement profile editing
- [ ] Create onboarding wizard with AI assistant

**Manual Setup Required:**
- [ ] Configure LinkedIn OAuth credentials
- [ ] Set up Firestore security rules for users collection
- [ ] Test authentication flows

**Pause Point**: Verify authentication and profile creation works correctly

---

### Phase 3: Job Posting & AI Matching (Week 3)
**Automated Development:**
- [ ] Build job posting form for companies
  - AI-powered skill requirement suggestions
  - Budget recommendation based on market rates
  - Renewal settings
- [ ] Implement job listing for companies (view applications)
- [ ] Create AI skill matching algorithm
  - Analyze job requirements
  - Calculate match scores (0-100)
  - Generate candidate shortlist
- [ ] Build candidate shortlisting dashboard
- [ ] Implement auto-apply trigger system
  - Trigger configuration UI
  - Background job processor
- [ ] Create AI assistant chat interface
  - Voice input/output
  - Text chat
  - Context-aware responses

**Manual Setup Required:**
- [ ] Configure OpenAI API key
- [ ] Set up Cloud Functions for AI processing
- [ ] Create Firestore indexes for queries

**Pause Point**: Test job posting and AI matching functionality

---

### Phase 4: Application System (Week 4)
**Automated Development:**
- [ ] Build job application flow for freelancers
  - No tender visibility (hide competitor count)
  - Application form
  - Cover letter editor
- [ ] Implement bot messaging system
  - Instant confirmation message
  - Status update notifications
  - Interview invitation messages
- [ ] Create application management for companies
  - View all applications
  - Filter and sort candidates
  - Shortlist/reject actions
- [ ] Build interview scheduling integration
  - Calendly link embedding
  - Google Meet direct creation
  - Calendar sync
- [ ] Implement reminder system
  - Email reminders (24h before)
  - SMS reminders (1h before)
  - In-app notifications

**Manual Setup Required:**
- [ ] Configure Calendly API credentials
- [ ] Set up Google Calendar/Meet API
- [ ] Configure SendGrid and Twilio
- [ ] Set up Cloud Functions for scheduled reminders

**Pause Point**: Test application submission and interview scheduling

---

### Phase 5: Contract & Payment System (Week 5)
**Automated Development:**
- [ ] Build contract generation system
  - Auto-populate from job/application data
  - Milestone breakdown
  - Terms and conditions template
- [ ] Implement digital signature module
  - Draw signature canvas
  - Upload signature image
  - PDF generation with signatures
- [ ] Create escrow payment system
  - Company deposit interface
  - Stripe/PayPal integration
  - 5% platform fee calculation
  - Milestone-based release
- [ ] Build payment dashboard
  - Transaction history
  - Invoice generation
  - Payout management
- [ ] Implement dispute resolution system
  - Dispute filing
  - Evidence submission
  - Admin review interface

**Manual Setup Required:**
- [ ] Configure Stripe/PayPal API credentials
- [ ] Set up webhook endpoints
- [ ] Configure payment security rules
- [ ] Test payment flows in sandbox

**Pause Point**: Thoroughly test payment and escrow functionality

---

### Phase 6: Rating & External Tools (Week 6)
**Automated Development:**
- [ ] Build dual rating system
  - Companies rate freelancers (public/visible)
  - Freelancers rate companies (private/payment commitment)
- [ ] Implement rating display logic
  - Show ratings on profiles
  - Calculate average scores
- [ ] Integrate external sourcing tools
  - ContactOut API integration
  - ZoomInfo API integration
  - Candidate search from LinkedIn
  - Email/phone outreach tools
- [ ] Build chat system using Realtime Database
  - Real-time messaging
  - Message history
  - Read receipts
  - Typing indicators
- [ ] Implement notification system
  - Real-time notifications
  - Push notifications (mobile)
  - Email notifications

**Manual Setup Required:**
- [ ] Obtain ContactOut/ZoomInfo API keys
- [ ] Configure push notification certificates
- [ ] Set up Realtime Database security rules

**Pause Point**: Test rating system and external integrations

---

### Phase 7: Analytics & Admin Panel (Week 7)
**Automated Development:**
- [ ] Build analytics dashboard
  - User growth metrics
  - Job posting trends
  - Application success rates
  - Revenue tracking
  - Platform fee calculations
- [ ] Create admin panel
  - User management
  - Job moderation
  - Dispute resolution
  - Platform settings
  - Subscription management
- [ ] Implement reporting system
  - Generate PDF reports
  - Export data (CSV/Excel)
- [ ] Build help center
  - FAQ sections
  - Tutorial videos
  - Support ticket system

**Automated Testing:**
- [ ] Write unit tests (Jest)
- [ ] Write integration tests
- [ ] Run E2E tests (Detox)

---

### Phase 8: QA Testing (Week 8)
**Manual Testing Checklist:**
- [ ] Test user registration flows (both roles)
- [ ] Test LinkedIn OAuth
- [ ] Test job posting and editing
- [ ] Test application submission
- [ ] Test auto-apply triggers
- [ ] Test interview scheduling (Calendly + Google Meet)
- [ ] Test contract generation and signing
- [ ] Test payment flows (deposit, release, refund)
- [ ] Test rating system (visibility rules)
- [ ] Test chat and notifications
- [ ] Test external tool integrations
- [ ] Cross-browser testing (Web)
- [ ] Cross-device testing (iOS/Android)
- [ ] Performance testing (load time, API response)
- [ ] Security testing (auth, data access)

**Bug Fixes:**
- [ ] Fix critical bugs (P0)
- [ ] Fix major bugs (P1)
- [ ] Fix minor bugs (P2)
- [ ] Document known issues

---

### Phase 9: CI/CD Setup (Week 9)
**Automated Setup:**
- [ ] Configure GitHub Actions workflows
  - Build and test on push
  - Lint and format check
  - Run unit tests
  - Run E2E tests
- [ ] Set up staging environment
  - Firebase staging project
  - Separate database
  - Test API keys
- [ ] Configure deployment pipelines
  - Auto-deploy to staging on merge to develop
  - Manual deploy to production
- [ ] Set up monitoring
  - Firebase Analytics
  - Crashlytics
  - Performance Monitoring
  - Error tracking (Sentry)

**Manual Setup Required:**
- [ ] Create production Firebase project
- [ ] Configure production API keys
- [ ] Set up domain and SSL
- [ ] Configure app store accounts (iOS/Android)

**Pause Point**: Review CI/CD pipeline and monitoring setup

---

### Phase 10: Production Deployment (Week 10)
**Pre-Deployment Checklist:**
- [ ] All tests passing
- [ ] Security rules reviewed
- [ ] API keys configured (production)
- [ ] Backup strategy in place
- [ ] Rollback plan documented
- [ ] Support team trained
- [ ] Legal documents ready (Terms, Privacy)
- [ ] Marketing materials prepared

**Deployment Steps:**
- [ ] Deploy Firebase Cloud Functions
- [ ] Deploy Firestore indexes
- [ ] Deploy security rules
- [ ] Deploy web app to Firebase Hosting
- [ ] Submit iOS app to App Store
- [ ] Submit Android app to Play Store
- [ ] Configure production domain
- [ ] Set up CDN (if needed)
- [ ] Enable monitoring and alerts

**Post-Deployment:**
- [ ] Monitor error rates
- [ ] Monitor performance metrics
- [ ] Monitor user sign-ups
- [ ] Set up on-call rotation
- [ ] Prepare hotfix process

---

## Security Rules Examples

### Firestore Rules
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // Users can only read/write their own data
    match /users/{userId} {
      allow read: if request.auth != null;
      allow write: if request.auth.uid == userId;
    }
    
    // Only companies can create jobs
    match /jobs/{jobId} {
      allow read: if request.auth != null;
      allow create: if request.auth != null && 
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'company';
      allow update, delete: if request.auth != null && 
        resource.data.companyId == request.auth.uid;
    }
    
    // Applications: freelancer can create, both parties can read
    match /applications/{applicationId} {
      allow create: if request.auth != null && 
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'freelancer';
      allow read: if request.auth.uid == resource.data.freelancerId || 
        request.auth.uid == resource.data.companyId;
      allow update: if request.auth.uid == resource.data.companyId;
    }
    
    // Contracts: both parties can read, system creates
    match /contracts/{contractId} {
      allow read: if request.auth.uid == resource.data.freelancerId || 
        request.auth.uid == resource.data.companyId;
      allow update: if request.auth.uid == resource.data.freelancerId || 
        request.auth.uid == resource.data.companyId;
    }
    
    // Ratings: creator can write, visibility controls read
    match /ratings/{ratingId} {
      allow create: if request.auth.uid == request.resource.data.raterId;
      allow read: if resource.data.visibility == 'public' || 
        request.auth.uid == resource.data.ratedId;
    }
  }
}
```

### Realtime Database Rules
```json
{
  "rules": {
    "chats": {
      "$chatId": {
        ".read": "auth != null && data.child('participants').child(auth.uid).exists()",
        ".write": "auth != null && data.child('participants').child(auth.uid).exists()"
      }
    },
    "notifications": {
      "$userId": {
        ".read": "auth != null && auth.uid == $userId",
        ".write": "auth != null && auth.uid == $userId"
      }
    },
    "presence": {
      "$userId": {
        ".read": "auth != null",
        ".write": "auth != null && auth.uid == $userId"
      }
    }
  }
}
```

---

## Code Agent Instructions

### Development Workflow
1. **Start each phase** by reading the requirements carefully
2. **Check PROGRESS.md** for current status
3. **Implement features** following the project structure
4. **Write tests** for each feature (unit + integration)
5. **Update PROGRESS.md** when completing each task
6. **Pause at designated points** and wait for manual setup confirmation
7. **Run tests** before moving to next phase
8. **Document** all API integrations and configurations

### Code Quality Standards
- Use TypeScript strict mode
- Follow React Native best practices
- Implement error boundaries
- Add loading states for all async operations
- Handle offline scenarios gracefully
- Add proper error messages for users
- Log errors for debugging
- Add comments for complex logic
- Use meaningful variable/function names
- Keep functions small and focused
- Avoid code duplication (DRY principle)

### Performance Optimization
- Lazy load screens and components
- Implement pagination for lists
- Use memoization (useMemo, useCallback)
- Optimize images and assets
- Cache API responses where appropriate
- Use FlatList/SectionList for long lists
- Minimize re-renders
- Profile and optimize slow operations

### Testing Requirements
- Minimum 80% code coverage
- Test happy paths and edge cases
- Test error handling
- Test loading states
- Mock external API calls
- Test authentication flows
- Test payment flows thoroughly
- Test offline behavior

### Documentation Requirements
- Update PROGRESS.md after each milestone
- Document all environment variables
- Document API endpoints
- Document database schema changes
- Add inline comments for complex logic
- Create setup guide for new developers
- Document deployment process
- Create user guides for key features

---

## Additional Features & Improvements

### Phase 11: Advanced Features (Post-Launch)
- [ ] Video portfolio uploads for freelancers
- [ ] Advanced filtering and search
- [ ] Saved searches and job alerts
- [ ] Team collaboration features
- [ ] Multi-currency support
- [ ] Language localization (i18n)
- [ ] Dark mode
- [ ] Accessibility improvements (WCAG 2.1)
- [ ] Progressive Web App (PWA)
- [ ] Offline mode with data sync
- [ ] Advanced analytics (cohort analysis, funnel tracking)
- [ ] A/B testing framework
- [ ] Referral program implementation
- [ ] Loyalty rewards system
- [ ] AI resume builder
- [ ] Skill assessment tests
- [ ] Video interview recording
- [ ] Background check integration
- [ ] Tax document generation (1099/W2)
- [ ] API marketplace for third-party developers

### Security Enhancements
- [ ] Implement rate limiting
- [ ] Add CAPTCHA for registration
- [ ] Enable 2FA for all users
- [ ] Regular security audits
- [ ] Penetration testing
- [ ] Data encryption at rest
- [ ] PCI DSS compliance for payments
- [ ] GDPR compliance for EU users
- [ ] Regular dependency updates
- [ ] Bug bounty program

### Business Intelligence
- [ ] Predictive analytics (job success probability)
- [ ] Churn prediction model
- [ ] Revenue forecasting
- [ ] User segmentation analysis
- [ ] Recommendation engine improvements
- [ ] Market trend analysis
- [ ] Competitive intelligence dashboard

---

## Environment Variables Template

```env
# Firebase
FIREBASE_API_KEY=
FIREBASE_AUTH_DOMAIN=
FIREBASE_PROJECT_ID=
FIREBASE_STORAGE_BUCKET=
FIREBASE_MESSAGING_SENDER_ID=
FIREBASE_APP_ID=

# LinkedIn OAuth
LINKEDIN_CLIENT_ID=
LINKEDIN_CLIENT_SECRET=
LINKEDIN_REDIRECT_URI=

# OpenAI
OPENAI_API_KEY=
OPENAI_ORG_ID=

# Stripe
STRIPE_PUBLISHABLE_KEY=
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=

# PayPal
PAYPAL_CLIENT_ID=
PAYPAL_SECRET=
PAYPAL_MODE=sandbox # or production

# Calendly
CALENDLY_API_KEY=
CALENDLY_WEBHOOK_SIGNING_KEY=

# Google APIs
GOOGLE_CALENDAR_API_KEY=
GOOGLE_MEET_API_KEY=

# SendGrid
SENDGRID_API_KEY=
SENDGRID_FROM_EMAIL=

# Twilio
TWILIO_ACCOUNT_SID=
TWILIO_AUTH_TOKEN=
TWILIO_PHONE_NUMBER=

# ContactOut
CONTACTOUT_API_KEY=

# ZoomInfo
ZOOMINFO_API_KEY=

# Environment
NODE_ENV=development # or production
APP_ENV=staging # or production
```

---

## Success Metrics

### Technical Metrics
- API response time < 500ms (p95)
- App launch time < 3s
- Error rate < 1%
- Test coverage > 80%
- Uptime > 99.9%

### Business Metrics
- User registration rate
- Job posting rate
- Application completion rate
- Contract signing rate
- Payment success rate
- User retention (D1, D7, D30)
- Revenue per user (ARPU)
- Customer acquisition cost (CAC)
- Lifetime value (LTV)

---

## Support & Maintenance

### Ongoing Tasks
- Monitor production errors
- Review user feedback
- Prioritize bug fixes
- Plan feature updates
- Database optimization
- Cost monitoring and optimization
- Security patch updates
- Dependency updates
- Performance monitoring
- User support tickets

### Backup Strategy
- Daily Firestore backups
- Weekly full system backups
- 30-day retention period
- Disaster recovery plan
- Backup restoration testing (quarterly)

---

**Note to Code Agent**: 
- Read this document thoroughly before starting
- Update PROGRESS.md after completing each task
- Pause and wait for confirmation at designated pause points
- Ask clarifying questions if requirements are unclear
- Prioritize code quality and testing over speed
- Document all decisions and trade-offs
- Follow the phased approach strictly
- Do not skip testing or security considerations

**This is a production system handling real money. Quality and security are paramount.**