// Swapnavrundavanakhyana shlokas data
// ಶ್ರೀ ವಾದಿರಾಜ ತೀರ್ಥ ಶ್ರೀಪಾದಂಗಳವರು ರಚಿಸಿದ ಸ್ವಪ್ನವೃಂದಾವನಾಖ್ಯಾನ

export interface Shloka {
  id: string;
  chapter: number;
  verseNumber: number;
  sanskrit: string;
  kannada: string;
  meaning: string;
  audioUrl?: string;
}

export interface Chapter {
  number: number;
  title: string;
  titleKannada: string;
  description: string;
  shlokaCount: number;
}

export interface PravachanaItem {
  id: string;
  title: string;
  titleKannada: string;
  speaker: string;
  speakerKannada: string;
  duration: string;
  audioUrl?: string;
  videoUrl?: string;
  description: string;
  chapterRef?: number; // Reference to chapter
}

export const chapters: Chapter[] = [
  {
    number: 1,
    title: 'Mangalacharana',
    titleKannada: 'ಮಂಗಳಾಚರಣ',
    description: 'Invocation and auspicious beginning',
    shlokaCount: 12,
  },
  {
    number: 2,
    title: 'Krishna Leela Varnanam',
    titleKannada: 'ಕೃಷ್ಣ ಲೀಲಾ ವರ್ಣನಂ',
    description: 'Description of Krishna\'s divine plays',
    shlokaCount: 24,
  },
  {
    number: 3,
    title: 'Vrundavana Mahima',
    titleKannada: 'ವೃಂದಾವನ ಮಹಿಮಾ',
    description: 'Glory of Vrundavana',
    shlokaCount: 18,
  },
  {
    number: 4,
    title: 'Gopika Geetham',
    titleKannada: 'ಗೋಪಿಕಾ ಗೀತಂ',
    description: 'Songs of the Gopis',
    shlokaCount: 20,
  },
  {
    number: 5,
    title: 'Rasa Kreeda',
    titleKannada: 'ರಾಸ ಕ್ರೀಡ',
    description: 'The divine Rasa dance',
    shlokaCount: 16,
  },
  {
    number: 6,
    title: 'Phala Shruti',
    titleKannada: 'ಫಲ ಶ್ರುತಿ',
    description: 'Benefits and conclusion',
    shlokaCount: 8,
  },
];

