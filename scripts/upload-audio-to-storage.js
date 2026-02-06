/**
 * Upload Audio Files to Firebase Storage
 * 
 * This script uploads MP3 files to Firebase Storage
 * Usage: node scripts/upload-audio-to-storage.js <audio-folder> <firebase-credentials.json>
 */

const admin = require('firebase-admin');
const fs = require('fs');
const path = require('path');

async function uploadAudioFiles(audioFolder, credentialsFile) {
  if (!fs.existsSync(audioFolder)) {
    console.error(`❌ Error: Audio folder not found: ${audioFolder}`);
    return;
  }

  if (!fs.existsSync(credentialsFile)) {
    console.error(`❌ Error: Credentials file not found: ${credentialsFile}`);
    return;
  }

  // Initialize Firebase Admin
  const serviceAccount = require(path.resolve(credentialsFile));
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
    storageBucket: serviceAccount.project_id + '.appspot.com'
  });

  const bucket = admin.storage().bucket();

  console.log('📂 Reading audio folder:', audioFolder);
  const files = fs.readdirSync(audioFolder).filter(f => f.endsWith('.mp3'));
  
  if (files.length === 0) {
    console.log('⚠️  No MP3 files found in folder');
    return;
  }

  console.log(`✅ Found ${files.length} audio files\n`);
  console.log('🚀 Uploading to Firebase Storage...\n');

  let successCount = 0;
  let failCount = 0;

  for (const file of files) {
    try {
      const filePath = path.join(audioFolder, file);
      const destination = `audio/${file}`;
      
      await bucket.upload(filePath, {
        destination: destination,
        metadata: {
          contentType: 'audio/mpeg',
          metadata: {
            uploadedBy: 'upload-script',
            uploadedAt: new Date().toISOString()
          }
        }
      });

      // Make file publicly accessible
      await bucket.file(destination).makePublic();

      const fileSize = fs.statSync(filePath).size;
      const fileSizeMB = (fileSize / (1024 * 1024)).toFixed(2);
      
      console.log(`✅ Uploaded: ${file} (${fileSizeMB} MB)`);
      successCount++;
    } catch (error) {
      console.error(`❌ Failed: ${file} - ${error.message}`);
      failCount++;
    }
  }

  console.log(`\n📊 Summary:`);
  console.log(`   ✅ Successful: ${successCount}`);
  console.log(`   ❌ Failed: ${failCount}`);
  console.log(`\n✨ Done!\n`);

  process.exit(0);
}

async function main() {
  const args = process.argv.slice(2);
  
  if (args.length < 2) {
    console.log('\n📋 Usage: node scripts/upload-audio-to-storage.js <audio-folder> <firebase-credentials.json>\n');
    console.log('Example: node scripts/upload-audio-to-storage.js ./audio firebase-admin-key.json\n');
    console.log('Note: Audio files should be named as {stotraId}.mp3 (e.g., 1.mp3, 2.mp3, 101.mp3)\n');
    return;
  }

  const audioFolder = args[0];
  const credentialsFile = args[1];

  await uploadAudioFiles(audioFolder, credentialsFile);
}

main().catch(error => {
  console.error('❌ Error:', error);
  process.exit(1);
});
