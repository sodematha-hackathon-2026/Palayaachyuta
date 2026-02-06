# Firebase Authentication Setup Guide

## Overview
Your application now has a complete Firebase authentication system with:
- ✅ Phone number OTP verification
- ✅ User registration with name, email, and phone
- ✅ Google account auto-fill for user details
- ✅ Automatic login for returning users
- ✅ User data stored in Firestore

## How It Works

### 1. New User Flow
1. User opens the app → sees **Login** screen
2. User clicks "Create Account" → goes to **Register** screen
3. User fills in:
   - **Name** (required)
   - **Email** (optional)
   - **Phone Number** (required)
   - Can click "Auto-fill with Google" to pre-fill name and email
4. User accepts Terms & Conditions
5. User clicks "Continue with OTP"
6. **OTP sent** to phone number
7. User enters 6-digit OTP
8. Account created and user data saved to Firestore
9. User is **automatically logged in** and directed to main app

### 2. Returning User Flow
1. User opens app
2. App checks authentication state
3. If user is logged in → **automatically goes to main app** (no login required!)
4. If not logged in → shows Login screen

### 3. Login Flow (Returning Users)
1. User enters phone number
2. Accepts Terms & Conditions
3. Clicks "Send OTP"
4. Enters 6-digit OTP
5. Automatically logged in and directed to main app

## Firebase Console Setup