export const shlokas: Shloka[] = [
  // Chapter 1 - Mangalacharana
  {
    id: 'svak-1-1',
    chapter: 1,
    verseNumber: 1,
    sanskrit: 'श्रीमद्वादिराजं वन्दे यतिराजं दयानिधिम् ।\nस्वप्ने वृन्दावने यस्य कृष्णः साक्षाद् बभूव ह ॥',
    kannada: 'ಶ್ರೀಮದ್ವಾದಿರಾಜಂ ವಂದೇ ಯತಿರಾಜಂ ದಯಾನಿಧಿಮ್ |\nಸ್ವಪ್ನೇ ವೃಂದಾವನೇ ಯಸ್ಯ ಕೃಷ್ಣಃ ಸಾಕ್ಷಾದ್ ಬಭೂವ ಹ ||',
    meaning: 'I bow to the great Vadiraja, the king among ascetics and ocean of compassion, to whom Lord Krishna appeared directly in Vrundavana in his dream.',
  },
  {
    id: 'svak-1-2',
    chapter: 1,
    verseNumber: 2,
    sanskrit: 'नमामि परमात्मानं श्रीकृष्णं पुरुषोत्तमम् ।\nवृन्दावनविहारिणं गोपीमण्डलमण्डितम् ॥',
    kannada: 'ನಮಾಮಿ ಪರಮಾತ್ಮಾನಂ ಶ್ರೀಕೃಷ್ಣಂ ಪುರುಷೋತ್ತಮಮ್ |\nವೃಂದಾವನವಿಹಾರಿಣಂ ಗೋಪೀಮಂಡಲಮಂಡಿತಮ್ ||',
    meaning: 'I salute the Supreme Being, Lord Sri Krishna, the best among all beings, who plays in Vrundavana, adorned by the circle of Gopis.',
  },
  {
    id: 'svak-1-3',
    chapter: 1,
    verseNumber: 3,
    sanskrit: 'वेणुनादविमोहितं गोपिकासहितं विभुम् ।\nमुरलीधरणालीनं यमुनातीरसंस्थितम् ॥',
    kannada: 'ವೇಣುನಾದವಿಮೋಹಿತಂ ಗೋಪಿಕಾಸಹಿತಂ ವಿಭುಮ್ |\nಮುರಲೀಧರಣಾಲೀನಂ ಯಮುನಾತೀರಸಂಸ್ಥಿತಮ್ ||',
    meaning: 'I meditate upon the Lord who enchants all with his flute music, surrounded by the Gopis, absorbed in playing the flute on the banks of Yamuna.',
  },
  // Chapter 2 - Krishna Leela
  {
    id: 'svak-2-1',
    chapter: 2,
    verseNumber: 1,
    sanskrit: 'अथ स्वप्नविलासस्य वर्णनं कृष्णलीलया ।\nयदा वृन्दावने रम्ये वादिराजो यतीश्वरः ॥',
    kannada: 'ಅಥ ಸ್ವಪ್ನವಿಲಾಸಸ್ಯ ವರ್ಣನಂ ಕೃಷ್ಣಲೀಲಯಾ |\nಯದಾ ವೃಂದಾವನೇ ರಮ್ಯೇ ವಾದಿರಾಜೋ ಯತೀಶ್ವರಃ ||',
    meaning: 'Now begins the description of the dream experience, with Krishna\'s divine play, when the great ascetic Vadiraja was in beautiful Vrundavana.',
  },
  {
    id: 'svak-2-2',
    chapter: 2,
    verseNumber: 2,
    sanskrit: 'कदम्बतरुमूलस्थं गोविन्दं परमेश्वरम् ।\nददर्श विभुमानन्दं सर्वलक्षणलक्षितम् ॥',
    kannada: 'ಕದಂಬತರುಮೂಲಸ್ಥಂ ಗೋವಿಂದಂ ಪರಮೇಶ್ವರಮ್ |\nದದರ್ಶ ವಿಭುಮಾನಂದಂ ಸರ್ವಲಕ್ಷಣಲಕ್ಷಿತಮ್ ||',
    meaning: 'He saw Govinda, the Supreme Lord, standing at the base of a Kadamba tree, the blissful Master bearing all auspicious marks.',
  },
  // Add more shlokas here
];

