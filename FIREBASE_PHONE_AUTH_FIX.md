# Firebase Phone Authentication Fix Guide

## Current Status
✅ **Mock Mode Enabled** - App will work for testing with OTP: `123456`  
⚠️ **Production Fix Required** - Follow steps below for real Phone Auth

---

## The Problem
Your `google-services.json` is missing OAuth client configuration. This happens when SHA-1/SHA-256 certificates are not added to Firebase project.

---

## Step-by-Step Fix

### Step 1: Get Your SHA-1 Certificate

Open PowerShell in your project folder and run:

```powershell
cd android
.\gradlew signingReport
```

**Look for this section:**
```
Variant: debug
Config: debug
Store: C:\Users\SAMANTH\.android\debug.keystore
Alias: AndroidDebugKey
MD5: XX:XX:XX...
SHA1: AA:BB:CC:DD:EE:FF:11:22:33:44:55:66:77:88:99:00:AA:BB:CC:DD
SHA-256: XX:XX:XX...
```

📋 **Copy both SHA-1 and SHA-256** values

---

### Step 2: Add Certificates to Firebase

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Select project: **muttmobile-41b72**
3. Click ⚙️ (Settings) → **Project Settings**
4. Scroll to **Your apps** section
5. Find your Android app: `com.muttmobile`
6. Click **Add fingerprint**
7. Paste SHA-1, click **Save**
8. Click **Add fingerprint** again
9. Paste SHA-256, click **Save**

---

### Step 3: Enable Phone Authentication

1. In Firebase Console, go to **Authentication**
2. Click **Sign-in method** tab
3. Find **Phone** in the list
4. Click **Phone** → Click **Enable**
5. Click **Save**

---

### Step 4: Download New google-services.json

1. Still in **Project Settings** → **Your apps**
2. Click **Download google-services.json** button
3. Replace the file at:
   ```
   android/app/google-services.json
   ```

---

### Step 5: Disable Mock Mode

Edit `src/services/firebase.ts`:

```typescript
// Change this line:
const MOCK_AUTH_MODE = true;

// To this:
const MOCK_AUTH_MODE = false;
```

---

### Step 6: Rebuild and Test

```powershell
$env:Path += ";C:\Program Files\nodejs;C:\Users\SAMANTH\AppData\Local\Android\Sdk\platform-tools"
npm run android
```

---

## Testing with Mock Mode (Current Setup)

While Mock Mode is enabled:

1. Open the app on your device
2. Go to Register screen
3. Enter any details:
   - Name: Your Name
   - Email: test@example.com
   - Phone: 9876543210
   - Password: password123
4. Click "Send OTP"
5. Enter OTP: **123456**
6. Click "Verify OTP"
7. ✅ You should be logged in!

---

## Verify Firebase Console Setup

### Check 1: Billing Enabled
- Firebase Console → ⚙️ → Usage and billing → Details & settings
- Should show "Blaze (Pay as you go)" plan

### Check 2: Phone Auth Enabled
- Firebase Console → Authentication → Sign-in method
- Phone should show "Enabled"

### Check 3: SHA Certificates Added
- Firebase Console → ⚙️ → Project Settings → Your apps
- Should show SHA-1 and SHA-256 under your Android app

---

## Troubleshooting

### Still getting BILLING_NOT_ENABLED error?
- Make sure you completed **Step 3** (Enable Phone provider)
- Wait 5-10 minutes after enabling for Firebase to update
- Clear app data and reinstall

### SHA command not working?
Try:
```powershell
cd android
.\gradlew.bat signingReport
```

### New google-services.json not working?
- Make sure the package name matches: `com.muttmobile`
- Clean build: `cd android && .\gradlew clean && cd ..`
- Rebuild: `npm run android`

---

## Production Release Note

For production (release build), you'll need to:
1. Get SHA-1 from your **release keystore** (not debug)
2. Add that SHA-1 to Firebase as well
3. Generate new google-services.json
4. Use that for release builds

---

**Need Help?** Check Firebase docs: https://firebase.google.com/docs/auth/android/phone-auth
