# Excel Format Guide for Adding Stotras

## Required Columns

Your Excel file should have the following columns:

### Basic Information (Required)
- **id** - Unique ID (6, 7, 8, etc.)
- **title** - English title
- **titleKannada** - ಕನ್ನಡ ಶೀರ್ಷಿಕೆ
- **titleSanskrit** - संस्कृत शीर्षक
- **author** - Author name (default: Sri Vadiraja Tirtha)
- **subcategory** - Category (Lakshmi Stotra, Krishna Stotra, etc.)
- **duration** - Duration in MM:SS format (e.g., 05:30)
- **description** - Brief description
- **benefits** - Spiritual benefits
- **featured** - true/false (whether to show star icon)

### Verses (Add as many as needed)
For each verse, add 3 columns with the verse number:

- **verse1_kannada** - First verse in Kannada
- **verse1_english** - First verse in English (transliteration)
- **verse1_sanskrit** - First verse in Sanskrit

- **verse2_kannada** - Second verse in Kannada
- **verse2_english** - Second verse in English
- **verse2_sanskrit** - Second verse in Sanskrit

... and so on for verse3, verse4, verse5, etc.

## Example Row

```
id: 6
title: Lakshmi Ashtottara Shatanama Stotram
titleKannada: ಲಕ್ಷ್ಮೀ ಅಷ್ಟೋತ್ತರ ಶತನಾಮ ಸ್ತೋತ್ರಂ
titleSanskrit: लक्ष्मी अष्टोत्तर शतनाम स्तोत्रम्
author: Traditional
subcategory: Lakshmi Stotra
duration: 08:45
description: 108 names of Goddess Lakshmi
benefits: Brings wealth and prosperity
featured: true
verse1_kannada: ಓಂ ಪ್ರಕೃತ್ಯೈ ನಮಃ
verse1_english: Om Prakrityai Namah
verse1_sanskrit: ॐ प्रकृत्यै नमः
verse2_kannada: ಓಂ ವಿಕೃತ್ಯೈ ನಮಃ
verse2_english: Om Vikrityai Namah
verse2_sanskrit: ॐ विकृत्यै नमः
```

## How to Use

1. **Open Excel** and create a new file
2. **Add column headers** (copy from above)
3. **Fill in your stotra data** row by row
4. **Save as .xlsx** file (e.g., `my-stotras.xlsx`)
5. **Run the converter**:
   ```
   npm install xlsx
   node scripts/excel-to-stotras.js my-stotras.xlsx
   ```

## Tips

- Keep verse text clean (no extra quotes or special formatting)
- Use line breaks within cells if a verse has multiple lines
- The script will automatically:
  - Set `category: 'stotra'`
  - Set `source: 'local'`
  - Set `isDownloaded: true`
  - Generate audio URL as `bundled://{id}.mp3`
  
- Audio files should be placed at: `android/app/src/main/assets/audio/{id}.mp3`

## Need Help?

If you have the data in a different format (Word, PDF, or just text), share it and I'll help convert it!
