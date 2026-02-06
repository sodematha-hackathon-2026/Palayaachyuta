/**
 * Upload Stotras from Excel to Firebase Firestore
 * 
 * This script reads stotras from Excel and uploads them to Firestore
 * Usage: node scripts/upload-stotras-to-firestore.js <excel-file> <firebase-credentials.json>
 */

const XLSX = require('xlsx');
const admin = require('firebase-admin');
const fs = require('fs');
const path = require('path');

// Parse verses from text block
function parseVerses(verseText) {
  if (!verseText || typeof verseText !== 'string') return [];
  
  const verses = verseText
    .split(/\n\n+/)
    .map(v => v.trim())
    .filter(v => v.length > 0);
  
  return verses;
}

// Convert Excel row to Firestore stotra document
function convertToFirestoreStotra(row, index) {
  const kannadaVerses = parseVerses(row.verses_kannada || '');
  const englishVerses = parseVerses(row.verses_english || '');
  const sanskritVerses = parseVerses(row.verses_sanskrit || '');
  
  const maxVerses = Math.max(kannadaVerses.length, englishVerses.length, sanskritVerses.length);
  
  const verses = [];
  for (let i = 0; i < maxVerses; i++) {
    verses.push({
      number: i + 1,
      kannada: kannadaVerses[i] || '',
      english: englishVerses[i] || '',
      sanskrit: sanskritVerses[i] || '',
    });
  }

  // Estimate duration
  const durationMinutes = Math.floor((verses.length * 30) / 60);
  const durationSeconds = ((verses.length * 30) % 60);
  const duration = `${String(durationMinutes).padStart(2, '0')}:${String(durationSeconds).padStart(2, '0')}`;
  
  const stotraId = row.id?.toString() || (index + 100).toString();
  
  return {
    id: stotraId,
    title: row.Title || '',
    titleKannada: row.Kannada_title || row.Title || '',
    titleSanskrit: row.Sanskrit_title || '',
    author: row.author || 'Sri Vadiraja Tirtha',
    category: 'stotra',
    subcategory: row.category?.trim() || 'General Stotra',
    duration: duration,
    audioUrl: `audio/${stotraId}.mp3`, // Path in Firebase Storage
    source: 'remote',
    featured: row.featured === 'true' || row.featured === true || false,
    description: `${row.Title || 'Stotra'} by ${row.author || 'Sri Vadiraja Tirtha'}`,
    benefits: row.benefits || 'Brings spiritual peace and devotion',
    verses: verses,
    fileSize: 0, // Will be updated when audio is uploaded
    createdAt: admin.firestore.FieldValue.serverTimestamp(),
    updatedAt: admin.firestore.FieldValue.serverTimestamp(),
  };
}

// Read Excel file
function readExcelFile(filePath) {
  const workbook = XLSX.readFile(filePath);
  const sheetName = workbook.SheetNames[0];
  const worksheet = workbook.Sheets[sheetName];
  const data = XLSX.utils.sheet_to_json(worksheet);
  return data;
}

async function main() {
  const args = process.argv.slice(2);
  
  if (args.length < 2) {
    console.log('\n📋 Usage: node scripts/upload-stotras-to-firestore.js <excel-file> <firebase-credentials.json>\n');
    console.log('Example: node scripts/upload-stotras-to-firestore.js stotras.xlsx firebase-admin-key.json\n');
    return;
  }

  const excelFile = args[0];
  const credentialsFile = args[1];

  // Check files exist
  if (!fs.existsSync(excelFile)) {
    console.error(`❌ Error: Excel file not found: ${excelFile}`);
    return;
  }

  if (!fs.existsSync(credentialsFile)) {
    console.error(`❌ Error: Credentials file not found: ${credentialsFile}`);
    return;
  }

  // Initialize Firebase Admin
  const serviceAccount = require(path.resolve(credentialsFile));
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount)
  });

  const db = admin.firestore();
  
  console.log('📖 Reading Excel file:', excelFile);
  const rows = readExcelFile(excelFile);
  console.log(`✅ Found ${rows.length} stotras\n`);

  const stotras = rows.map((row, index) => convertToFirestoreStotra(row, index));

  console.log('🚀 Uploading to Firestore...\n');
  
  let successCount = 0;
  let failCount = 0;

  for (const stotra of stotras) {
    try {
      await db.collection('stotras').doc(stotra.id).set(stotra);
      console.log(`✅ Uploaded: ${stotra.title} (ID: ${stotra.id})`);
      successCount++;
    } catch (error) {
      console.error(`❌ Failed: ${stotra.title} - ${error.message}`);
      failCount++;
    }
  }

  console.log(`\n📊 Summary:`);
  console.log(`   ✅ Successful: ${successCount}`);
  console.log(`   ❌ Failed: ${failCount}`);
  console.log(`\n✨ Done!\n`);

  process.exit(0);
}

main().catch(error => {
  console.error('❌ Error:', error);
  process.exit(1);
});
