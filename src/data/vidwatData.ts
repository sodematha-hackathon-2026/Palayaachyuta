// Vadiraja Scholarly Works Data
// Reference materials for pandits and scholars

export interface ScholarlyText {
  id: string;
  title: string;
  titleKannada: string;
  author: string;
  authorKannada: string;
  category: 'commentary' | 'original' | 'treatise';
  description: string;
  descriptionKannada: string;
  language: 'sanskrit' | 'kannada' | 'both';
  pdfUrl?: string;
  chapterCount?: number;
  tags: string[];
}

export interface Commentary {
  id: string;
  textId: string;
  title: string;
  titleKannada: string;
  author: string;
  authorKannada: string;
  description: string;
  pdfUrl?: string;
}

export const scholarlyCategories = [
  {
    id: 'vadiraja',
    title: 'Vadiraja Granthavali',
    titleKannada: 'ವಾದಿರಾಜ ಗ್ರಂಥಾವಳಿ',
    icon: 'book-cross',
    color: '#D4AF37',
    description: 'Complete works of Sri Vadiraja Tirtha',
  },
  {
    id: 'commentaries',
    title: 'Tikas & Commentaries',
    titleKannada: 'ಟೀಕಾ ಮತ್ತು ವ್ಯಾಖ್ಯಾನ',
    icon: 'script-text',
    color: '#8B7355',
    description: 'Scholarly commentaries and explanations',
  },
  {
    id: 'madhwa',
    title: 'Madhwa Literature',
    titleKannada: 'ಮಾಧ್ವ ಸಾಹಿತ್ಯ',
    icon: 'library',
    color: '#4A3728',
    description: 'Texts from the Dwaita tradition',
  },
];

