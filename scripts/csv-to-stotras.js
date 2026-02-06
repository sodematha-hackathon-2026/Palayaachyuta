/**
 * CSV to Stotras Converter for BOSS_DATA format
 * 
 * Converts CSV with full verse text blocks into TypeScript stotra format
 */

const fs = require('fs');
const path = require('path');

// Parse CSV manually (simple parser)
function parseCSV(content) {
  const lines = content.split('\n');
  const headers = lines[0].split(',').map(h => h.trim());
  const rows = [];
  
  for (let i = 1; i < lines.length; i++) {
    if (!lines[i].trim()) continue;
    
    const row = {};
    const values = parseCSVLine(lines[i]);
    
    headers.forEach((header, index) => {
      row[header] = values[index] || '';
    });
    
    if (row.id && row.Title) {
      rows.push(row);
    }
  }
  
  return rows;
}

// Parse CSV line handling quoted fields
function parseCSVLine(line) {
  const values = [];
  let currentValue = '';
  let insideQuotes = false;
  
  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    
    if (char === '"') {
      insideQuotes = !insideQuotes;
    } else if (char === ',' && !insideQuotes) {
      values.push(currentValue.trim());
      currentValue = '';
    } else {
      currentValue += char;
    }
  }
  
  values.push(currentValue.trim());
  return values;
}

// Split verse block into individual verses
function parseVerses(verseText) {
  if (!verseText || verseText.trim() === '') return [];
  
  const verses = [];
  
  // Try to split by verse markers like ||1||, ||2||, etc.
  const versePattern = /\|\|(\d+)\|\|/g;
  const parts = verseText.split(versePattern);
  
  if (parts.length > 1) {
    // Has verse numbers
    for (let i = 1; i < parts.length; i += 2) {
      const verseNum = parseInt(parts[i]);
      const verseContent = parts[i + 1] ? parts[i + 1].trim() : '';
      
      if (verseContent) {
        verses.push({
          number: verseNum,
          text: verseContent
        });
      }
    }
  } else {
    // No verse numbers, split by double line breaks or treat as single verse
    const lines = verseText.split(/\n\n+/);
    lines.forEach((line, index) => {
      const trimmed = line.trim();
      if (trimmed) {
        verses.push({
          number: index + 1,
          text: trimmed
        });
      }
    });
  }
  
  return verses;
}

// Estimate duration based on verse count (rough estimate: 30 seconds per verse)
function estimateDuration(verseCount) {
  const seconds = verseCount * 30;
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

// Convert CSV row to stotra object
function convertToStotra(row) {
  const kannadaVerses = parseVerses(row.verses_kannada);
  const englishVerses = parseVerses(row.verses_english);
  const sanskritVerses = parseVerses(row.verses_sanskrit);
  
  const maxVerses = Math.max(kannadaVerses.length, englishVerses.length, sanskritVerses.length);
  const verses = [];
  
  for (let i = 0; i < maxVerses; i++) {
    verses.push({
      number: i + 1,
      kannada: kannadaVerses[i] ? kannadaVerses[i].text : '',
      english: englishVerses[i] ? englishVerses[i].text : '',
      sanskrit: sanskritVerses[i] ? sanskritVerses[i].text : '',
    });
  }
  
  const duration = estimateDuration(verses.length);
  
  return {
    id: row.id.toString(),
    title: row.Title || '',
    titleKannada: row.Kannada_title || '',
    titleSanskrit: row.Sanskrit_title || '',
    author: row.author || 'Sri Vadiraja Tirtha',
    category: 'stotra',
    subcategory: row.category || 'General Stotra',
    duration: duration,
    audioUrl: `bundled://${row.id}.mp3`,
    source: 'local',
    isDownloaded: true,
    featured: false, // Set manually or add column in CSV
    description: `${row.Title} by ${row.author || 'Sri Vadiraja Tirtha'}`,
    benefits: 'Brings spiritual benefits and divine blessings',
    verses: verses,
  };
}

// Generate TypeScript code
function generateTypeScriptCode(stotras) {
  let code = '';
  
  stotras.forEach((stotra) => {
    code += `  {\n`;
    code += `    id: '${stotra.id}',\n`;
    code += `    title: '${stotra.title}',\n`;
    code += `    titleKannada: '${stotra.titleKannada}',\n`;
    code += `    titleSanskrit: '${stotra.titleSanskrit}',\n`;
    code += `    author: '${stotra.author}',\n`;
    code += `    category: '${stotra.category}',\n`;
    code += `    subcategory: '${stotra.subcategory}',\n`;
    code += `    duration: '${stotra.duration}',\n`;
    code += `    audioUrl: '${stotra.audioUrl}',\n`;
    code += `    source: '${stotra.source}',\n`;
    code += `    isDownloaded: ${stotra.isDownloaded},\n`;
    code += `    featured: ${stotra.featured},\n`;
    code += `    description: '${stotra.description.replace(/'/g, "\\'")}',\n`;
    code += `    benefits: '${stotra.benefits.replace(/'/g, "\\'")}',\n`;
    code += `    verses: [\n`;
    
    stotra.verses.forEach((verse) => {
      code += `      {\n`;
      code += `        number: ${verse.number},\n`;
      code += `        kannada: '${verse.kannada.replace(/'/g, "\\'").replace(/\n/g, '\\n')}',\n`;
      code += `        english: '${verse.english.replace(/'/g, "\\'").replace(/\n/g, '\\n')}',\n`;
      code += `        sanskrit: '${verse.sanskrit.replace(/'/g, "\\'").replace(/\n/g, '\\n')}',\n`;
      code += `      },\n`;
    });
    
    code += `    ],\n`;
    code += `  },\n`;
  });
  
  return code;
}

// Main function
function main() {
  const args = process.argv.slice(2);
  
  if (args.length === 0) {
    console.log('\n📋 Usage: node scripts/csv-to-stotras.js <path-to-csv-file>\n');
    console.log('Example: node scripts/csv-to-stotras.js "BOSS_DATA - Sheet1.csv"\n');
    return;
  }

  const csvFilePath = args[0];
  
  if (!fs.existsSync(csvFilePath)) {
    console.error(`❌ Error: File not found: ${csvFilePath}`);
    return;
  }

  console.log(`📖 Reading CSV file: ${csvFilePath}`);
  const content = fs.readFileSync(csvFilePath, 'utf8');
  const rows = parseCSV(content);
  
  console.log(`✅ Found ${rows.length} stotras`);
  
  const stotras = rows.map(row => convertToStotra(row));
  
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
  
  console.log(`\n✅ Successfully added ${stotras.length} stotras to src/data/stotras.ts\n`);
  console.log('📝 Summary:');
  stotras.forEach((stotra) => {
    console.log(`   ${stotra.id}. ${stotra.title} - ${stotra.verses.length} verses (${stotra.duration})`);
  });
  console.log('\n');
}

main();
