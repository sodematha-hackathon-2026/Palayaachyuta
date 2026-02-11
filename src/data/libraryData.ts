// Library Data - Publications, Pravachanas, Reference Materials

export type LibraryCategory = 'stotras' | 'pravachana' | 'publications' | 'reference';

export interface Publication {
  id: string;
  title: string;
  titleKannada?: string;
  author?: string;
  description?: string;
  category: LibraryCategory;
  subCategory?: string;
  type: 'pdf' | 'text' | 'audio' | 'video';
  fileUrl?: string;
  thumbnailUrl?: string;
  duration?: string; // for audio/video
  pages?: number; // for pdf/text
  language: 'sanskrit' | 'kannada' | 'english' | 'tulu';
  tags: string[];
  downloadCount?: number;
  publishedDate?: string;
  isFeatured?: boolean;
}

// Mock Pravachana Data
export const pravachanaData: Publication[] = [
  {
    id: 'prav-1',
    title: 'Bhagavad Gita - Chapter 1 Discourse',
    titleKannada: 'ಭಗವದ್ಗೀತಾ - ಅಧ್ಯಾಯ ೧',
    author: 'Sri Vishwavallabha Theertha Swamiji',
    description: 'Detailed discourse on the first chapter of Bhagavad Gita covering Arjuna Vishada Yoga',
    category: 'pravachana',
    subCategory: 'Bhagavad Gita',
    type: 'audio',
    duration: '45:30',
    language: 'kannada',
    tags: ['gita', 'arjuna', 'krishna', 'discourse'],
    isFeatured: true,
    publishedDate: '2025-12-15',
  },
  {
    id: 'prav-2',
    title: 'Madhwa Philosophy Introduction',
    titleKannada: 'ಮಧ್ವ ತತ್ವಶಾಸ್ತ್ರ ಪರಿಚಯ',
    author: 'Sri Vishwavallabha Theertha Swamiji',
    description: 'Introduction to Dvaita philosophy and the teachings of Sri Madhwacharya',
    category: 'pravachana',
    subCategory: 'Philosophy',
    type: 'audio',
    duration: '1:02:15',
    language: 'kannada',
    tags: ['madhwa', 'dvaita', 'philosophy', 'introduction'],
    isFeatured: true,
    publishedDate: '2025-11-20',
  },
  {
    id: 'prav-3',
    title: 'Sri Vadiraja Charitra',
    titleKannada: 'ಶ್ರೀ ವಾದಿರಾಜ ಚರಿತ್ರೆ',
    author: 'Sri Vishwottama Theertha Swamiji',
    description: 'Life history and teachings of Sri Vadiraja Theertha',
    category: 'pravachana',
    subCategory: 'Saints',
    type: 'audio',
    duration: '38:45',
    language: 'kannada',
    tags: ['vadiraja', 'history', 'saints', 'sode'],
    publishedDate: '2025-10-05',
  },
  {
    id: 'prav-4',
    title: 'Navarathri Discourse - Day 1',
    titleKannada: 'ನವರಾತ್ರಿ ಪ್ರವಚನ - ದಿನ ೧',
    author: 'Sri Vishwavallabha Theertha Swamiji',
    description: 'Special discourse on the significance of Navarathri and worship of Devi',
    category: 'pravachana',
    subCategory: 'Festivals',
    type: 'video',
    duration: '55:20',
    language: 'kannada',
    tags: ['navarathri', 'devi', 'festival', 'worship'],
    publishedDate: '2025-10-15',
  },
];

