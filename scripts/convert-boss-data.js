/**
 * Convert BOSS_DATA Excel to stotras.ts
 * 
 * This script reads both sheets from BOSS_DATA (1).xlsx and generates
 * a complete stotras.ts file with all stotras.
 */

const XLSX = require('xlsx');
const fs = require('fs');
const path = require('path');

// Parse verses from text block (split by double line breaks)
function parseVerses(verseText) {
  if (!verseText || typeof verseText !== 'string') return [];
  
  // Split by double line breaks or more to get individual verses
  const verses = verseText
    .split(/\r?\n\r?\n+/)
    .map(v => v.trim().replace(/\r?\n/g, '\n'))
    .filter(v => v.length > 0);
  
  return verses;
}

// Convert Excel row to stotra object
function convertToStotra(row, index) {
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

  // Use provided ID or generate one based on index (starting from 1)
  const stotraId = (row.id || (index + 1)).toString();
  
  // Estimate duration based on verse count (roughly 30 seconds per verse, min 2:00)
  const totalSeconds = Math.max(verses.length * 30, 120);
  const durationMinutes = Math.floor(totalSeconds / 60);
  const durationSeconds = totalSeconds % 60;
  const duration = `${String(durationMinutes).padStart(2, '0')}:${String(durationSeconds).padStart(2, '0')}`;
  
  // Clean up title
  const title = (row.Title || '').trim();
  const titleKannada = (row.Kannada_title || row.Title || '').trim();
  const titleSanskrit = (row.Sanskrit_title || '').trim();
  const author = (row.author || 'Sri Vadiraja Tirtha').trim();
  const category = ((row['category '] || row.category || 'stotra').trim().toLowerCase() === 'song') ? 'song' : 'stotra';
  
  // Generate a clean audio filename from the title
  const audioFilename = title
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, '')
    .replace(/\s+/g, '-')
    .substring(0, 30) || `stotra-${stotraId}`;
  
  return {
    id: stotraId,
    title: title,
    titleKannada: titleKannada,
    titleSanskrit: titleSanskrit,
    author: author,
    category: category,
    subcategory: `${category === 'song' ? 'Devotional Song' : 'General Stotra'}`,
    duration: duration,
    audioUrl: `bundled://${audioFilename}.mp3`,
    source: 'local',
    isDownloaded: true,
    featured: index < 5, // Mark first 5 as featured
    description: `${title} by ${author}`,
    benefits: 'Brings spiritual peace and devotion',
    verses: verses,
  };
}

// Escape special characters in strings for TypeScript
function escapeString(str) {
  if (!str) return '';
  return str
    .replace(/\\/g, '\\\\')
    .replace(/'/g, "\\'")
    .replace(/\r?\n/g, '\\n')
    .replace(/\t/g, '\\t');
}

// Generate TypeScript code
function generateTypeScriptCode(stotras) {
  let code = `import { Stotra } from '@/types';

export const stotrasData: Stotra[] = [\n`;
  
  stotras.forEach((stotra, idx) => {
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
  
  code += `];\n`;
  
  return code;
}

// Main function
function main() {
  const excelFilePath = path.join(__dirname, '../BOSS_DATA (1).xlsx');
  
  if (!fs.existsSync(excelFilePath)) {
    console.error(`❌ Error: File not found: ${excelFilePath}`);
    return;
  }

  console.log(`📖 Reading Excel file: ${excelFilePath}`);
  
  const workbook = XLSX.readFile(excelFilePath);
  console.log(`📋 Found sheets: ${workbook.SheetNames.join(', ')}`);
  
  // Read all data from both sheets
  const allRows = [];
  
  workbook.SheetNames.forEach(sheetName => {
    const worksheet = workbook.Sheets[sheetName];
    const data = XLSX.utils.sheet_to_json(worksheet);
    console.log(`   - ${sheetName}: ${data.length} rows`);
    allRows.push(...data);
  });
  
  console.log(`\n✅ Total stotras found: ${allRows.length}`);
  
  // Convert all rows to stotras
  const stotras = allRows.map((row, index) => convertToStotra(row, index));
  
  // Generate TypeScript code
  const tsCode = generateTypeScriptCode(stotras);
  
  // Write to stotras.ts
  const outputPath = path.join(__dirname, '../src/data/stotras.ts');
  
  // Backup existing file
  if (fs.existsSync(outputPath)) {
    const backupPath = outputPath + '.backup';
    fs.copyFileSync(outputPath, backupPath);
    console.log(`\n💾 Backed up existing file to: ${backupPath}`);
  }
  
  fs.writeFileSync(outputPath, tsCode, 'utf8');
  
  console.log(`\n✅ Successfully wrote ${stotras.length} stotras to src/data/stotras.ts`);
  console.log('\n📝 Summary:');
  stotras.forEach((stotra, idx) => {
    console.log(`   ${idx + 1}. [${stotra.id}] ${stotra.title} (${stotra.verses.length} verses)`);
  });
  console.log('\n');
}

main();
