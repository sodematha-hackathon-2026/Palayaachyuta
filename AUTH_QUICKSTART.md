# Quick Start: Firebase Authentication

## ✅ What's Already Integrated

Your app now has a **complete Firebase authentication system** ready to use! Here's what's been set up:

### Features
- 📱 **Phone OTP Authentication** - Secure login with phone verification
- 👤 **User Registration** - Collect name, email, and phone number
- 🔄 **Auto-Login** - Returning users login automatically
- 🔐 **Google Auto-Fill** - Quick sign-up with Google account details
- 💾 **Firestore Integration** - User data automatically saved
- 🎨 **Beautiful UI** - Consistent design matching your app theme

## 🚀 Testing Right Now (Mock Mode)

The app is in **development mode** for easy testing:

### Test the Registration Flow
1. Run your app: `npm run android` or `npm run ios`
2. You'll see the **Login** screen
3. Click **"Create Account"** at the bottom
4. Fill in the registration form:
   - **Name**: Enter any name (e.g., "Test User")
   - **Email**: Optional (e.g., "test@example.com")
   - **Phone**: Enter any 10-digit number (e.g., "9876543210")
   - Click **"Auto-fill with Google"** to test Google integration (optional)
5. Check the **Terms & Conditions** checkbox
6. Click **"Continue with OTP"**
7. Enter OTP: **`123456`** (this is the mock OTP)
8. ✅ You're registered and logged in!

### Test Auto-Login
1. Close the app completely
2. Reopen the app
3. ✅ You'll automatically be logged in - no login screen!

### Test Login Flow
1. From main app, go to Profile/Settings (wherever you have logout)
2. Logout
3. Enter phone number: any 10-digit number
4. Accept terms
5. Click "Send OTP"
6. Enter OTP: **`123456`**
7. ✅ Logged in!

## 🔧 Configure for Real Use

### 1. Get Your Firebase Web Client ID

