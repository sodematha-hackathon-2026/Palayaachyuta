# Backend Setup Complete ✅

## Overview
Your authentication system now uses **HYBRID MODE**:
- 🎭 **OTP Verification**: MOCKED (uses 123456 for all phone numbers)
- ✅ **User Accounts**: REAL Firebase Authentication
- ✅ **User Data**: REAL Firebase Firestore storage

## What Changed

### 1. Firebase Authentication Service (`src/services/firebase.ts`)

#### OTP Flow (MOCKED)
```typescript
// OTP is simulated for easy testing
const MOCK_AUTH_MODE = true;
const MOCK_OTP = '123456';

// When sending OTP
sendOTP() → Returns mock confirmation
// When verifying OTP  
confirm('123456') → Always succeeds
```

#### User Creation (REAL)
```typescript
// Email/Password Registration - Creates REAL Firebase user
signUpWithEmail(email, password) → auth().createUserWithEmailAndPassword()

// Google Sign-in - Creates REAL Firebase user
signInWithGoogle() → auth().signInWithCredential()

// Sign-in - Uses REAL Firebase authentication
signInWithEmail(email, password) → auth().signInWithEmailAndPassword()
```

#### User Management (REAL)
```typescript
// Get current user - Returns REAL Firebase user
getCurrentUser() → auth().currentUser

// Sign out - Signs out from REAL Firebase
signOut() → auth().signOut()
```

### 2. User Service (`src/services/userService.ts`)

**MOCK_MODE = false** - All data saved to Firestore

```typescript
// User profile structure in Firestore
/users/{uid} {
  uid: string;
  phoneNumber: string;
  name?: string;
  email?: string;
  address?: string;        // NEW
  city?: string;           // NEW
  state?: string;          // NEW
  pincode?: string;        // NEW
  createdAt: Date;
  lastLoginAt: Date;
  isFirstTimeUser: boolean;
  preferences: {
    language?: string;
    notifications?: boolean;
  }
}
```

## Registration Flow

### New User Registration
1. User fills registration form (name, email, phone, password)
2. User clicks "Continue with OTP"
3. **OTP sent (MOCKED)** → Always "123456"
4. User enters OTP "123456"
5. **OTP verified (MOCKED)** → Success
6. **User account created** → REAL Firebase Auth (email + password)
7. **User profile saved** → REAL Firebase Firestore with all details
8. User is logged in and redirected to app

### Google Sign-up
1. User clicks "Auto-fill with Google"
2. **Google authentication** → REAL Google OAuth
3. **Firebase user created** → REAL Firebase Auth
4. **User profile saved** → REAL Firebase Firestore
5. User is logged in

## Room Booking Flow

1. User opens Room Booking section
2. **Form auto-fills** from Firebase Firestore profile
3. User can edit any information
4. User checks "Allow data storage" consent
5. User submits booking
6. **System detects changes** (phone, email, address, etc.)
7. If changes found → **Prompts**: "Update profile?"
8. If "Yes" → **Updates Firebase Firestore** with new data
9. Booking request submitted

## Seva Booking Flow

1. User selects sevas and proceeds to form
2. **Form pre-fills** from Firebase Firestore profile
3. User can edit any information (including rashi, nakshatra, gothra)
4. User checks "Allow data storage" consent
5. User submits booking
6. **System detects changes** (phone, email, address, etc.)
7. If changes found → **Prompts**: "Update profile?"
8. If "Yes" → **Updates Firebase Firestore** with new data
9. Booking confirmed

## Data Storage Locations

### Firebase Authentication
- **Location**: Firebase Console → Authentication → Users
- **Contains**: User accounts (UID, email, phone, auth method)

### Firebase Firestore
- **Collection**: `/users/{uid}`
- **Contains**: User profiles with all details (name, email, phone, address, city, state, pincode, preferences)

### Local Storage (MMKV)
- **Purpose**: Session management only
- **Contains**: `isLoggedIn`, `userId` flags
- **Note**: NOT used for user data storage

## Testing Guide

### Test OTP Flow (Mock)
```
1. Register with any phone number
2. Use OTP: 123456 (works for all numbers)
3. ✅ User created in Firebase Auth
4. ✅ User data saved to Firestore
```

### Test Profile Auto-fill
```
1. Register and login
2. Go to Room Booking or Seva
3. ✅ Form auto-fills with your data
4. Change email or address
5. Submit booking
6. ✅ Prompted to update profile
7. Click "Yes, Update"
8. ✅ Profile updated in Firestore
```

### Verify Data in Firebase Console
```
1. Go to Firebase Console
2. Select your project: muttmobile-41b72
3. Go to: Firestore Database → users collection
4. ✅ You should see your user data
```

## Configuration

### Enable/Disable OTP Mock

**File**: `src/services/firebase.ts`

```typescript
// Line 11-13
const MOCK_AUTH_MODE = true;   // ← Set to false for real OTP
const MOCK_OTP = '123456';      // ← Mock OTP code
```

**When to use each mode:**

| Mode | Use Case | OTP | User Creation | Data Storage |
|------|----------|-----|---------------|--------------|
| `MOCK_AUTH_MODE = true` | Development/Testing | Mock (123456) | Real Firebase | Real Firestore |
| `MOCK_AUTH_MODE = false` | Production | Real SMS | Real Firebase | Real Firestore |

### Switch to Production Mode

When ready for production:

1. **Update OTP Mode**:
   ```typescript
   // src/services/firebase.ts
   const MOCK_AUTH_MODE = false;  // Disable OTP mock
   ```

2. **Configure Firebase Phone Auth**:
   - Enable Phone authentication in Firebase Console
   - Add SHA-1 certificate for Android
   - Configure iOS for phone auth
   - Set up reCAPTCHA verification

3. **Test with real phone numbers**

## Security Notes

✅ **User data is encrypted** by Firebase
✅ **Authentication is handled** by Firebase Auth
✅ **Firestore security rules** should be configured
✅ **OTP mock is for development** only - disable in production

## Benefits of This Setup

1. **Easy Development**: Test without SMS costs or rate limits
2. **Real Data Storage**: User data properly saved to Firebase
3. **Production Ready**: Just flip MOCK_AUTH_MODE to false
4. **Auto-fill Works**: Real user profiles for seamless UX
5. **Profile Sync**: Changes detected and updated automatically

## Important Files

- `src/services/firebase.ts` - Authentication service
- `src/services/userService.ts` - User profile management
- `src/screens/Register/RegisterScreen.tsx` - Registration UI
- `src/screens/RoomBooking/RoomBookingScreen.tsx` - Room booking with auto-fill
- `src/screens/Sevas/DevoteeFormScreen.tsx` - Seva booking with auto-fill

## Summary

✅ **OTP**: Mocked (123456) for easy testing
✅ **User Accounts**: Created in real Firebase Auth
✅ **User Data**: Saved to real Firebase Firestore
✅ **Auto-fill**: Works from real Firestore data
✅ **Profile Updates**: Saved to real Firestore
✅ **Production Ready**: Just disable OTP mock when ready

---

**Last Updated**: February 6, 2026
**Status**: ✅ Fully Functional - Ready for Testing
