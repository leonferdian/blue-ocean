# Blue Ocean Platform - Setup Guide

## Phase 1: Foundation Setup - Completed ✅

This guide walks through the completed Phase 1 setup and next steps.

## What Has Been Completed

### Project Scaffolding
- ✅ React Native project structure initialized
- ✅ TypeScript configuration with strict mode
- ✅ ESLint and Prettier configured for code quality
- ✅ Jest testing framework configured
- ✅ Complete project folder structure created

### Core Services & Infrastructure
- ✅ Firebase service layer with Firestore, Auth, and Storage integration
- ✅ Authentication service with email/password and OAuth support
- ✅ Zustand state management for auth state
- ✅ Logger utility for debugging and monitoring
- ✅ Type definitions for all major entities (User, Job, Application, Contract, etc.)
- ✅ Constants and configuration management

### UI Components & Theme
- ✅ Design system with colors, typography, and spacing
- ✅ Reusable UI components (Button, Input, Card)
- ✅ Custom hooks (useAuth)
- ✅ Main App component with auth state handling

### Documentation
- ✅ Comprehensive README.md
- ✅ Architecture documentation (architecture.md)
- ✅ Progress tracker (PROGRESS.md)
- ✅ Environment variables template (.env.example)
- ✅ This setup guide

## Next Steps: Getting Started

### 1. Install Dependencies

```bash
cd blue-ocean
npm install
```

This will install all required packages including:
- React Native and Expo
- Firebase SDK
- Zustand for state management
- TypeScript and development tools
- Testing libraries

### 2. Configure Firebase Project

You need to manually create a Firebase project and configure it:

1. **Go to Firebase Console**
   - Visit https://console.firebase.google.com
   - Create a new project named "Blue Ocean"

2. **Enable Services**
   - Authentication (Email/Password + LinkedIn OAuth)
   - Firestore Database (Production mode)
   - Realtime Database
   - Storage
   - Hosting

3. **Get Firebase Config**
   - Go to Project Settings
   - Copy the Firebase config object
   - Create `.env.local` file in project root
   - Add Firebase credentials (see .env.example)

4. **Configure Authentication**
   - Enable Email/Password provider
   - Enable LinkedIn OAuth provider
   - Add OAuth redirect URIs

### 3. Set Up Environment Variables

Create `.env.local` file:

```bash
cp .env.example .env.local
```

Fill in all required credentials:

```env
# Firebase (required)
REACT_APP_FIREBASE_API_KEY=your_key
REACT_APP_FIREBASE_AUTH_DOMAIN=your_domain
REACT_APP_FIREBASE_PROJECT_ID=your_project_id
REACT_APP_FIREBASE_STORAGE_BUCKET=your_bucket
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
REACT_APP_FIREBASE_APP_ID=your_app_id

# LinkedIn OAuth (required for Phase 2)
REACT_APP_LINKEDIN_CLIENT_ID=your_client_id
REACT_APP_LINKEDIN_CLIENT_SECRET=your_secret
REACT_APP_LINKEDIN_REDIRECT_URI=http://localhost:3000/auth/linkedin/callback

# Other APIs (required for later phases)
REACT_APP_OPENAI_API_KEY=your_key
REACT_APP_STRIPE_PUBLISHABLE_KEY=your_key
# ... etc
```

### 4. Start Development

**Web Development**
```bash
npm run web
```

**Mobile Development (iOS)**
```bash
npm run ios
```

**Mobile Development (Android)**
```bash
npm run android
```

### 5. Verify Setup

Check that everything is working:

```bash
# Type check
npm run type-check

# Lint check
npm run lint

# Run tests
npm test
```

## Project Structure Overview

```
src/
├── components/          # UI components
│   └── common/         # Reusable components (Button, Input, Card)
├── screens/            # Screen components (to be created in Phase 2)
├── services/           # Business logic
│   ├── auth.service.ts
│   └── firebase.service.ts
├── hooks/              # Custom React hooks
│   └── useAuth.ts
├── store/              # State management
│   └── auth.store.ts
├── types/              # TypeScript types
├── constants/          # App constants
├── theme/              # Design system
├── utils/              # Utilities
├── App.tsx             # Root component
└── index.ts            # Entry point
```

## Development Workflow

### Code Quality

**Format Code**
```bash
npm run format
```

**Fix Linting Issues**
```bash
npm run lint:fix
```

**Type Check**
```bash
npm run type-check
```

### Testing

**Run Tests**
```bash
npm test
```

**Watch Mode**
```bash
npm run test:watch
```

**Coverage Report**
```bash
npm run test:coverage
```

## Phase 2: Authentication & Profiles

Once Phase 1 is complete and Firebase is configured, Phase 2 will include:

- Login and registration screens
- Email/password authentication
- LinkedIn OAuth integration
- Role selection (Freelancer/Company)
- Freelancer profile creation flow
- Company profile creation flow
- Profile editing screens
- Onboarding wizard

## Troubleshooting

### Module Not Found Errors

If you see "Cannot find module" errors:
```bash
npm install
npm run type-check
```

### Firebase Connection Issues

1. Verify `.env.local` has correct Firebase credentials
2. Check Firebase project is active
3. Verify Firestore database is created
4. Check security rules are not blocking access

### TypeScript Errors

Run type check to see all errors:
```bash
npm run type-check
```

Most errors should resolve after `npm install`.

## Key Technologies

- **Frontend**: React Native, TypeScript
- **Backend**: Firebase (Firestore, Auth, Storage, Functions)
- **State Management**: Zustand
- **Testing**: Jest, React Testing Library
- **Code Quality**: ESLint, Prettier
- **Development**: Expo, React Navigation

## Important Notes

1. **Security**: Never commit `.env.local` or API keys
2. **Firebase Rules**: Security rules must be configured before production
3. **Testing**: Aim for 80%+ code coverage
4. **Performance**: Use lazy loading and memoization
5. **Documentation**: Keep docs updated as you develop

## Support

For issues or questions:
- Check architecture.md for system design
- Review PROGRESS.md for current status
- See README.md for general information

---

**Phase 1 Status**: ✅ Complete  
**Ready for Phase 2**: After Firebase setup and npm install  
**Estimated Time to Phase 2**: 1-2 hours (Firebase setup)
