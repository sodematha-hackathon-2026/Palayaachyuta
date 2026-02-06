/**
 * Excel to Stotras Converter
 * 
 * This script converts an Excel file with stotra data into TypeScript format
 * and appends it to src/data/stotras.ts
 * 
 * Required Excel columns:
 * - id, title, titleKannada, titleSanskrit, author, subcategory, duration
 * - description, benefits, featured (true/false)
 * - verse1_kannada, verse1_english, verse1_sanskrit
 * - verse2_kannada, verse2_english, verse2_sanskrit
 * - ... (continue for all verses)
 */

const XLSX = require('xlsx');
const fs = require('fs');
const path = require('path');

// Read Excel file
function readExcelFile(filePath) {
  const workbook = XLSX.readFile(filePath);
  const sheetName = workbook.SheetNames[0];
  const worksheet = workbook.Sheets[sheetName];
  const data = XLSX.utils.sheet_to_json(worksheet);
  return data;
}

// Convert row to stotra object
function convertToStotra(row, index) {
  // Parse verses from the full text blocks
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

  const stotraId = row.id || (index + 6).toString();
  
  // Estimate duration based on verse count (roughly 30 seconds per verse)
  const durationMinutes = Math.floor((verses.length * 30) / 60);
  const durationSeconds = ((verses.length * 30) % 60);
  const duration = `${String(durationMinutes).padStart(2, '0')}:${String(durationSeconds).padStart(2, '0')}`;
  
  return {
    id: stotraId,
    title: row.Title || '',
    titleKannada: row.Kannada_title || row.Title || '',
    titleSanskrit: row.Sanskrit_title || '',
    author: row.author || 'Sri Vadiraja Tirtha',
    category: 'stotra',
    subcategory: row.category?.trim() || 'General Stotra',
    duration: duration,
    audioUrl: `bundled://${stotraId}.mp3`,
    source: 'local',
    isDownloaded: true,
    featured: false,
    description: `${row.Title || 'Stotra'} by ${row.author || 'Sri Vadiraja Tirtha'}`,
    benefits: 'Brings spiritual peace and devotion',
    verses: verses,
  };
}

// Parse verses from text block (split by double line breaks or verse markers)
function parseVerses(verseText) {
  if (!verseText || typeof verseText !== 'string') return [];
  
  // Split by double line breaks to get individual verses
  const verses = verseText
    .split(/\n\n+/)
    .map(v => v.trim())
    .filter(v => v.length > 0);
  
  return verses;
}

// Generate TypeScript code for stotras
function generateTypeScriptCode(stotras) {
  let code = '';
  
  stotras.forEach((stotra) => {
    code += `  {\n`;
    code += `    id: '${stotra.id}',\n`;
    code += `    title: '${escapeString(stotra.title)}',\n`;
    code += `    titleKannada: '${escapeString(stotra.titleKannada)}',\n`;
    code += `    titleSanskrit: '${escapeString(stotra.titleSanskrit)}',\n`;
    code += `    author: '${escapeString(stotra.author)}',\n`;
    code += `    category: '${stotra.category}',\n`;
    code += `    subcategory: '${escapeString(stotra.subcategory)}',\n`;
    code += `    duration: '${stotra.duration}',\n`;
    code += `    audioUrl: '${stotra.audioUrl}',\n`;
    code += `    source: '${stotra.source}',\n`;
    code += `    isDownloaded: ${stotra.isDownloaded},\n`;
    code += `    featured: ${stotra.featured},\n`;
    code += `    description: '${escapeString(stotra.description)}',\n`;
    code += `    benefits: '${escapeString(stotra.benefits)}',\n`;
    code += `    verses: [\n`;
    
    stotra.verses.forEach((verse) => {
      code += `      {\n`;
      code += `        number: ${verse.number},\n`;
      code += `        kannada: '${escapeString(verse.kannada)}',\n`;
      code += `        english: '${escapeString(verse.english)}',\n`;
      code += `        sanskrit: '${escapeString(verse.sanskrit)}',\n`;
      code += `      },\n`;
    });
    
    code += `    ],\n`;
    code += `  },\n`;
  });
  
  return code;
}

// Escape special characters in strings
function escapeString(str) {
  if (!str) return '';
  return str
    .replace(/\\/g, '\\\\')  // Escape backslashes first
    .replace(/'/g, "\\'")     // Escape single quotes
    .replace(/\r?\n/g, '\\n') // Escape actual newlines (both \r\n and \n)
    .replace(/\t/g, '\\t');   // Escape tabs
}

// Main function
function main() {
  const args = process.argv.slice(2);
  
  if (args.length === 0) {
    console.log('\n📋 Usage: node scripts/excel-to-stotras.js <path-to-excel-file>\n');
    console.log('Example: node scripts/excel-to-stotras.js stotras-data.xlsx\n');
    return;
  }

  const excelFilePath = args[0];
  
  if (!fs.existsSync(excelFilePath)) {
    console.error(`❌ Error: File not found: ${excelFilePath}`);
    return;
  }

  console.log(`📖 Reading Excel file: ${excelFilePath}`);
  const rows = readExcelFile(excelFilePath);
  
  console.log(`✅ Found ${rows.length} stotras`);
  
  const stotras = rows.map((row, index) => convertToStotra(row, index));
  
  const tsCode = generateTypeScriptCode(stotras);
  
  // Read existing stotras.ts file
  const stotrasFilePath = path.join(__dirname, '../src/data/stotras.ts');
  let existingContent = fs.readFileSync(stotrasFilePath, 'utf8');
  
  // Find the closing bracket and insert new stotras before it
  const closingBracketIndex = existingContent.lastIndexOf('];');
  
  if (closingBracketIndex === -1) {
    console.error('❌ Error: Could not find closing bracket in stotras.ts');
    return;
  }
  
  // Insert new stotras
  const newContent = 
    existingContent.slice(0, closingBracketIndex) + 
    tsCode + 
    existingContent.slice(closingBracketIndex);
  
  // Write back to file
  fs.writeFileSync(stotrasFilePath, newContent, 'utf8');
  
  console.log(`\n✅ Successfully added ${stotras.length} stotras to src/data/stotras.ts`);
  console.log('\n📝 Summary:');
  stotras.forEach((stotra) => {
    console.log(`   - ${stotra.title} (${stotra.verses.length} verses)`);
  });
  console.log('\n');
}

main();
