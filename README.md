# Blue Ocean Platform

A dual-sided freelance platform connecting freelancers with companies. Candidates cannot see competitor applications, promoting confident applications.

## Project Overview

**Status**: 🔴 Phase 1 - Foundation Setup (In Progress)  
**Tech Stack**: React Native, Firebase, TypeScript, Zustand  
**Target Platforms**: Web, iOS, Android

## Quick Start

### Prerequisites

- Node.js >= 18.0.0
- npm >= 9.0.0
- Firebase account (for backend setup)
- Expo CLI (for mobile development)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd blue-ocean
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Fill in your Firebase and API credentials:
   ```env
   REACT_APP_FIREBASE_API_KEY=your_api_key
   REACT_APP_FIREBASE_AUTH_DOMAIN=your_auth_domain
   REACT_APP_FIREBASE_PROJECT_ID=your_project_id
   REACT_APP_FIREBASE_STORAGE_BUCKET=your_storage_bucket
   REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   REACT_APP_FIREBASE_APP_ID=your_app_id
   ```

### Development

**Start development server**
```bash
npm start
```

**Run on web**
```bash
npm run web
```

**Run on iOS**
```bash
npm run ios
```

**Run on Android**
```bash
npm run android
```

### Testing

**Run tests**
```bash
npm test
```

**Run tests with coverage**
```bash
npm run test:coverage
```

**Run linter**
```bash
npm run lint
```

**Fix linting issues**
```bash
npm run lint:fix
```

**Format code**
```bash
npm run format
```

**Type check**
```bash
npm run type-check
```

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
│   ├── services/            # API calls, Firebase interactions
│   │   ├── auth.service.ts
│   │   ├── firebase.service.ts
│   │   ├── job.service.ts
│   │   ├── payment.service.ts
│   │   └── notification.service.ts
│   ├── hooks/               # Custom React hooks
│   ├── store/               # State management (Zustand)
│   ├── utils/               # Helper functions
│   ├── constants/           # App constants, enums
│   ├── types/               # TypeScript type definitions
│   ├── theme/               # Design system (colors, typography, spacing)
│   ├── navigation/          # Navigation configuration
│   ├── App.tsx              # Root component
│   └── index.ts             # Entry point
├── functions/               # Firebase Cloud Functions
├── tests/                   # Test files
├── package.json
├── tsconfig.json
├── jest.config.js
├── .eslintrc.json
├── .prettierrc
└── README.md
```

## Development Phases

### Phase 1: Foundation Setup ✅ In Progress
- [x] Initialize React Native project
- [x] Configure Firebase SDK
- [x] Set up TypeScript, ESLint, Prettier
- [x] Create project structure
- [x] Build reusable UI components
- [x] Set up state management (Zustand)
- [x] Create authentication service
- [ ] Set up Firebase Emulator Suite
- [ ] Write initial unit tests
- **⏸️ Pause Point**: Waiting for Firebase project setup and API keys

### Phase 2: Authentication & Profiles
- [ ] Build login/register screens
- [ ] Implement LinkedIn OAuth
- [ ] Create role selection flow
- [ ] Build freelancer profile creation
- [ ] Build company profile creation
- [ ] Implement profile editing

### Phase 3: Job Posting & AI Matching
- [ ] Build job posting form
- [ ] Implement AI skill matching
- [ ] Create auto-apply trigger system
- [ ] Build AI assistant chat interface

### Phase 4: Application System
- [ ] Build job application flow
- [ ] Implement interview scheduling
- [ ] Create reminder system

### Phase 5: Contract & Payment System
- [ ] Build contract generation
- [ ] Implement digital signatures
- [ ] Create escrow payment system
- [ ] Build payment dashboard

### Phase 6: Rating & External Tools
- [ ] Build rating system
- [ ] Integrate external sourcing tools
- [ ] Build chat system
- [ ] Implement notifications

### Phase 7: Analytics & Admin Panel
- [ ] Build analytics dashboard
- [ ] Create admin panel
- [ ] Implement reporting system

### Phase 8: QA Testing
- [ ] Manual testing checklist
- [ ] Bug fixes

### Phase 9: CI/CD Setup
- [ ] Configure GitHub Actions
- [ ] Set up staging environment
- [ ] Configure deployment pipelines

### Phase 10: Production Deployment
- [ ] Pre-deployment checklist
- [ ] Deploy to production
- [ ] Monitor and support

## Code Quality Standards

- **TypeScript**: Strict mode enabled
- **Testing**: Minimum 80% code coverage
- **Linting**: ESLint with TypeScript support
- **Formatting**: Prettier for consistent code style
- **Performance**: Lazy loading, memoization, pagination

## Key Features

### For Freelancers
- Browse job listings
- Apply to jobs (no competitor visibility)
- Manage applications and contracts
- Schedule interviews
- Receive payments
- Rate companies

### For Companies
- Post jobs with AI-powered suggestions
- View applications (with match scores)
- Schedule interviews
- Manage contracts
- Process payments
- Rate freelancers

### Platform Features
- Real-time chat and notifications
- Digital contract signing
- Escrow payment system
- AI skill matching
- Auto-apply triggers
- Analytics dashboard
- Admin panel

## Environment Variables

See `.env.example` for all required environment variables:

```env
# Firebase
REACT_APP_FIREBASE_API_KEY=
REACT_APP_FIREBASE_AUTH_DOMAIN=
REACT_APP_FIREBASE_PROJECT_ID=
REACT_APP_FIREBASE_STORAGE_BUCKET=
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=
REACT_APP_FIREBASE_APP_ID=

