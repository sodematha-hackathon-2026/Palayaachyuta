# Firebase Production Setup - Complete Step-by-Step Guide

## 🎯 What We're Going to Do

1. Create a Firebase project
2. Add Android and iOS apps to Firebase
3. Download configuration files
4. Set up Phone Authentication
5. Set up Firestore Database
6. Configure Google Sign-In
7. Update your code with real credentials
8. Test everything

**Time needed:** 30-45 minutes

---

## PART 1: Create Firebase Project

### Step 1: Go to Firebase Console

1. Open your browser and go to: **https://console.firebase.google.com**
2. Sign in with your Google account
3. You should see the Firebase welcome screen

### Step 2: Create New Project

1. Click the **"Create a project"** button (big blue/purple button)
2. Enter project name: **`Palayaachyuta`** (or whatever you prefer)
3. Click **"Continue"**

### Step 3: Google Analytics (Optional)

1. You'll be asked: "Enable Google Analytics for this project?"
2. **Recommended**: Toggle **OFF** for now (you can add later)
3. If you keep it ON, select your country and accept terms
4. Click **"Create project"**

### Step 4: Wait for Project Creation

1. Firebase will set up your project (takes 20-30 seconds)
2. You'll see a loading screen with "Creating your project..."
3. When done, click **"Continue"**

✅ **Checkpoint:** You should now see your Firebase project dashboard!

---

## PART 2: Add Android App to Firebase

### Step 1: Find Your Android Package Name

Before adding the app, we need your package name:

1. Open file: `android/app/build.gradle`
2. Look for line that says: `applicationId "com.something"`
3. Copy this package name (example: `com.muttmobile` or `com.sodemutt`)

**Your package name is probably:** `com.muttmobile`

### Step 2: Add Android App in Firebase

1. On Firebase dashboard, click the **Android icon** (🤖 with "Add app" text)
2. You'll see "Add Firebase to your Android app" form

### Step 3: Fill in App Details

1. **Android package name:** Paste your package name (e.g., `com.muttmobile`)
2. **App nickname (optional):** Can write `Palayaachyuta Android` or leave blank
3. **Debug signing certificate SHA-1 (optional):** Skip this for now
4. Click **"Register app"**

### Step 4: Download google-services.json

1. You'll see **"Download google-services.json"** section
2. Click the **"Download google-services.json"** button
3. Save the file (it goes to your Downloads folder)

### Step 5: Add File to Your Project

**IMPORTANT:** Move the file to the right location!