### Step 1: Create Firebase Project
1. Go to [Firebase Console](https://console.firebase.google.com)
2. Click "Add project" or select your existing project
3. Follow the setup wizard

### Step 2: Enable Authentication Methods

#### Phone Authentication
1. In Firebase Console → **Authentication** → **Sign-in method**
2. Enable **Phone** provider
3. For testing, add test phone numbers:
   - Click "Phone numbers for testing"
   - Add: `+919876543210` with OTP `123456` (for development)

#### Google Sign-In (for auto-fill)
1. In Firebase Console → **Authentication** → **Sign-in method**
2. Enable **Google** provider
3. Select a support email
4. Save

### Step 3: Configure Android App

#### Download google-services.json
1. Firebase Console → **Project Settings** ⚙️
2. Under "Your apps" → Select **Android** app
3. If no Android app exists:
   - Click "Add app" → Select Android
   - Package name: `com.sodemutt` (check `android/app/build.gradle`)
   - App nickname: "Sode Mutt"
   - Click "Register app"
4. Download **google-services.json**
5. Place file in: `android/app/google-services.json`

#### Get Web Client ID (for Google Sign-In)
1. Same screen as above, scroll down to **SDK setup and configuration**
2. Look for **Web client ID** (looks like: `123456789-abcdefg.apps.googleusercontent.com`)
3. Copy this Web Client ID
4. Update in `src/screens/Register/RegisterScreen.tsx`:
   ```typescript
   GoogleSignin.configure({
     webClientId: 'YOUR-WEB-CLIENT-ID.apps.googleusercontent.com',
     offlineAccess: true,
   });
   ```

### Step 4: Configure iOS App

#### Download GoogleService-Info.plist
1. Firebase Console → **Project Settings** ⚙️
2. Under "Your apps" → Select **iOS** app
3. If no iOS app exists:
   - Click "Add app" → Select iOS
   - Bundle ID: Check `ios/MuttMobile/Info.plist` for bundle identifier
   - App nickname: "Sode Mutt"
   - Click "Register app"
4. Download **GoogleService-Info.plist**
5. Open Xcode project: `ios/MuttMobile.xcworkspace`
6. Right-click on `MuttMobile` folder → "Add Files to MuttMobile"
7. Select the downloaded `GoogleService-Info.plist`
8. Make sure "Copy items if needed" is checked
9. Click "Add"

### Step 5: Set Up Firestore Database

1. Firebase Console → **Firestore Database**
2. Click "Create database"
3. Choose **Start in test mode** (for development)
   ```
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /{document=**} {
         allow read, write: if request.time < timestamp.date(2026, 3, 1);
       }
     }
   }
   ```
4. Click "Next" → Select location → "Enable"

#### Production Firestore Rules
For production, update security rules:
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users collection - only authenticated users can read/write their own data
    match /users/{userId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Add other collections as needed
    match /{document=**} {
      allow read: if request.auth != null;
    }
  }
}
```

## Testing the Authentication

### Development Mode (Mock Auth)
The app is currently in **MOCK MODE** for easier development:
- No real phone numbers needed
- Use OTP: `123456` for all numbers
- Set in `src/services/firebase.ts`:
  ```typescript
  const MOCK_AUTH_MODE = true;
  const MOCK_OTP = '123456';
  ```

### Switching to Production Mode
1. Update `src/services/firebase.ts`:
   ```typescript
   const MOCK_AUTH_MODE = false;  // Change to false
   ```
2. Update `src/services/userService.ts`:
   ```typescript
   const MOCK_MODE = false;  // Change to false
   ```
3. Ensure Firebase is properly configured (google-services.json, etc.)
4. Test with real phone numbers

## User Data Structure

User information is stored in Firestore under `/users/{uid}`:
```typescript
{
  uid: string;              // Firebase auth UID
  phoneNumber: string;      // +91xxxxxxxxxx
  name: string;             // User's full name
  email?: string;           // Optional email
  createdAt: Date;          // Account creation date
  lastLoginAt: Date;        // Last login timestamp
  isFirstTimeUser: boolean; // True on first login
  preferences: {
    language?: string;      // Default: 'en'
    notifications?: boolean;// Default: true
  }
}
```

## Auto-Login Implementation

Auto-login is handled by `AuthContext`:
1. On app start, checks for existing auth session
2. Polls Firebase auth state every 500ms
3. If user is authenticated → navigates to main app
4. If not authenticated → shows login screen

No manual login required for returning users!

## Troubleshooting

### Google Sign-In Not Working
- ✅ Check Web Client ID is correctly set in RegisterScreen.tsx
- ✅ Ensure Google Sign-In is enabled in Firebase Console
- ✅ Run `cd android && ./gradlew clean` and rebuild
- ✅ For iOS: Run `cd ios && pod install`

### OTP Not Received (Production)
- ✅ Check phone authentication is enabled in Firebase Console
- ✅ Verify phone number format: +91xxxxxxxxxx
- ✅ Check Firebase billing is enabled (Blaze plan required for phone auth)
- ✅ Add test numbers in Firebase Console for testing

### Firestore Write Failed
- ✅ Check Firestore security rules
- ✅ Verify Firebase project is selected correctly
- ✅ Ensure user is authenticated before writing

### Auto-Login Not Working
- ✅ Check `MOCK_AUTH_MODE` setting in firebase.ts
- ✅ Verify AuthContext is properly wrapped around app (in App.tsx)
- ✅ Check console logs for auth state changes

## File Structure

```
src/
├── context/
│   └── AuthContext.tsx          # Handles authentication state
├── navigation/
│   ├── Application.tsx          # Main navigator (checks auth)
│   └── paths.ts                 # Navigation routes
├── screens/
│   ├── Login/
│   │   └── LoginScreen.tsx      # Login with OTP
│   └── Register/
│       └── RegisterScreen.tsx   # User registration
├── services/
│   ├── firebase.ts              # Firebase auth service
│   └── userService.ts           # Firestore user management
```

## Next Steps

1. ✅ **Configure Firebase** (follow steps above)
2. ✅ **Add Web Client ID** to RegisterScreen.tsx
3. ✅ **Test registration flow** with mock OTP (123456)
4. ✅ **Test Google auto-fill** functionality
5. ✅ **Test auto-login** by closing and reopening app
6. ✅ **Switch to production mode** when ready
7. ✅ **Update Firestore security rules** for production

## Support

For issues:
- Check Firebase Console logs
- Review browser console for errors
- Test with mock mode first
- Verify all configuration files are in place

---

**Note**: Currently running in MOCK MODE for development. Remember to disable before production deployment!