# OAuth
REACT_APP_LINKEDIN_CLIENT_ID=
REACT_APP_LINKEDIN_CLIENT_SECRET=
REACT_APP_LINKEDIN_REDIRECT_URI=

# Payment
REACT_APP_STRIPE_PUBLISHABLE_KEY=
REACT_APP_PAYPAL_CLIENT_ID=
REACT_APP_PAYPAL_MODE=sandbox

# API
REACT_APP_API_URL=http://localhost:5000
```

## Firebase Setup

### Manual Setup Required

1. **Create Firebase Project**
   - Go to [Firebase Console](https://console.firebase.google.com)
   - Create a new project
   - Enable Firestore Database (production mode)
   - Enable Realtime Database
   - Enable Storage
   - Enable Hosting

2. **Configure Authentication**
   - Enable Email/Password authentication
   - Enable LinkedIn OAuth provider
   - Add your app's OAuth redirect URIs

3. **Set Up Security Rules**
   - Deploy Firestore security rules
   - Deploy Realtime Database rules
   - Deploy Storage rules

4. **Get API Keys**
   - Copy Firebase config from project settings
   - Add to `.env.local`

## Testing

### Unit Tests
```bash
npm test
```

### Integration Tests
```bash
npm run test:integration
```

### E2E Tests (Detox)
```bash
npm run test:e2e
```

### Coverage Report
```bash
npm run test:coverage
```

## Deployment

### Development
```bash
npm run build
npm start
```

### Staging
```bash
npm run build:staging
firebase deploy --only functions,hosting:staging
```

### Production
```bash
npm run build:production
firebase deploy
```

## Documentation

- [Architecture](./architecture.md) - Detailed system architecture
- [Progress](./PROGRESS.md) - Development progress tracker
- [API Documentation](./docs/API.md) - API endpoints and schemas
- [Database Schema](./docs/DATABASE.md) - Firestore collections
- [Deployment Guide](./docs/DEPLOYMENT.md) - Deployment instructions

## Contributing

1. Create a feature branch
2. Make your changes
3. Run tests and linting
4. Submit a pull request

## Support

- **Issues**: [GitHub Issues](https://github.com/blue-ocean/issues)
- **Email**: support@blueocean.com
- **Documentation**: [Docs](./docs)

## License

Proprietary - Blue Ocean Platform

## Team

- **Project Owner**: [Your Name]
- **Code Agent**: AI Development Assistant
- **QA Tester**: [TBD]

---

**Last Updated**: November 8, 2025  
**Current Phase**: Phase 1 - Foundation Setup  
**Next Steps**: Firebase project setup and API key configuration