1. Open your Downloads folder
2. Find `google-services.json` file
3. **Copy** this file to: `C:\Users\SAMANTH\Desktop\BOSSSS\android\app\`
4. **Verify:** File should be at `android/app/google-services.json`

### Step 6: Complete Android Setup

1. Back in Firebase, click **"Next"** (ignore the gradle code, it's already in your project)
2. Click **"Next"** again
3. Click **"Continue to console"**

✅ **Checkpoint:** Android app added! You should see it on your Firebase dashboard.

---

## PART 3: Add iOS App to Firebase

### Step 1: Find Your iOS Bundle ID

1. Open file: `ios/MuttMobile/Info.plist` in a text editor
2. Look for: `<key>CFBundleIdentifier</key>`
3. The next line has your bundle ID, like: `<string>org.reactjs.native.example.MuttMobile</string>`
4. Copy the bundle ID (the part inside `<string>...</string>`)

**Your bundle ID is likely:** `org.reactjs.native.example.MuttMobile`

### Step 2: Add iOS App in Firebase

1. On Firebase dashboard, click the **iOS+ icon** (🍎 with "Add app" text)
2. You'll see "Add Firebase to your Apple app" form

### Step 3: Fill in App Details

1. **iOS bundle ID:** Paste your bundle ID
2. **App nickname (optional):** Can write `Palayaachyuta iOS` or leave blank
3. **App Store ID (optional):** Leave blank for now
4. Click **"Register app"**

### Step 4: Download GoogleService-Info.plist

1. You'll see **"Download GoogleService-Info.plist"** section
2. Click the **"Download GoogleService-Info.plist"** button
3. Save the file (goes to Downloads)

### Step 5: Add File to iOS Project (IMPORTANT!)

**We need to use Xcode for this:**

1. Open Terminal/PowerShell in your project folder
2. Navigate to iOS folder: `cd ios`
3. Open Xcode workspace: `start MuttMobile.xcworkspace` (or double-click the file)
4. In Xcode, you'll see your project structure on the left
5. Find the **"MuttMobile"** folder (the yellow folder icon)
6. **Right-click** on it → Select **"Add Files to MuttMobile..."**
7. Navigate to your Downloads folder
8. Select **GoogleService-Info.plist**
9. ✅ **IMPORTANT:** Check **"Copy items if needed"**
10. Make sure **"MuttMobile" target is checked**
11. Click **"Add"**

### Step 6: Complete iOS Setup

1. Back in Firebase console, click **"Next"**
2. Click **"Next"** again (SDKs already installed)
3. Click **"Next"** once more
4. Click **"Continue to console"**

✅ **Checkpoint:** iOS app added! You should see both Android and iOS apps on your Firebase dashboard.

---

## PART 4: Enable Phone Authentication

### Step 1: Go to Authentication

1. In Firebase console, look at the left sidebar
2. Click on **"Build"** to expand it (if not already expanded)
3. Click on **"Authentication"**

### Step 2: Get Started

1. If this is your first time, you'll see **"Get started"** button
2. Click **"Get started"**
3. You'll see the "Sign-in method" tab

### Step 3: Enable Phone Sign-In

1. You'll see a list of sign-in providers
2. Find **"Phone"** in the list
3. Click on **"Phone"** row
4. You'll see a toggle that says "Enable"
5. **Toggle it ON** (it should turn blue/green)
6. Click **"Save"**

### Step 4: Add Test Phone Numbers (For Development)

**IMPORTANT:** For testing without real SMS, add test numbers:

1. Still in Authentication → Sign-in method tab
2. Scroll down to find **"Phone numbers for testing"** section
3. Click to expand it
4. Click **"Add phone number"**
5. Enter:
   - **Phone number:** `+919876543210` (or any Indian number with +91)
   - **Test code:** `123456`
6. Click **"Add"**
7. You can add more test numbers if needed

✅ **Checkpoint:** Phone authentication is now enabled!

---

## PART 5: Enable Google Sign-In

### Step 1: Enable Google Provider

1. Still in **Authentication → Sign-in method**
2. Find **"Google"** in the providers list
3. Click on **"Google"** row
4. **Toggle Enable ON**
5. Select a **Project support email** from dropdown (your Gmail)
6. Click **"Save"**

### Step 2: Get Web Client ID (VERY IMPORTANT!)

**This is what you need for Google auto-fill:**

1. Still on the Google provider settings
2. Look for **"Web SDK configuration"** section
3. You'll see **"Web client ID"**
4. It looks like: `123456789-abcdefghijklmnop.apps.googleusercontent.com`
5. **Click the COPY icon** next to it
6. **Save this somewhere** - we'll use it in the next part!

Example of what it looks like:
```
615234789012-abc123xyz456def789ghi012.apps.googleusercontent.com
```

✅ **Checkpoint:** Save that Web Client ID! We need it soon.

---

## PART 6: Set Up Firestore Database

### Step 1: Go to Firestore

1. In left sidebar, under **"Build"**, click **"Firestore Database"**
2. You'll see "Cloud Firestore" page

### Step 2: Create Database

1. Click **"Create database"** button
2. You'll see "Create database" modal

### Step 3: Choose Security Rules

You have two options:

**Option 1: Test Mode (Recommended for Development)**
1. Select **"Start in test mode"**
2. Click **"Next"**

**Option 2: Production Mode (For Live App)**
1. Select **"Start in production mode"**
2. Click **"Next"**
3. (We'll update rules later)

**Recommendation:** Start with **Test mode** for now.

### Step 4: Choose Location

1. Select **Cloud Firestore location**
2. Choose closest to India: **`asia-south1` (Mumbai)** or **`asia-southeast1` (Singapore)**
3. ⚠️ **IMPORTANT:** Location cannot be changed later!
4. Click **"Enable"**

### Step 5: Wait for Setup

1. Firebase creates your database (takes 30-60 seconds)
2. You'll see loading screen
3. When done, you'll see empty Firestore console

✅ **Checkpoint:** Firestore is ready! You'll see "Start collection" button.

---

## PART 7: Update Security Rules (Important!)

### Step 1: Go to Rules Tab

1. In Firestore Database page, click **"Rules"** tab (top of page)
2. You'll see the rules editor

### Step 2: Update Rules for Development

For now, use these rules (allows authenticated users):

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow read/write for authenticated users only
    match /users/{userId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Allow reading other collections if authenticated
    match /{document=**} {
      allow read: if request.auth != null;
    }
  }
}
```

