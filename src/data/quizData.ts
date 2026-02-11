export interface QuizQuestion {
  id: string;
  question: string;
  questionKannada?: string;
  options: string[];
  optionsKannada?: string[];
  correctAnswer: number; // index of correct option
  explanation?: string;
  explanationKannada?: string;
  difficulty: 'easy' | 'medium' | 'hard';
  category: string;
  points: number;
}

export interface QuizCategory {
  id: string;
  name: string;
  nameKannada: string;
  icon: string;
  description: string;
  questionsCount: number;
  color: string;
}

export interface Badge {
  id: string;
  name: string;
  nameKannada: string;
  icon: string;
  description: string;
  requirement: string;
  color: string;
}

export interface LeaderboardEntry {
  id: string;
  name: string;
  avatar?: string;
  score: number;
  quizzesCompleted: number;
  badges: string[];
  rank: number;
}

export const quizCategories: QuizCategory[] = [
  {
    id: 'siddhanta',
    name: 'Siddhanta',
    nameKannada: 'ಸಿದ್ಧಾಂತ',
    icon: 'book-open-page-variant',
    description: 'Questions on Madhwa philosophy and teachings',
    questionsCount: 20,
    color: '#D4AF37',
  },
  {
    id: 'parampara',
    name: 'Guru Parampara',
    nameKannada: 'ಗುರು ಪರಂಪರೆ',
    icon: 'account-group',
    description: 'Learn about the 36 gurus of our tradition',
    questionsCount: 36,
    color: '#D4AF37',
  },
  {
    id: 'matha-history',
    name: 'Matha History',
    nameKannada: 'ಮಠ ಇತಿಹಾಸ',
    icon: 'bank',
    description: 'History of Sode Vadiraja Matha',
    questionsCount: 15,
    color: '#4A3728',
  },
  {
    id: 'festivals',
    name: 'Festivals & Rituals',
    nameKannada: 'ಹಬ್ಬಗಳು ಮತ್ತು ಆಚರಣೆಗಳು',
    icon: 'calendar-star',
    description: 'Learn about our festivals and rituals',
    questionsCount: 25,
    color: '#27AE60',
  },
  {
    id: 'stotras',
    name: 'Stotras & Shlokas',
    nameKannada: 'ಸ್ತೋತ್ರಗಳು ಮತ್ತು ಶ್ಲೋಕಗಳು',
    icon: 'music-note',
    description: 'Test your knowledge of sacred verses',
    questionsCount: 30,
    color: '#9B59B6',
  },
];

export const badges: Badge[] = [
  {
    id: 'first-quiz',
    name: 'First Steps',
    nameKannada: 'ಮೊದಲ ಹೆಜ್ಜೆ',
    icon: 'star',
    description: 'Complete your first quiz',
    requirement: 'Complete 1 quiz',
    color: '#D4AF37',
  },
  {
    id: 'perfect-score',
    name: 'Perfect Scholar',
    nameKannada: 'ಪರಿಪೂರ್ಣ ವಿದ್ವಾಂಸ',
    icon: 'trophy',
    description: 'Get 100% on any quiz',
    requirement: 'Score 100% on any quiz',
    color: '#FFD700',
  },
  {
    id: 'siddhanta-master',
    name: 'Siddhanta Master',
    nameKannada: 'ಸಿದ್ಧಾಂತ ಮಾಸ್ಟರ್',
    icon: 'book-check',
    description: 'Complete all Siddhanta quizzes',
    requirement: 'Complete all Siddhanta quizzes',
    color: '#D4AF37',
  },
  {
    id: 'guru-devotee',
    name: 'Guru Devotee',
    nameKannada: 'ಗುರು ಭಕ್ತ',
    icon: 'account-heart',
    description: 'Complete all Guru Parampara quizzes',
    requirement: 'Complete all Parampara quizzes',
    color: '#D4AF37',
  },
  {
    id: 'streak-7',
    name: 'Weekly Warrior',
    nameKannada: 'ವಾರದ ಯೋಧ',
    icon: 'fire',
    description: 'Complete quizzes 7 days in a row',
    requirement: '7 day streak',
    color: '#E74C3C',
  },
  {
    id: 'streak-30',
    name: 'Monthly Master',
    nameKannada: 'ತಿಂಗಳ ಮಾಸ್ಟರ್',
    icon: 'medal',
    description: 'Complete quizzes 30 days in a row',
    requirement: '30 day streak',
    color: '#9B59B6',
  },
  {
    id: 'top-10',
    name: 'Leaderboard Elite',
    nameKannada: 'ಲೀಡರ್ಬೋರ್ಡ್ ಎಲೀಟ್',
    icon: 'podium-gold',
    description: 'Reach top 10 on the leaderboard',
    requirement: 'Be in top 10',
    color: '#3498DB',
  },
];