export const scholarlyTexts: ScholarlyText[] = [
  // Vadiraja Granthavali
  {
    id: 'yukti-mallika',
    title: 'Yukti Mallika',
    titleKannada: 'ಯುಕ್ತಿ ಮಲ್ಲಿಕಾ',
    author: 'Sri Vadiraja Tirtha',
    authorKannada: 'ಶ್ರೀ ವಾದಿರಾಜ ತೀರ್ಥರು',
    category: 'original',
    description: 'A comprehensive philosophical treatise that establishes the Dwaita siddhanta through logical arguments. Contains detailed refutation of opposing schools and establishes Madhwa philosophy.',
    descriptionKannada: 'ತಾರ್ಕಿಕ ವಾದಗಳ ಮೂಲಕ ದ್ವೈತ ಸಿದ್ಧಾಂತವನ್ನು ಸ್ಥಾಪಿಸುವ ಸಮಗ್ರ ತಾತ್ವಿಕ ಗ್ರಂಥ.',
    language: 'sanskrit',
    chapterCount: 12,
    tags: ['philosophy', 'dwaita', 'logic', 'advanced'],
  },
  {
    id: 'guruvantha-dipika',
    title: 'Guruvantha Dipika',
    titleKannada: 'ಗುರುವಂಥ ದೀಪಿಕಾ',
    author: 'Sri Vadiraja Tirtha',
    authorKannada: 'ಶ್ರೀ ವಾದಿರಾಜ ತೀರ್ಥರು',
    category: 'commentary',
    description: 'An illuminating commentary on the Brahma Sutras, explaining the Dwaita interpretation with clarity and depth.',
    descriptionKannada: 'ಬ್ರಹ್ಮ ಸೂತ್ರಗಳ ಮೇಲೆ ಪ್ರಕಾಶಮಾನ ವ್ಯಾಖ್ಯಾನ.',
    language: 'sanskrit',
    tags: ['brahma-sutra', 'vedanta', 'commentary'],
  },
  {
    id: 'rukminisha-vijaya',
    title: 'Rukminisha Vijaya',
    titleKannada: 'ರುಕ್ಮಿಣೀಶ ವಿಜಯ',
    author: 'Sri Vadiraja Tirtha',
    authorKannada: 'ಶ್ರೀ ವಾದಿರಾಜ ತೀರ್ಥರು',
    category: 'original',
    description: 'A mahakavya (epic poem) describing the marriage of Lord Krishna and Rukmini. A masterpiece of Sanskrit poetry.',
    descriptionKannada: 'ಶ್ರೀಕೃಷ್ಣ ಮತ್ತು ರುಕ್ಮಿಣಿ ವಿವಾಹವನ್ನು ವರ್ಣಿಸುವ ಮಹಾಕಾವ್ಯ.',
    language: 'sanskrit',
    chapterCount: 20,
    tags: ['kavya', 'poetry', 'krishna'],
  },
  {
    id: 'lakshmi-sobhana',
    title: 'Lakshmi Shobhana',
    titleKannada: 'ಲಕ್ಷ್ಮೀ ಶೋಭಾನ',
    author: 'Sri Vadiraja Tirtha',
    authorKannada: 'ಶ್ರೀ ವಾದಿರಾಜ ತೀರ್ಥರು',
    category: 'original',
    description: 'A marriage song celebrating the divine union of Lord Vishnu and Lakshmi.',
    descriptionKannada: 'ಶ್ರೀ ವಿಷ್ಣು ಮತ್ತು ಲಕ್ಷ್ಮಿಯ ದಿವ್ಯ ವಿವಾಹವನ್ನು ಆಚರಿಸುವ ಮದುವೆ ಹಾಡು.',
    language: 'both',
    tags: ['devotional', 'marriage', 'vishnu'],
  },
  {
    id: 'tirtha-prabandha',
    title: 'Tirtha Prabandha',
    titleKannada: 'ತೀರ್ಥ ಪ್ರಬಂಧ',
    author: 'Sri Vadiraja Tirtha',
    authorKannada: 'ಶ್ರೀ ವಾದಿರಾಜ ತೀರ್ಥರು',
    category: 'original',
    description: 'A poetic work describing various pilgrimage sites and their significance.',
    descriptionKannada: 'ವಿವಿಧ ತೀರ್ಥಕ್ಷೇತ್ರಗಳು ಮತ್ತು ಅವುಗಳ ಮಹತ್ವವನ್ನು ವಿವರಿಸುವ ಕಾವ್ಯ.',
    language: 'sanskrit',
    tags: ['pilgrimage', 'tirtha', 'travel'],
  },
  {
    id: 'bhugola-varnanam',
    title: 'Bhugola Varnanam',
    titleKannada: 'ಭೂಗೋಲ ವರ್ಣನಂ',
    author: 'Sri Vadiraja Tirtha',
    authorKannada: 'ಶ್ರೀ ವಾದಿರಾಜ ತೀರ್ಥರು',
    category: 'treatise',
    description: 'A geographical treatise describing the earth and cosmos from a Vedic perspective.',
    descriptionKannada: 'ವೈದಿಕ ದೃಷ್ಟಿಕೋನದಿಂದ ಭೂಮಿ ಮತ್ತು ಬ್ರಹ್ಮಾಂಡವನ್ನು ವಿವರಿಸುವ ಭೌಗೋಳಿಕ ಗ್ರಂಥ.',
    language: 'sanskrit',
    tags: ['cosmology', 'geography', 'science'],
  },
  // Tikas / Commentaries
  {
    id: 'nyaya-ratnavali',
    title: 'Nyaya Ratnavali',
    titleKannada: 'ನ್ಯಾಯ ರತ್ನಾವಳಿ',
    author: 'Sri Vadiraja Tirtha',
    authorKannada: 'ಶ್ರೀ ವಾದಿರಾಜ ತೀರ್ಥರು',
    category: 'commentary',
    description: 'A commentary on the Brahma Sutra Nyaya Vivarana. Establishes logical foundations of Dwaita.',
    descriptionKannada: 'ಬ್ರಹ್ಮ ಸೂತ್ರ ನ್ಯಾಯ ವಿವರಣದ ಮೇಲಿನ ವ್ಯಾಖ್ಯಾನ.',
    language: 'sanskrit',
    tags: ['nyaya', 'logic', 'brahma-sutra'],
  },
  {
    id: 'vishnu-tattva-vimarsha',
    title: 'Vishnu Tattva Vimarsha',
    titleKannada: 'ವಿಷ್ಣು ತತ್ತ್ವ ವಿಮರ್ಶ',
    author: 'Sri Vadiraja Tirtha',
    authorKannada: 'ಶ್ರೀ ವಾದಿರಾಜ ತೀರ್ಥರು',
    category: 'treatise',
    description: 'A philosophical analysis establishing the supremacy of Lord Vishnu.',
    descriptionKannada: 'ಶ್ರೀ ವಿಷ್ಣುವಿನ ಶ್ರೇಷ್ಠತೆಯನ್ನು ಸ್ಥಾಪಿಸುವ ತಾತ್ವಿಕ ವಿಶ್ಲೇಷಣೆ.',
    language: 'sanskrit',
    tags: ['vishnu', 'philosophy', 'supremacy'],
  },
  // Prakasika
  {
    id: 'mahabharata-lakshara-nirnaya',
    title: 'Mahabharata Lakshara Nirnaya',
    titleKannada: 'ಮಹಾಭಾರತ ಲಕ್ಷಾರ ನಿರ್ಣಯ',
    author: 'Sri Vadiraja Tirtha',
    authorKannada: 'ಶ್ರೀ ವಾದಿರಾಜ ತೀರ್ಥರು',
    category: 'commentary',
    description: 'Analysis and determination of the implied meanings in Mahabharata.',
    descriptionKannada: 'ಮಹಾಭಾರತದಲ್ಲಿನ ಲಕ್ಷ್ಯಾರ್ಥಗಳ ವಿಶ್ಲೇಷಣೆ ಮತ್ತು ನಿರ್ಣಯ.',
    language: 'sanskrit',
    tags: ['mahabharata', 'analysis', 'commentary'],
  },
];

export const vidwatInfo = {
  title: 'Vidwat Vibhaga',
  titleKannada: 'ವಿದ್ವತ್ ವಿಭಾಗ',
  description: 'A scholarly repository of sacred texts performed by Sri Vadiraja Tirtha and other Madhwa aacharyas. This section is designed for pandits, scholars, and serious students of Dwaita Vedanta.',
  descriptionKannada: 'ಶ್ರೀ ವಾದಿರಾಜ ತೀರ್ಥರು ಮತ್ತು ಇತರ ಮಾಧ್ವ ಆಚಾರ್ಯರ ಪವಿತ್ರ ಗ್ರಂಥಗಳ ವಿದ್ವತ್ಪೂರ್ಣ ಭಂಡಾರ.',
};
