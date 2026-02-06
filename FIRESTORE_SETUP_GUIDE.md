# Firebase Firestore Setup Guide

This guide will help you set up Firebase Firestore to store 100+ stotras remotely.

## Step 1: Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project" or select existing project
3. Follow the wizard to create your project

## Step 2: Enable Firestore Database

1. In Firebase Console, go to **Build** → **Firestore Database**
2. Click **Create database**
3. Choose production mode (for security rules) or test mode (for development)
4. Select your region (choose closest to your users)

## Step 3: Enable Firebase Storage

1. Go to **Build** → **Storage**
2. Click **Get started**
3. Use default security rules for now
4. Create an `audio` folder in Storage root

## Step 4: Download Configuration Files

### For Android:
1. In Firebase Console, go to **Project Settings** → **Your apps**
2. Click on Android app (or add new Android app)
3. Package name: `com.muttmobile`
4. Download `google-services.json`
5. Replace the file at: `android/app/google-services.json`

### For Admin SDK (Firestore uploads):
1. Go to **Project Settings** → **Service Accounts**
2. Click **Generate new private key**
3. Save as `firebase-admin-key.json` in project root
4. ⚠️ **DO NOT commit this file to Git!**

## Step 5: Set Firestore Security Rules

In Firestore console, go to **Rules** and use:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Stotras collection - read for all, write for admin only
    match /stotras/{stotraId} {
      allow read: if true;
      allow write: if request.auth != null && request.auth.token.admin == true;
    }
    
    // User data - users can only read/write their own data
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

## Step 6: Set Storage Security Rules

In Storage console, go to **Rules** and use:

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    // Audio files - read for all, write for admin only
    match /audio/{audioFile} {
      allow read: if true;
      allow write: if request.auth != null && request.auth.token.admin == true;
    }
  }
}
```

## Step 7: Install Firebase Admin SDK

```bash
npm install firebase-admin --save-dev
```

## Step 8: Upload Stotras to Firestore

Use the upload script with your Excel file:

```bash
node scripts/upload-stotras-to-firestore.js BOSS_DATA.xlsx firebase-admin-key.json
```

The script will:
- ✅ Read stotras from Excel
- ✅ Convert to Firestore format
- ✅ Upload to `stotras` collection
- ✅ Show progress for each stotra

## Step 9: Upload Audio Files to Storage

You can upload audio files manually or use Firebase Console:

1. Go to **Storage** in Firebase Console
2. Create folder: `audio/`
3. Upload MP3 files with naming: `{stotraId}.mp3`
   - Example: `1.mp3`, `2.mp3`, etc.

Or use Firebase Storage upload script (create if needed).

## Step 10: Test in App

1. Replace `google-services.json` with real credentials
2. Update `src/services/firebase.ts` to disable mock mode:
   ```typescript
   const MOCK_AUTH_MODE = false; // Change to false
   ```
3. Run the app: `npm run android`
4. Check Stotra list - should show both local and remote stotras
5. Test download feature for remote stotras

## Firestore Data Structure

Each stotra document in `stotras` collection:

```javascript
{
  id: "101",
  title: "Navagraha Stotra",
  titleKannada: "ನವಗ್ರಹ ಸ್ತೋತ್ರ",
  titleSanskrit: "नवग्रह स्तोत्र",
  author: "Sri Vadiraja Tirtha",
  category: "stotra",
  subcategory: "Planetary",
  duration: "02:30",
  audioUrl: "audio/101.mp3",
  source: "remote",
  featured: false,
  description: "Navagraha Stotra by Sri Vadiraja Tirtha",
  benefits: "Removes planetary afflictions",
  verses: [
    {
      number: 1,
      kannada: "ಸೂರ್ಯಾಯ ನಮಃ...",
      english: "Salutations to Sun...",
      sanskrit: "सूर्याय नमः..."
    }
  ],
  fileSize: 2458000,
  createdAt: Timestamp,
  updatedAt: Timestamp
}
```

## Troubleshooting

### Issue: "Default Firebase app not configured"
- Solution: Ensure `google-services.json` is in `android/app/`
- Rebuild: `cd android && ./gradlew clean`

### Issue: "Permission denied" when uploading
- Solution: Check Firestore security rules allow writes
- Use test mode initially: `allow read, write: if true;`

### Issue: Audio not downloading
- Solution: Check Storage rules allow reads
- Verify audio files exist at `audio/{id}.mp3`

### Issue: Stotras not appearing
- Solution: Check internet connection
- Verify Firestore has documents in `stotras` collection
- Check app logs for errors

## Next Steps

1. ✅ Upload 50-100 stotras to Firestore
2. ✅ Upload corresponding audio files to Storage
3. ✅ Test download and offline playback
4. ✅ Set up real authentication (optional)
5. ✅ Monitor usage in Firebase Console

## Security Recommendations

1. 🔒 Keep `firebase-admin-key.json` secret
2. 🔒 Add to `.gitignore`:
   ```
   firebase-admin-key.json
   google-services.json
   ```
3. 🔒 Use production Firestore rules (require auth for writes)
4. 🔒 Set up Firebase App Check for additional security
5. 🔒 Monitor usage quotas in Firebase Console

---

**Note**: The app already has the hybrid architecture implemented:
- Local stotras (bundled in app) - instant access
- Remote stotras (Firestore) - downloaded on demand
- Downloaded cache (RNFS) - offline playback

All you need is to upload data to Firestore and Storage!
