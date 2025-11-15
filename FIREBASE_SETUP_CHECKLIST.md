# Firebase Setup Checklist

**Start Time**: [Your Time]  
**Status**: In Progress

---

## Quick Setup Steps (45 minutes)

### Phase 1: Firebase Project (5 minutes)
- [ ] Go to https://console.firebase.google.com
- [ ] Click "Create a project"
- [ ] Name: `blue-ocean`
- [ ] Accept terms and create
- [ ] Wait for project to be ready

### Phase 2: Authentication (10 minutes)
- [ ] Go to Build → Authentication
- [ ] Click "Get started"
- [ ] Enable **Email/Password**
  - [ ] Click Email/Password provider
  - [ ] Toggle Enable ON
  - [ ] Click Save
- [ ] Enable **GitHub OAuth**
  - [ ] Click GitHub provider
  - [ ] Toggle Enable ON
  - [ ] Click Save (we'll configure credentials later)

### Phase 3: GitHub OAuth Credentials (10 minutes)
- [ ] Go to https://github.com/settings/developers
- [ ] Click "New OAuth App"
- [ ] Fill in:
  - [ ] Application name: `Blue Ocean`
  - [ ] Homepage URL: `http://localhost:3000`
  - [ ] Authorization callback URL: `http://localhost:3000/auth/github/callback`
- [ ] Click "Register application"
- [ ] Copy and save:
  - [ ] **Client ID**: ___________________
  - [ ] **Client Secret**: ___________________
- [ ] Back to Firebase → Authentication → GitHub
- [ ] Paste Client ID and Secret
- [ ] Click Save

### Phase 4: Firestore Database (5 minutes)
- [ ] Go to Build → Firestore Database
- [ ] Click "Create database"
- [ ] Location: `us-central1` (or closest to you)
- [ ] Security rules: **Production mode**
- [ ] Click "Create"
- [ ] Wait for database to be ready

### Phase 5: Realtime Database (5 minutes)
- [ ] Go to Build → Realtime Database
- [ ] Click "Create Database"
- [ ] Location: `us-central1` (same as Firestore)
- [ ] Security rules: **Start in locked mode**
- [ ] Click "Enable"
- [ ] Wait for database to be ready

### Phase 6: Storage (5 minutes)
- [ ] Go to Build → Storage
- [ ] Click "Get started"
- [ ] Location: `us-central1` (same as Firestore)
- [ ] Click "Done"
- [ ] Go to "Rules" tab
- [ ] Replace with:
```
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /{allPaths=**} {
      allow read, write: if request.auth != null;
    }
  }
}
```
- [ ] Click "Publish"

### Phase 7: Get Firebase Config (5 minutes)
- [ ] Click gear icon (⚙️) → Project settings
- [ ] Scroll to "Your apps"
- [ ] If no web app, click "Add app" → "Web"
- [ ] App name: `blue-ocean-web`
- [ ] Click "Register app"
- [ ] Copy the config object:

```
API Key: ___________________
Auth Domain: ___________________
Project ID: ___________________
Storage Bucket: ___________________
Messaging Sender ID: ___________________
App ID: ___________________
```

---

## Configure Environment Variables (10 minutes)

### Step 1: Create .env.local
```bash
cd C:\reactnative\blue-ocean
cp .env.example .env.local
```

### Step 2: Edit .env.local
Open the file and fill in:

```env
# Firebase Configuration (from Step 7 above)
REACT_APP_FIREBASE_API_KEY=[API Key]
REACT_APP_FIREBASE_AUTH_DOMAIN=[Auth Domain]
REACT_APP_FIREBASE_PROJECT_ID=[Project ID]
REACT_APP_FIREBASE_STORAGE_BUCKET=[Storage Bucket]
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=[Messaging Sender ID]
REACT_APP_FIREBASE_APP_ID=[App ID]

# GitHub OAuth (from Phase 3 above)
REACT_APP_GITHUB_CLIENT_ID=[Client ID]
REACT_APP_GITHUB_CLIENT_SECRET=[Client Secret]
REACT_APP_GITHUB_REDIRECT_URI=http://localhost:3000/auth/github/callback

# API Configuration
REACT_APP_API_URL=http://localhost:5000
REACT_APP_API_TIMEOUT=30000

# Environment
NODE_ENV=development
REACT_APP_ENV=development
```

### Step 3: Save File
- [ ] Save `.env.local`
- [ ] **DO NOT commit to git** (contains secrets)

---

## Configure Security Rules (5 minutes)

### Firestore Rules
- [ ] Go to Firestore Database → Rules tab
- [ ] Replace with:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow authenticated users to read/write their own data
    match /users/{userId} {
      allow read, write: if request.auth.uid == userId;
    }
    
    // Allow authenticated users to read jobs
    match /jobs/{jobId} {
      allow read: if request.auth != null;
      allow create: if request.auth != null && request.resource.data.createdBy == request.auth.uid;
      allow update, delete: if request.auth.uid == resource.data.createdBy;
    }
    
    // Allow authenticated users to read applications
    match /applications/{appId} {
      allow read: if request.auth != null;
      allow create: if request.auth != null;
      allow update, delete: if request.auth.uid == resource.data.userId;
    }
    
    // Default deny
    match /{document=**} {
      allow read, write: if false;
    }
  }
}
```

- [ ] Click "Publish"

### Realtime Database Rules
- [ ] Go to Realtime Database → Rules tab
- [ ] Replace with:

```json
{
  "rules": {
    "chat": {
      "$conversationId": {
        ".read": "root.child('chat').child($conversationId).child('participants').child(auth.uid).exists()",
        ".write": "root.child('chat').child($conversationId).child('participants').child(auth.uid).exists()",
        "messages": {
          ".indexOn": ["timestamp"]
        }
      }
    },
    "notifications": {
      "$userId": {
        ".read": "auth.uid == $userId",
        ".write": "auth.uid == $userId"
      }
    },
    ".read": false,
    ".write": false
  }
}
```

- [ ] Click "Publish"

---

## Create Firestore Collections (5 minutes)

- [ ] Go to Firestore Database
- [ ] Click "Start collection"
- [ ] Create collection: `users` → Save
- [ ] Create collection: `jobs` → Save
- [ ] Create collection: `applications` → Save
- [ ] Create collection: `contracts` → Save

---

## Verify Setup (5 minutes)

### Terminal Commands
```bash
# Navigate to project
cd C:\reactnative\blue-ocean