// Mock Publications Data (PDFs, Books)
export const publicationsData: Publication[] = [
  {
    id: 'pub-1',
    title: 'Matha Parichaya',
    titleKannada: 'ಮಠ ಪರಿಚಯ',
    author: 'Sode Vadiraja Matha',
    description: 'Complete introduction to Sri Sode Vadiraja Matha, its history, and traditions',
    category: 'publications',
    subCategory: 'About Matha',
    type: 'pdf',
    pages: 48,
    language: 'kannada',
    tags: ['matha', 'history', 'introduction'],
    isFeatured: true,
    downloadCount: 1250,
  },
  {
    id: 'pub-2',
    title: 'Panchanga 2026',
    titleKannada: 'ಪಂಚಾಂಗ ೨೦೨೬',
    author: 'Sode Vadiraja Matha',
    description: 'Annual Panchanga for the year 2026 with all festivals and muhurtas',
    category: 'publications',
    subCategory: 'Panchanga',
    type: 'pdf',
    pages: 156,
    language: 'kannada',
    tags: ['panchanga', 'calendar', '2026', 'festivals'],
    isFeatured: true,
    downloadCount: 3400,
  },
  {
    id: 'pub-3',
    title: 'Seva Vidhi',
    titleKannada: 'ಸೇವಾ ವಿಧಿ',
    author: 'Sode Vadiraja Matha',
    description: 'Guidelines and procedures for various sevas offered at the Matha',
    category: 'publications',
    type: 'pdf',
    pages: 24,
    language: 'kannada',
    tags: ['seva', 'puja', 'guidelines'],
    downloadCount: 890,
  },
  {
    id: 'pub-4',
    title: 'Madhwa Saints Biography',
    titleKannada: 'ಮಧ್ವ ಸಂತರ ಜೀವನ ಚರಿತ್ರೆ',
    author: 'Sri Vishwavallabha Theertha Swamiji',
    description: 'Life stories of great Madhwa saints and their contributions',
    category: 'publications',
    subCategory: 'Saints',
    type: 'pdf',
    pages: 112,
    language: 'kannada',
    tags: ['saints', 'madhwa', 'biography'],
    downloadCount: 670,
  },
];

// Reference Materials
export const referenceData: Publication[] = [
  {
    id: 'ref-1',
    title: 'Brahma Sutra Bhashya Summary',
    titleKannada: 'ಬ್ರಹ್ಮ ಸೂತ್ರ ಭಾಷ್ಯ ಸಾರ',
    author: 'Sri Madhwacharya',
    description: 'Summary of the Brahma Sutra commentary by Sri Madhwacharya',
    category: 'reference',
    subCategory: 'Scriptures',
    type: 'text',
    pages: 86,
    language: 'sanskrit',
    tags: ['brahma sutra', 'madhwa', 'vedanta'],
    isFeatured: true,
  },
  {
    id: 'ref-2',
    title: 'Dashaprakarana Introduction',
    titleKannada: 'ದಶಪ್ರಕರಣ ಪರಿಚಯ',
    description: 'Introduction to the ten treatises of Sri Madhwacharya',
    category: 'reference',
    subCategory: 'Philosophy',
    type: 'text',
    pages: 45,
    language: 'kannada',
    tags: ['dashaprakarana', 'madhwa', 'philosophy'],
  },
  {
    id: 'ref-3',
    title: 'Pooja Vidhanam',
    titleKannada: 'ಪೂಜಾ ವಿಧಾನಂ',
    description: 'Complete guide to daily pooja procedures according to Madhwa tradition',
    category: 'reference',
    subCategory: 'Rituals',
    type: 'pdf',
    pages: 32,
    language: 'sanskrit',
    tags: ['pooja', 'rituals', 'daily'],
  },
  {
    id: 'ref-4',
    title: 'Sandhyavandana Manual',
    titleKannada: 'ಸಂಧ್ಯಾವಂದನೆ ಕೈಪಿಡಿ',
    description: 'Step by step guide to Sandhyavandana with mantras and meanings',
    category: 'reference',
    subCategory: 'Rituals',
    type: 'pdf',
    pages: 28,
    language: 'sanskrit',
    tags: ['sandhyavandana', 'mantras', 'daily'],
  },
];

// Combined library data
export const getAllLibraryItems = (): Publication[] => {
  return [...pravachanaData, ...publicationsData, ...referenceData];
};

export const getLibraryByCategory = (category: LibraryCategory): Publication[] => {
  switch (category) {
    case 'pravachana':
      return pravachanaData;
    case 'publications':
      return publicationsData;
    case 'reference':
      return referenceData;
    default:
      return [];
  }
};

export const getFeaturedItems = (): Publication[] => {
  return getAllLibraryItems().filter(item => item.isFeatured);
};

export const searchLibrary = (query: string): Publication[] => {
  const lowerQuery = query.toLowerCase();
  return getAllLibraryItems().filter(item => 
    item.title.toLowerCase().includes(lowerQuery) ||
    item.titleKannada?.toLowerCase().includes(lowerQuery) ||
    item.description?.toLowerCase().includes(lowerQuery) ||
    item.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
  );
};

// Sub-categories for filtering
export const subCategories = {
  pravachana: ['Bhagavad Gita', 'Philosophy', 'Saints', 'Festivals', 'Daily Life'],
  publications: ['About Matha', 'Panchanga', 'Seva', 'Saints', 'Events'],
  reference: ['Scriptures', 'Philosophy', 'Rituals', 'Mantras'],
};