You need to configure Google Sign-In with your Firebase project:

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Select your project (or create one)
3. Go to **Project Settings** ⚙️ → **General** tab
4. Scroll to **Your apps** section
5. Find your **Web app** (or create one if it doesn't exist)
6. Copy the **Web client ID** (format: `xxxxx-yyyyy.apps.googleusercontent.com`)

### 2. Update the Code

Open [src/screens/Register/RegisterScreen.tsx](src/screens/Register/RegisterScreen.tsx) and find line ~54:

```typescript
// REPLACE THIS:
GoogleSignin.configure({
  webClientId: '123456789-example.apps.googleusercontent.com', // Replace with your actual web client ID
  offlineAccess: true,
});

// WITH YOUR WEB CLIENT ID:
GoogleSignin.configure({
  webClientId: 'YOUR-ACTUAL-CLIENT-ID.apps.googleusercontent.com',
  offlineAccess: true,
});
```

### 3. Ready for Production?

When you're ready to use real phone numbers and OTP:

1. **Disable Mock Mode** in `src/services/firebase.ts`:
   ```typescript
   const MOCK_AUTH_MODE = false;  // Change from true to false
   ```

2. **Disable Mock Mode** in `src/services/userService.ts`:
   ```typescript
   const MOCK_MODE = false;  // Change from true to false
   ```

3. **Enable Phone Auth** in Firebase Console:
   - Authentication → Sign-in method → Phone → Enable

4. **Ensure Firebase Config Files** are in place:
   - Android: `android/app/google-services.json`
   - iOS: `ios/MuttMobile/GoogleService-Info.plist`

## 📱 User Flow Diagram

```
┌─────────────────┐
│   App Starts    │
└────────┬────────┘
         │
    ┌────▼────┐
    │ Check   │
    │  Auth   │
    └────┬────┘
         │
    ┌────▼───────────────┐
    │  Authenticated?    │
    └─────┬──────┬───────┘
          │      │
      Yes │      │ No
          │      │
    ┌─────▼──┐ ┌─▼──────┐
    │  Main  │ │ Login  │
    │  App   │ │ Screen │
    └────────┘ └───┬────┘
                   │
            ┌──────▼──────┐
            │  New User?  │
            └──┬───────┬──┘
               │       │
           Yes │       │ No (Existing)
               │       │
       ┌───────▼──┐ ┌──▼─────────┐
       │ Register │ │ Enter Phone│
       │  Screen  │ │  + OTP     │
       └─────┬────┘ └──────┬─────┘
             │             │
          ┌──▼─────────────▼──┐
          │  OTP Verification │
          └─────────┬─────────┘
                    │
              ┌─────▼──────┐
              │ User Data  │
              │ Saved to   │
              │ Firestore  │
              └─────┬──────┘
                    │
              ┌─────▼──────┐
              │   Logged   │
              │     In     │
              └────────────┘
```

## 🎯 What Happens Behind the Scenes

### On Registration
1. User fills form → validates input
2. Sends OTP to phone number (via Firebase)
3. User enters OTP → verifies with Firebase
4. Creates Firebase Auth user
5. Saves user profile to Firestore (`/users/{uid}`)
6. Sets auth state → app navigates to main screen

### On Login (Returning User)
1. User enters phone → sends OTP
2. Verifies OTP
3. Firebase recognizes existing user
4. Loads user profile from Firestore
5. Sets auth state → app navigates to main screen

### Auto-Login
1. App checks for existing auth session
2. If session exists → automatically logs in
3. Loads user profile from Firestore
4. Navigates directly to main app

## 📦 What's Stored in Firestore

Location: `/users/{userId}`

```json
{
  "uid": "firebase-auth-uid",
  "phoneNumber": "+919876543210",
  "name": "User Name",
  "email": "user@example.com",
  "createdAt": "2026-02-06T10:30:00Z",
  "lastLoginAt": "2026-02-06T10:30:00Z",
  "isFirstTimeUser": true,
  "preferences": {
    "language": "en",
    "notifications": true
  }
}
```

## 🎨 UI Screens

### Login Screen
- Phone number input
- Terms & Conditions checkbox
- "Send OTP" button
- "Create Account" link → goes to Register

### Register Screen
- Name input (required)
- Email input (optional)
- Phone number input (required)
- "Auto-fill with Google" button
- Terms & Conditions checkbox
- "Continue with OTP" button
- "Login" link → goes back to Login

### OTP Verification (both Login & Register)
- 6-digit OTP input boxes
- "Resend OTP" link
- "Verify & Continue/Complete" button
- "Back" or "Change number" link

## 🔐 Security Notes

### Current State (Mock Mode)
- ⚠️ **Development only** - not secure for production
- Uses hardcoded OTP: `123456`
- No real Firebase connection required
- Perfect for UI/UX testing

### Production State
- ✅ Real Firebase Phone Authentication
- ✅ Secure OTP delivery via SMS
- ✅ Firestore security rules enforced
- ✅ User data encrypted at rest
- ✅ HTTPS only communication

## 🆘 Common Issues

### "Google Sign-In failed"
- In mock mode, it uses sample data (expected behavior)
- For real Google Sign-In, configure Web Client ID (see above)

### "OTP not received"
- In mock mode, always use `123456`
- In production, check Firebase billing is enabled

### "User data not saved"
- Check Firestore rules (should allow authenticated writes)
- Ensure mock mode is enabled in userService.ts

### Auto-login not working
- Check AuthContext is properly set up (it is!)
- Verify mock user data exists in storage

## 📚 Detailed Documentation

For complete Firebase setup instructions, see:
- [AUTHENTICATION_SETUP_GUIDE.md](AUTHENTICATION_SETUP_GUIDE.md) - Complete setup guide
- [FIREBASE_SETUP.md](FIREBASE_SETUP.md) - Original Firebase docs

## ✅ You're All Set!

Your authentication system is ready to use. Start testing with mock mode, then configure Firebase for production when ready.

**Next Steps:**
1. Test the registration flow (use OTP: 123456)
2. Test auto-login (close and reopen app)
3. Configure your Firebase Web Client ID
4. When ready, disable mock mode and go live!

Happy coding! 🚀