# Start development server
npm run web
```

### Check Console
- [ ] App loads without errors
- [ ] No Firebase connection errors
- [ ] No authentication errors
- [ ] Browser console is clean

### Test Firebase Connection
- [ ] Open browser DevTools (F12)
- [ ] Go to Console tab
- [ ] Look for any Firebase errors
- [ ] Should see app initialization messages

---

## Troubleshooting

### Issue: "Firebase initialization failed"
- [ ] Check `.env.local` has correct credentials
- [ ] Verify Firebase project is active
- [ ] Restart dev server: `npm run web`

### Issue: "Authentication is not initialized"
- [ ] Verify Email/Password provider is enabled in Firebase
- [ ] Check Firestore security rules

### Issue: "Missing or insufficient permissions"
- [ ] Check Firestore security rules are published
- [ ] Verify user is authenticated

### Issue: "LinkedIn OAuth redirect URI mismatch"
- [ ] Check LinkedIn app redirect URIs
- [ ] Verify exact match: `http://localhost:3000/auth/linkedin/callback`

---

## Summary

| Step | Task | Time | Status |
|------|------|------|--------|
| 1 | Firebase Project | 5 min | ⏳ |
| 2 | Authentication | 10 min | ⏳ |
| 3 | LinkedIn OAuth | 10 min | ⏳ |
| 4 | Firestore | 5 min | ⏳ |
| 5 | Realtime DB | 5 min | ⏳ |
| 6 | Storage | 5 min | ⏳ |
| 7 | Get Config | 5 min | ⏳ |
| 8 | Env Variables | 10 min | ⏳ |
| 9 | Security Rules | 5 min | ⏳ |
| 10 | Collections | 5 min | ⏳ |
| 11 | Verify | 5 min | ⏳ |
| **Total** | | **70 min** | ⏳ |

---

## Next Steps After Setup

1. ✅ Firebase configured
2. ⏳ Verify with `npm run web`
3. ⏳ Begin Phase 2: Authentication & Profiles
4. ⏳ Implement login screen
5. ⏳ Implement registration screen

---

**Setup Started**: [Your Time]  
**Setup Completed**: [Your Time]  
**Total Time**: [Your Time]

---

For detailed instructions, see `FIREBASE_SETUP_GUIDE.md`