// Sample quiz questions
export const sampleQuestions: QuizQuestion[] = [
  // Siddhanta Questions
  {
    id: 'sid-1',
    question: 'Who is the founder of Dvaita philosophy?',
    questionKannada: 'ದ್ವೈತ ತತ್ವಶಾಸ್ತ್ರದ ಸ್ಥಾಪಕರು ಯಾರು?',
    options: ['Adi Shankaracharya', 'Ramanujacharya', 'Madhwacharya', 'Vallabhacharya'],
    optionsKannada: ['ಆದಿ ಶಂಕರಾಚಾರ್ಯ', 'ರಾಮಾನುಜಾಚಾರ್ಯ', 'ಮಧ್ವಾಚಾರ್ಯ', 'ವಲ್ಲಭಾಚಾರ್ಯ'],
    correctAnswer: 2,
    explanation: 'Sri Madhwacharya (1238-1317 CE) founded the Dvaita (dualism) school of Vedanta philosophy.',
    explanationKannada: 'ಶ್ರೀ ಮಧ್ವಾಚಾರ್ಯರು (1238-1317 CE) ವೇದಾಂತ ತತ್ವಶಾಸ್ತ್ರದ ದ್ವೈತ (ದ್ವೈತವಾದ) ಶಾಲೆಯನ್ನು ಸ್ಥಾಪಿಸಿದರು.',
    difficulty: 'easy',
    category: 'siddhanta',
    points: 10,
  },
  {
    id: 'sid-2',
    question: 'According to Dvaita, what are the five fundamental differences (Pancha-bheda)?',
    options: [
      'Between Jiva and Jiva only',
      'Between Brahman and Jiva, Brahman and Jada, Jiva and Jada, Jiva and Jiva, Jada and Jada',
      'Between good and evil only',
      'Between soul and body only'
    ],
    correctAnswer: 1,
    explanation: 'The Pancha-bheda doctrine explains five eternal differences: Brahman-Jiva, Brahman-Jada, Jiva-Jada, Jiva-Jiva, and Jada-Jada.',
    difficulty: 'medium',
    category: 'siddhanta',
    points: 20,
  },
  {
    id: 'sid-3',
    question: 'What is the meaning of "Taratamya" in Madhwa philosophy?',
    options: [
      'Equality of all souls',
      'Hierarchical gradation among souls',
      'Liberation through knowledge',
      'Devotion to Guru'
    ],
    correctAnswer: 1,
    explanation: 'Taratamya refers to the gradation or hierarchy among souls based on their intrinsic nature and capacity.',
    difficulty: 'hard',
    category: 'siddhanta',
    points: 30,
  },
  // Parampara Questions
  {
    id: 'para-1',
    question: 'Who was the first Peethadhipathi of Sode Vadiraja Matha?',
    questionKannada: 'ಸೋದೆ ವಾದಿರಾಜ ಮಠದ ಮೊದಲ ಪೀಠಾಧಿಪತಿಗಳು ಯಾರು?',
    options: ['Sri Vadiraja Tirtha', 'Sri Raghuvarya Tirtha', 'Sri Madhwacharya', 'Sri Narayana Pandithacharya'],
    optionsKannada: ['ಶ್ರೀ ವಾದಿರಾಜ ತೀರ್ಥ', 'ಶ್ರೀ ರಘುವರ್ಯ ತೀರ್ಥ', 'ಶ್ರೀ ಮಧ್ವಾಚಾರ್ಯ', 'ಶ್ರೀ ನಾರಾಯಣ ಪಂಡಿತಾಚಾರ್ಯ'],
    correctAnswer: 0,
    explanation: 'Sri Vadiraja Tirtha (1480-1600) was the founder and first Peethadhipathi of Sode Matha.',
    difficulty: 'easy',
    category: 'parampara',
    points: 10,
  },
  {
    id: 'para-2',
    question: 'How many gurus have led the Sode Vadiraja Matha?',
    options: ['24', '32', '36', '40'],
    correctAnswer: 2,
    explanation: 'There have been 36 gurus (Peethadhipathis) who have led the Sode Vadiraja Matha since its founding.',
    difficulty: 'easy',
    category: 'parampara',
    points: 10,
  },
  {
    id: 'para-3',
    question: 'Who is the current (36th) Peethadhipathi of Sode Vadiraja Matha?',
    options: [
      'Sri Vishwavallabha Tirtha',
      'Sri Vidyadheesha Tirtha', 
      'Sri Vishwottama Tirtha',
      'Sri Vedavyasa Tirtha'
    ],
    correctAnswer: 0,
    explanation: 'Sri Sri Vishwavallabha Tirtha is the current and 36th Peethadhipathi of Sode Vadiraja Matha.',
    difficulty: 'easy',
    category: 'parampara',
    points: 10,
  },
  // Matha History Questions
  {
    id: 'hist-1',
    question: 'In which year was Sode Matha established?',
    options: ['1410 CE', '1480 CE', '1520 CE', '1600 CE'],
    correctAnswer: 1,
    explanation: 'Sode Matha was established in 1480 CE by Sri Vadiraja Tirtha.',
    difficulty: 'medium',
    category: 'matha-history',
    points: 20,
  },
  {
    id: 'hist-2',
    question: 'Where is the original Sode Matha located?',
    options: ['Udupi', 'Sode village (Sirsi)', 'Bangalore', 'Hubli'],
    correctAnswer: 1,
    explanation: 'The original Sode Matha is located in Sode village near Sirsi in Uttara Kannada district.',
    difficulty: 'easy',
    category: 'matha-history',
    points: 10,
  },
  // Festivals Questions
  {
    id: 'fest-1',
    question: 'What is "Paryaya" in the context of Udupi Krishna Matha?',
    options: [
      'Annual festival',
      'Two-year rotation of worship rights among the eight mathas',
      'Daily worship ritual',
      'Pilgrimage tradition'
    ],
    correctAnswer: 1,
    explanation: 'Paryaya is the system where each of the eight mathas gets worship rights at the Krishna temple for two years in rotation.',
    difficulty: 'medium',
    category: 'festivals',
    points: 20,
  },
  {
    id: 'fest-2',
    question: 'Which festival marks the beginning of Chaturmasa?',
    options: ['Diwali', 'Guru Purnima', 'Shayana Ekadashi', 'Makara Sankranti'],
    correctAnswer: 2,
    explanation: 'Chaturmasa begins on Shayana Ekadashi (Ashada Shukla Ekadashi).',
    difficulty: 'medium',
    category: 'festivals',
    points: 20,
  },
];

// Sample leaderboard data
export const sampleLeaderboard: LeaderboardEntry[] = [
  {
    id: '1',
    name: 'Raghavendra K',
    score: 2450,
    quizzesCompleted: 45,
    badges: ['first-quiz', 'perfect-score', 'siddhanta-master', 'streak-7'],
    rank: 1,
  },
  {
    id: '2',
    name: 'Suresh Bhat',
    score: 2280,
    quizzesCompleted: 42,
    badges: ['first-quiz', 'perfect-score', 'guru-devotee'],
    rank: 2,
  },
  {
    id: '3',
    name: 'Lakshmi Devi',
    score: 2150,
    quizzesCompleted: 40,
    badges: ['first-quiz', 'perfect-score', 'streak-7'],
    rank: 3,
  },
  {
    id: '4',
    name: 'Narayana Acharya',
    score: 1980,
    quizzesCompleted: 38,
    badges: ['first-quiz', 'siddhanta-master'],
    rank: 4,
  },
  {
    id: '5',
    name: 'Vidya Shree',
    score: 1850,
    quizzesCompleted: 35,
    badges: ['first-quiz', 'streak-7'],
    rank: 5,
  },
];