### Step 3: Publish Rules

1. Copy the rules above
2. Paste in the editor (replace everything)
3. Click **"Publish"** button (top right)
4. Confirm by clicking **"Publish"** in the dialog

✅ **Checkpoint:** Security rules are set!

---

## PART 8: Update Your Code

Now we update your React Native app with the real credentials!

### Step 1: Update Google Sign-In Web Client ID

1. Open file: `src/screens/Register/RegisterScreen.tsx`
2. Find line ~56 (search for "GoogleSignin.configure")
3. Replace the Web Client ID:

**Before:**
```typescript
GoogleSignin.configure({
  webClientId: '123456789-example.apps.googleusercontent.com', // Replace with your actual web client ID
  offlineAccess: true,
});
```

**After:**
```typescript
GoogleSignin.configure({
  webClientId: 'YOUR-ACTUAL-WEB-CLIENT-ID.apps.googleusercontent.com', // Paste the ID you copied
  offlineAccess: true,
});
```

**Replace** `YOUR-ACTUAL-WEB-CLIENT-ID.apps.googleusercontent.com` with the Web Client ID you copied in Part 5!

### Step 2: Disable Mock Mode in Firebase Service

1. Open file: `src/services/firebase.ts`
2. Find line ~10
3. Change `MOCK_AUTH_MODE` to `false`

**Before:**
```typescript
const MOCK_AUTH_MODE = true;
const MOCK_OTP = '123456';
```

**After:**
```typescript
const MOCK_AUTH_MODE = false;  // ← Changed to false
const MOCK_OTP = '123456';
```

### Step 3: Disable Mock Mode in User Service

1. Open file: `src/services/userService.ts`
2. Find line ~18
3. Change `MOCK_MODE` to `false`

**Before:**
```typescript
const MOCK_MODE = true;
```

**After:**
```typescript
const MOCK_MODE = false;  // ← Changed to false
```

✅ **Checkpoint:** Your code is now configured for production Firebase!

---

## PART 9: Verify Configuration Files

### Check Android Configuration

1. Verify file exists: `android/app/google-services.json`
2. Open it and check it has your project info
3. Should see your project ID and package name

### Check iOS Configuration

1. Open Xcode workspace: `ios/MuttMobile.xcworkspace`
2. In project navigator (left side), expand **MuttMobile** folder
3. You should see **GoogleService-Info.plist** file
4. If you click on it, you should see XML content with your project details

✅ **Checkpoint:** Both config files are in place!

---

## PART 10: Test Your Setup

### Step 1: Clean Build

**For Android:**
```powershell
cd android
./gradlew clean
cd ..
```

**For iOS:**
```powershell
cd ios
rm -rf Pods
pod install
cd ..
```

### Step 2: Rebuild Your App

```powershell
npm run android
# or
npm run ios
```

### Step 3: Test Registration

