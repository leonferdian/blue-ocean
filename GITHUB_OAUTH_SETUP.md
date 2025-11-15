# GitHub OAuth Setup for Blue Ocean

**Quick Reference for GitHub OAuth Configuration**

---

## GitHub OAuth App Creation

### Step 1: Go to GitHub Developer Settings
1. Visit: https://github.com/settings/developers
2. Or: GitHub → Settings → Developer settings → OAuth Apps

### Step 2: Create New OAuth App
1. Click **"New OAuth App"**
2. Fill in the form:

| Field | Value |
|-------|-------|
| **Application name** | Blue Ocean |
| **Homepage URL** | http://localhost:3000 |
| **Application description** | Dual-sided freelance platform |
| **Authorization callback URL** | http://localhost:3000/auth/github/callback |

3. Click **"Register application"**

### Step 3: Get Credentials
After registration, you'll see:
- **Client ID** - Copy this
- **Client Secret** - Click "Generate a new client secret" and copy

**Save these values!**

---

## Add to Firebase

### Step 1: Go to Firebase Authentication
1. Firebase Console → Build → Authentication
2. Click **"GitHub"** provider

### Step 2: Enable and Configure
1. Toggle **"Enable"** to ON
2. Paste:
   - **Client ID** from GitHub
   - **Client Secret** from GitHub
3. Click **"Save"**

---

## Add to .env.local

```env
REACT_APP_GITHUB_CLIENT_ID=your_client_id_here
REACT_APP_GITHUB_CLIENT_SECRET=your_client_secret_here
REACT_APP_GITHUB_REDIRECT_URI=http://localhost:3000/auth/github/callback
```

---

## Redirect URIs

### For Development
```
http://localhost:3000/auth/github/callback
```

### For Production
Add to GitHub app settings:
```
https://yourdomain.com/auth/github/callback
```

---

## Troubleshooting

### Error: "Redirect URI mismatch"
- Check the redirect URI is exactly: `http://localhost:3000/auth/github/callback`
- No trailing slashes
- Exact case match

### Error: "Invalid client ID"
- Verify you copied the Client ID correctly
- No extra spaces

### Error: "Invalid client secret"
- Verify you generated a new client secret (not using old one)
- No extra spaces

### Error: "Unauthorized"
- Check GitHub app is active
- Verify credentials are correct
- Check Firebase GitHub provider is enabled

---

## Security Notes

- ✅ Client Secret should never be exposed
- ✅ Keep .env.local in .gitignore
- ✅ Rotate secrets periodically
- ✅ Use HTTPS in production

---

## Testing OAuth Flow

1. Start dev server: `npm run web`
2. Look for GitHub login button
3. Click to test OAuth flow
4. Should redirect to GitHub
5. Should return to app after authorization

---

## Advantages of GitHub OAuth

✅ Easy to set up  
✅ Widely used by developers  
✅ Good for developer-focused platforms  
✅ Simple credential management  
✅ No LinkedIn page requirement  

---

## Links

- [GitHub Developer Settings](https://github.com/settings/developers)
- [GitHub OAuth Documentation](https://docs.github.com/en/developers/apps/building-oauth-apps)
- [Firebase GitHub Authentication](https://firebase.google.com/docs/auth/web/github)

---

**Setup Time**: ~5 minutes  
**Difficulty**: Easy  
**Status**: Ready to implement