export const pravachanas: PravachanaItem[] = [
  {
    id: 'prav-1',
    title: 'Introduction to Swapnavrundavanakhyana',
    titleKannada: 'ಸ್ವಪ್ನವೃಂದಾವನಾಖ್ಯಾನ ಪರಿಚಯ',
    speaker: 'H.H. Sri Vishwapriya Tirtha Swamiji',
    speakerKannada: 'ಶ್ರೀ ವಿಶ್ವಪ್ರಿಯ ತೀರ್ಥ ಶ್ರೀಪಾದಂಗಳವರು',
    duration: '45 mins',
    description: 'An introduction to the sacred composition by Sri Vadiraja Tirtha, explaining its background and significance.',
  },
  {
    id: 'prav-2',
    title: 'Mangalacharana - Auspicious Beginning',
    titleKannada: 'ಮಂಗಳಾಚರಣ - ಶುಭಾರಂಭ',
    speaker: 'H.H. Sri Vishwapriya Tirtha Swamiji',
    speakerKannada: 'ಶ್ರೀ ವಿಶ್ವಪ್ರಿಯ ತೀರ್ಥ ಶ್ರೀಪಾದಂಗಳವರು',
    duration: '38 mins',
    description: 'Detailed explanation of the invocation verses in the first chapter.',
    chapterRef: 1,
  },
  {
    id: 'prav-3',
    title: 'Krishna Leela - Divine Plays',
    titleKannada: 'ಕೃಷ್ಣ ಲೀಲೆ - ದಿವ್ಯ ಕ್ರೀಡೆಗಳು',
    speaker: 'Sri Bannanje Govindacharya',
    speakerKannada: 'ಶ್ರೀ ಬನ್ನಂಜೆ ಗೋವಿಂದಾಚಾರ್ಯ',
    duration: '52 mins',
    description: 'Scholarly discourse on the descriptions of Krishna\'s divine pastimes in Vrundavana.',
    chapterRef: 2,
  },
  {
    id: 'prav-4',
    title: 'Vrundavana Mahima',
    titleKannada: 'ವೃಂದಾವನ ಮಹಿಮೆ',
    speaker: 'H.H. Sri Vishwapriya Tirtha Swamiji',
    speakerKannada: 'ಶ್ರೀ ವಿಶ್ವಪ್ರಿಯ ತೀರ್ಥ ಶ್ರೀಪಾದಂಗಳವರು',
    duration: '41 mins',
    description: 'Discourse on the glory and significance of the sacred land of Vrundavana.',
    chapterRef: 3,
  },
  {
    id: 'prav-5',
    title: 'Gopika Geetham - Songs of Devotion',
    titleKannada: 'ಗೋಪಿಕಾ ಗೀತಂ - ಭಕ್ತಿಗೀತೆಗಳು',
    speaker: 'Sri Bannanje Govindacharya',
    speakerKannada: 'ಶ್ರೀ ಬನ್ನಂಜೆ ಗೋವಿಂದಾಚಾರ್ಯ',
    duration: '48 mins',
    description: 'Analysis of the beautiful verses describing the Gopis\' devotion to Krishna.',
    chapterRef: 4,
  },
  {
    id: 'prav-6',
    title: 'Rasa Leela - Divine Dance',
    titleKannada: 'ರಾಸ ಲೀಲೆ - ದಿವ್ಯ ನೃತ್ಯ',
    speaker: 'H.H. Sri Vishwapriya Tirtha Swamiji',
    speakerKannada: 'ಶ್ರೀ ವಿಶ್ವಪ್ರಿಯ ತೀರ್ಥ ಶ್ರೀಪಾದಂಗಳವರು',
    duration: '55 mins',
    description: 'The philosophical and spiritual significance of Rasa Kreeda as described by Sri Vadiraja.',
    chapterRef: 5,
  },
  {
    id: 'prav-7',
    title: 'Phala Shruti - Benefits',
    titleKannada: 'ಫಲ ಶ್ರುತಿ - ಫಲಗಳು',
    speaker: 'H.H. Sri Vishwapriya Tirtha Swamiji',
    speakerKannada: 'ಶ್ರೀ ವಿಶ್ವಪ್ರಿಯ ತೀರ್ಥ ಶ್ರೀಪಾದಂಗಳವರು',
    duration: '28 mins',
    description: 'The spiritual benefits and conclusion of the sacred text.',
    chapterRef: 6,
  },
];

export const akhyanaInfo = {
  title: 'Swapnavrundavanakhyana',
  titleKannada: 'ಸ್ವಪ್ನವೃಂದಾವನಾಖ್ಯಾನ',
  author: 'Sri Vadiraja Tirtha',
  authorKannada: 'ಶ್ರೀ ವಾದಿರಾಜ ತೀರ್ಥರು',
  description: 'Swapnavrundavanakhyana is a sacred Sanskrit composition by Sri Vadiraja Tirtha, describing his divine dream experience in Vrundavana where Lord Krishna appeared and performed His divine leelas. This text captures the essence of Bhakti and describes Krishna\'s pastimes in Vrundavana in beautiful poetic verses.',
  descriptionKannada: 'ಸ್ವಪ್ನವೃಂದಾವನಾಖ್ಯಾನವು ಶ್ರೀ ವಾದಿರಾಜ ತೀರ್ಥರ ಪವಿತ್ರ ಸಂಸ್ಕೃತ ರಚನೆಯಾಗಿದೆ. ವೃಂದಾವನದಲ್ಲಿ ಅವರ ದಿವ್ಯ ಸ್ವಪ್ನ ಅನುಭವವನ್ನು ವರ್ಣಿಸುತ್ತದೆ, ಅಲ್ಲಿ ಶ್ರೀಕೃಷ್ಣನು ಕಾಣಿಸಿಕೊಂಡು ತನ್ನ ದಿವ್ಯ ಲೀಲೆಗಳನ್ನು ತೋರಿಸಿದನು.',
  chapterCount: 6,
  totalShlokas: 98,
};