1. App should open
2. Click **"Create Account"**
3. Fill in your details:
   - **Name:** Your real name
   - **Email:** Your email
   - **Phone:** Use the test number: `9876543210`
4. Accept Terms
5. Click **"Continue with OTP"**
6. Enter test OTP: **`123456`** (the one we configured)
7. ✅ Should register successfully!

### Step 4: Check Firestore

1. Go back to Firebase Console
2. Click **Firestore Database** in sidebar
3. Click **"Data"** tab
4. You should see **"users"** collection
5. Click on it to see your user data!

### Step 5: Test Auto-Login

1. Close your app completely
2. Reopen it
3. ✅ Should auto-login and go straight to main app!

---

## PART 11: Testing with Real Phone Numbers

### Option A: Use Test Numbers (Free)

You've already set up test number `+919876543210` with code `123456`

Add more test numbers in Firebase:
1. Authentication → Sign-in method → Phone numbers for testing
2. Add more numbers if needed

### Option B: Use Real SMS (Requires Billing)

**⚠️ Note:** Real SMS requires Firebase Blaze (Pay-as-you-go) plan

To enable:
1. Firebase Console → Click ⚙️ (Settings)
2. Go to **"Usage and billing"** tab
3. Click **"Modify plan"**
4. Select **"Blaze Plan"**
5. Add payment method
6. Set a budget limit to control costs

**SMS Pricing in India:** ~₹0.50 per SMS

---

## 🎉 You're Done! Final Checklist

Double-check everything:

- ✅ Firebase project created
- ✅ Android app added to Firebase
- ✅ `google-services.json` in `android/app/` folder
- ✅ iOS app added to Firebase  
- ✅ `GoogleService-Info.plist` added to Xcode project
- ✅ Phone authentication enabled
- ✅ Test phone numbers added
- ✅ Google Sign-In enabled
- ✅ Web Client ID copied
- ✅ Firestore database created
- ✅ Security rules updated
- ✅ Web Client ID updated in RegisterScreen.tsx
- ✅ MOCK_AUTH_MODE set to `false`
- ✅ MOCK_MODE set to `false`
- ✅ App tested and working!

---

## 🔥 Quick Reference

### Important URLs
- **Firebase Console:** https://console.firebase.google.com
- **Your Project:** https://console.firebase.google.com/project/YOUR-PROJECT-ID

### Important Files
- `android/app/google-services.json` - Android config
- `ios/MuttMobile/GoogleService-Info.plist` - iOS config
- `src/services/firebase.ts` - Auth service (MOCK_AUTH_MODE = false)
- `src/services/userService.ts` - User service (MOCK_MODE = false)
- `src/screens/Register/RegisterScreen.tsx` - Web Client ID

### Test Credentials
- **Test Phone:** +919876543210
- **Test OTP:** 123456

---

## 🆘 Troubleshooting

### "Default FirebaseApp is not initialized"
- ✅ Check `google-services.json` is in correct location
- ✅ Rebuild app: `./gradlew clean` then rebuild

### "No Firebase App"
- ✅ Check GoogleService-Info.plist is added to Xcode
- ✅ Rebuild app with Xcode

### "Invalid phone number"
- ✅ Use test number: +919876543210
- ✅ Ensure it's added in Firebase Console test numbers

### "Invalid OTP"
- ✅ Use 123456 for test numbers
- ✅ Check you added the test number in Firebase Console

### Google Sign-In not working
- ✅ Verify Web Client ID is correct in RegisterScreen.tsx
- ✅ Rebuild app after changing

### Firestore write failed
- ✅ Check security rules are published
- ✅ Ensure user is authenticated before writing

---

## 📞 Need More Help?

If you get stuck:
1. Check Firebase Console for error messages
2. Look at your app logs (React Native console)
3. Review the troubleshooting section above
4. Firebase has great documentation: https://firebase.google.com/docs

---

**Congratulations! 🎉 Your app is now connected to Firebase and ready for production!**
