# Firebase Setup Guide for Blue Ocean Platform

**Date**: November 8, 2025  
**Status**: In Progress  
**Estimated Time**: 45 minutes

---

## Step 1: Create Firebase Project

### 1.1 Go to Firebase Console
1. Open [Firebase Console](https://console.firebase.google.com)
2. Sign in with your Google account (create one if needed)

### 1.2 Create New Project
1. Click **"Create a project"** or **"Add project"**
2. Enter project name: `blue-ocean`
3. Accept the terms
4. Click **"Create project"**
5. Wait for project creation (1-2 minutes)

### 1.3 Project Created
You should see your project dashboard with the message "Your new project is ready"

---

## Step 2: Enable Authentication

### 2.1 Go to Authentication
1. In left sidebar, click **"Build"** → **"Authentication"**
2. Click **"Get started"**

### 2.2 Enable Email/Password
1. Click on **"Email/Password"** provider
2. Toggle **"Enable"** to ON
3. Click **"Save"**

### 2.3 Enable GitHub OAuth
1. Back in Authentication providers list
2. Click **"GitHub"** (scroll down if needed)
3. Toggle **"Enable"** to ON
4. You'll need GitHub OAuth credentials (see Step 3)
5. For now, click **"Save"** (we'll configure later)

---

## Step 3: Get GitHub OAuth Credentials

### 3.1 Create GitHub OAuth App
1. Go to [GitHub Developer Settings](https://github.com/settings/developers)
2. Click **"New OAuth App"** or **"New GitHub App"**
3. Fill in:
   - **Application name**: Blue Ocean
   - **Homepage URL**: `http://localhost:3000`
   - **Authorization callback URL**: `http://localhost:3000/auth/github/callback`
4. Click **"Register application"**

### 3.2 Get Credentials
1. You'll see your app details
2. Copy:
   - **Client ID**
   - **Client Secret** (click "Generate a new client secret")
3. Save these for later

### 3.3 Configure Redirect URIs
1. In GitHub app settings, ensure these are set:
   - **Authorization callback URL**: `http://localhost:3000/auth/github/callback`
   - For production, add: `https://yourdomain.com/auth/github/callback`
2. Save

### 3.4 Add to Firebase
1. Back to Firebase Console
2. Go to Authentication → GitHub provider
3. Paste:
   - **Client ID** from GitHub
   - **Client Secret** from GitHub
4. Click **"Save"**

---

## Step 4: Create Firestore Database

### 4.1 Go to Firestore
1. In left sidebar, click **"Build"** → **"Firestore Database"**
2. Click **"Create database"**

### 4.2 Configure Database
1. **Location**: Select closest to your users (e.g., `us-central1`)
2. **Security rules**: Select **"Production mode"**
3. Click **"Create"**

### 4.3 Wait for Creation
Database creation takes 1-2 minutes

---

## Step 5: Create Realtime Database

### 5.1 Go to Realtime Database
1. In left sidebar, click **"Build"** → **"Realtime Database"**
2. Click **"Create Database"**

### 5.2 Configure Database
1. **Location**: Same as Firestore (e.g., `us-central1`)
2. **Security rules**: Select **"Start in locked mode"**
3. Click **"Enable"**

### 5.3 Wait for Creation
Database creation takes 1-2 minutes

---

## Step 6: Enable Storage

### 6.1 Go to Storage
1. In left sidebar, click **"Build"** → **"Storage"**
2. Click **"Get started"**

### 6.2 Configure Storage
1. **Location**: Same as Firestore (e.g., `us-central1`)
2. Click **"Done"**

### 6.3 Update Security Rules
1. Click on **"Rules"** tab
2. Replace with:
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
3. Click **"Publish"**

---

## Step 7: Get Firebase Config

### 7.1 Go to Project Settings
1. Click gear icon (⚙️) in top-left
2. Click **"Project settings"**

### 7.2 Find Web App Config
1. Scroll down to **"Your apps"** section
2. If no web app exists, click **"Add app"** → **"Web"**
3. Enter app name: `blue-ocean-web`
4. Click **"Register app"**

### 7.3 Copy Firebase Config
You'll see a code snippet like:
```javascript
const firebaseConfig = {
  apiKey: "AIzaSyD...",
  authDomain: "blue-ocean-xxx.firebaseapp.com",
  projectId: "blue-ocean-xxx",
  storageBucket: "blue-ocean-xxx.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abc123def456"
};
```

**Copy these values** - you'll need them in the next step

---

## Step 8: Configure Environment Variables

### 8.1 Create .env.local
```bash
cd C:\reactnative\blue-ocean
cp .env.example .env.local
```

### 8.2 Edit .env.local
Open `.env.local` and fill in Firebase config:

```env
# Firebase Configuration (from Step 7)
REACT_APP_FIREBASE_API_KEY=AIzaSyD...
REACT_APP_FIREBASE_AUTH_DOMAIN=blue-ocean-xxx.firebaseapp.com
REACT_APP_FIREBASE_PROJECT_ID=blue-ocean-xxx
REACT_APP_FIREBASE_STORAGE_BUCKET=blue-ocean-xxx.appspot.com
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=123456789
REACT_APP_FIREBASE_APP_ID=1:123456789:web:abc123def456

# GitHub OAuth (from Step 3)
REACT_APP_GITHUB_CLIENT_ID=your_client_id
REACT_APP_GITHUB_CLIENT_SECRET=your_client_secret
REACT_APP_GITHUB_REDIRECT_URI=http://localhost:3000/auth/github/callback

# API Configuration
REACT_APP_API_URL=http://localhost:5000
REACT_APP_API_TIMEOUT=30000

# Environment
NODE_ENV=development
REACT_APP_ENV=development
```

### 8.3 Save File
Make sure to save `.env.local` (do NOT commit to git)

---

## Step 9: Configure Firestore Security Rules

### 9.1 Go to Firestore Rules
1. In Firebase Console, go to **Firestore Database**
2. Click **"Rules"** tab

### 9.2 Update Rules
Replace with:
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

### 9.3 Publish Rules
Click **"Publish"**

---

## Step 10: Configure Realtime Database Rules

### 10.1 Go to Realtime Database Rules
1. In Firebase Console, go to **Realtime Database**
2. Click **"Rules"** tab

### 10.2 Update Rules
Replace with:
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

### 10.3 Publish Rules
Click **"Publish"**

---

## Step 11: Verify Setup

### 11.1 Start Development Server
```bash
npm run web
```

### 11.2 Check Console
Look for:
- ✅ No Firebase connection errors
- ✅ App loads successfully
- ✅ No authentication errors

### 11.3 Test Firebase Connection
The app should initialize without errors. Check browser console for any Firebase-related errors.

---

## Step 12: Create Initial Firestore Collections

### 12.1 Go to Firestore Console
1. In Firebase Console, go to **Firestore Database**
2. Click **"Start collection"**

### 12.2 Create "users" Collection
1. Collection ID: `users`
2. Click **"Next"**
3. Click **"Save"** (don't add document yet)

### 12.3 Create "jobs" Collection
1. Click **"Start collection"**
2. Collection ID: `jobs`
3. Click **"Next"**
4. Click **"Save"**

### 12.4 Create "applications" Collection
1. Click **"Start collection"**
2. Collection ID: `applications`
3. Click **"Next"**
4. Click **"Save"**

### 12.5 Create "contracts" Collection
1. Click **"Start collection"**
2. Collection ID: `contracts`
3. Click **"Next"**
4. Click **"Save"**

---

## Troubleshooting

### Firebase Connection Error
**Error**: "Firebase initialization failed"  
**Solution**:
1. Check `.env.local` has correct credentials
2. Verify Firebase project is active
3. Check network connection
4. Restart dev server: `npm run web`

### Authentication Error
**Error**: "Authentication is not initialized"  
**Solution**:
1. Verify Email/Password provider is enabled
2. Check Firestore security rules allow authentication
3. Check browser console for detailed error

### Firestore Access Denied
**Error**: "Missing or insufficient permissions"  
**Solution**:
1. Check Firestore security rules
2. Verify user is authenticated
3. Check rules match your user ID

### GitHub OAuth Error
**Error**: "OAuth redirect URI mismatch"  
**Solution**:
1. Check GitHub app redirect URI matches Firebase settings
2. Verify redirect URI is exactly: `http://localhost:3000/auth/github/callback`
3. Check GitHub app credentials are correct
4. Make sure you generated a new client secret (not using old one)

---

## Checklist

- [ ] Firebase project created
- [ ] Email/Password authentication enabled
- [ ] GitHub OAuth enabled
- [ ] Firestore database created
- [ ] Realtime database created
- [ ] Storage enabled
- [ ] Firebase config copied
- [ ] `.env.local` created with credentials
- [ ] GitHub OAuth credentials added
- [ ] Firestore security rules configured
- [ ] Realtime database rules configured
- [ ] Collections created (users, jobs, applications, contracts)
- [ ] Development server starts without errors
- [ ] No Firebase connection errors in console

---

## Next Steps

Once Firebase is configured:

1. ✅ Verify setup with `npm run web`
2. ⏳ Begin Phase 2: Authentication & Profiles
3. ⏳ Implement login screen
4. ⏳ Implement registration screen
5. ⏳ Implement LinkedIn OAuth flow

---

## Important Notes

- **Never commit `.env.local`** to git (it contains secrets)
- **Keep API keys secure** - don't share them
- **Security rules are important** - review them carefully
- **Test thoroughly** before deploying to production
- **Monitor Firebase usage** - watch for unexpected costs

---

## Resources

- [Firebase Documentation](https://firebase.google.com/docs)
- [Firestore Security Rules](https://firebase.google.com/docs/firestore/security/start)
- [Firebase Authentication](https://firebase.google.com/docs/auth)
- [LinkedIn OAuth](https://docs.microsoft.com/en-us/linkedin/shared/authentication/authentication)

---

**Setup Status**: In Progress  
**Estimated Completion**: 45 minutes  
**Next Review**: After Firebase configuration complete
