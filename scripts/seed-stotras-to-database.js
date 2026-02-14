/**
 * Seed Stotras to Database via Admin API
 * 
 * This script reads stotras from BOSS_DATA Excel file and seeds them to the database
 * via the Admin API endpoints.
 * 
 * Usage: 
 *   node scripts/seed-stotras-to-database.js [backend-url]
 * 
 * Example:
 *   node scripts/seed-stotras-to-database.js http://localhost:8080
 */

const XLSX = require('xlsx');
const fs = require('fs');
const path = require('path');

// Configuration
const DEFAULT_BACKEND_URL = 'http://localhost:8080';
const EXCEL_FILE = path.join(__dirname, '../BOSS_DATA (1).xlsx');

// Parse verses from text block
function parseVerses(verseText) {
  if (!verseText || typeof verseText !== 'string') return [];
  
  const verses = verseText
    .split(/\r?\n\r?\n+/)
    .map(v => v.trim().replace(/\r?\n/g, '\n'))
    .filter(v => v.length > 0);
  
  return verses;
}

// Convert Excel row to API request format
function convertToApiRequest(row, index) {
  const kannadaVerses = parseVerses(row.verses_kannada || '');
  const englishVerses = parseVerses(row.verses_english || '');
  const sanskritVerses = parseVerses(row.verses_sanskrit || '');
  
  const maxVerses = Math.max(kannadaVerses.length, englishVerses.length, sanskritVerses.length, 1);
  
  const verses = [];
  for (let i = 0; i < maxVerses; i++) {
    verses.push({
      number: i + 1,
      kannada: kannadaVerses[i] || '',
      english: englishVerses[i] || '',
      sanskrit: sanskritVerses[i] || '',
    });
  }

  const stotraId = (row.id || (index + 1)).toString();
  
  // Estimate duration
  const totalSeconds = Math.max(verses.length * 30, 120);
  const durationMinutes = Math.floor(totalSeconds / 60);
  const durationSeconds = totalSeconds % 60;
  const duration = `${String(durationMinutes).padStart(2, '0')}:${String(durationSeconds).padStart(2, '0')}`;
  
  const title = (row.Title || '').trim();
  const titleKannada = (row.Kannada_title || row.Title || '').trim();
  const titleSanskrit = (row.Sanskrit_title || '').trim();
  const author = (row.author || 'Sri Vadiraja Tirtha').trim();
  const category = ((row['category '] || row.category || 'stotra').trim().toLowerCase() === 'song') ? 'song' : 'stotra';
  
  const audioFilename = title
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, '')
    .replace(/\s+/g, '-')
    .substring(0, 30) || `stotra-${stotraId}`;

  return {
    stotraId: stotraId,
    title: title,
    titleKannada: titleKannada,
    titleSanskrit: titleSanskrit,
    author: author,
    category: category,
    subcategory: category === 'song' ? 'Devotional Song' : 'General Stotra',
    duration: duration,
    audioUrl: `bundled://${audioFilename}.mp3`,
    source: 'local',
    audioSource: 'bundled',
    description: `${title} by ${author}`,
    benefits: 'Brings spiritual peace and devotion',
    featured: index < 5,
    isActive: true,
    displayOrder: index,
    verses: verses,
  };
}

// Sleep helper
function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// Make API request
async function createStotra(backendUrl, stotraData) {
  const fetch = (await import('node-fetch')).default;
  
  const response = await fetch(`${backendUrl}/api/dev/seed-stotra`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(stotraData),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`API Error: ${response.status} - ${errorText}`);
  }

  return await response.json();
}

// Check if backend is running
async function checkBackend(backendUrl) {
  try {
    const fetch = (await import('node-fetch')).default;
    const response = await fetch(`${backendUrl}/actuator/health`, { timeout: 5000 });
    return response.ok;
  } catch (error) {
    return false;
  }
}

// Main function
async function main() {
  const args = process.argv.slice(2);
  const backendUrl = args[0] || DEFAULT_BACKEND_URL;

  console.log('\n🕉️  Stotra Database Seeder\n');
  console.log(`Backend URL: ${backendUrl}`);
  console.log(`Excel File: ${EXCEL_FILE}\n`);

  // Check if Excel file exists
  if (!fs.existsSync(EXCEL_FILE)) {
    console.error(`❌ Error: Excel file not found: ${EXCEL_FILE}`);
    console.log('\nPlease ensure BOSS_DATA (1).xlsx is present in the project root.');
    process.exit(1);
  }

  // Check if backend is running
  console.log('🔍 Checking backend connection...');
  const isBackendUp = await checkBackend(backendUrl);
  
  if (!isBackendUp) {
    console.error(`❌ Error: Cannot connect to backend at ${backendUrl}`);
    console.log('\nPlease ensure the backend server is running:');
    console.log('  cd backend && mvn spring-boot:run');
    process.exit(1);
  }
  console.log('✅ Backend is running\n');

  // Read Excel file
  console.log('📖 Reading Excel file...');
  const workbook = XLSX.readFile(EXCEL_FILE);
  console.log(`   Found sheets: ${workbook.SheetNames.join(', ')}`);

  // Read all data from both sheets
  const allRows = [];
  workbook.SheetNames.forEach(sheetName => {
    const worksheet = workbook.Sheets[sheetName];
    const data = XLSX.utils.sheet_to_json(worksheet);
    console.log(`   - ${sheetName}: ${data.length} rows`);
    allRows.push(...data);
  });

  console.log(`\n✅ Total stotras to seed: ${allRows.length}\n`);

  // Seed each stotra
  let successCount = 0;
  let errorCount = 0;
  const errors = [];

  console.log('🌱 Seeding stotras to database...\n');

  for (let i = 0; i < allRows.length; i++) {
    const row = allRows[i];
    const stotraData = convertToApiRequest(row, i);
    
    try {
      process.stdout.write(`   [${i + 1}/${allRows.length}] ${stotraData.title.substring(0, 40).padEnd(40)} `);
      
      await createStotra(backendUrl, stotraData);
      successCount++;
      console.log('✅');
      
      // Small delay to avoid overwhelming the server
      await sleep(50);
    } catch (error) {
      errorCount++;
      errors.push({ title: stotraData.title, error: error.message });
      console.log('❌');
    }
  }

  // Summary
  console.log('\n' + '='.repeat(60));
  console.log('📊 SEEDING COMPLETE');
  console.log('='.repeat(60));
  console.log(`   ✅ Success: ${successCount}`);
  console.log(`   ❌ Failed:  ${errorCount}`);
  console.log('='.repeat(60));

  if (errors.length > 0) {
    console.log('\n⚠️  Errors:');
    errors.forEach(e => {
      console.log(`   - ${e.title}: ${e.error}`);
    });
  }

  console.log('\n🎉 Done!\n');
  console.log('You can now access stotras via:');
  console.log(`   Public API:  ${backendUrl}/api/stotras`);
  console.log(`   Admin API:   ${backendUrl}/api/admin/stotras`);
  console.log('');
}

main().catch(error => {
  console.error('Fatal error:', error);
  process.exit(1);
});
