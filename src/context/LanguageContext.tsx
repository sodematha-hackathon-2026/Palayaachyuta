import React, { createContext, useContext, useState, useEffect, ReactNode, useMemo, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { LANGUAGE_STORAGE_KEY, changeLanguage as i18nChangeLanguage } from '@/i18n';

export type Language = 'en' | 'kn' | 'tulu';

export interface LanguageOption {
  code: Language;
  name: string;
  nativeName: string;
}

export const languages: LanguageOption[] = [
  { code: 'en', name: 'English', nativeName: 'English' },
  { code: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ' },
  { code: 'tulu', name: 'Tulu', nativeName: 'ತುಳು' },
];

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  currentLanguage: LanguageOption;
  isKannada: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Basic translations
const translations: Record<Language, Record<string, string>> = {
  en: {
    'home': 'Home',
    'panchanga': 'Panchanga',
    'stotra': 'Stotras',
    'history': 'History',
    'sevas': 'Sevas',
    'gallery': 'Gallery',
    'artefacts': 'Artefacts',
    'room_booking': 'Room Booking',
    'contact_us': 'Contact Us',
    'quiz': 'Quiz',
    'branches': 'Branches',
    'register': 'Register',
    'settings': 'Settings',
    'quick_actions': 'Quick Actions',
    'darshan_timings': 'Darshan Timings',
    'select_language': 'Select Language',
  },
  kn: {
    'home': 'ಮುಖಪುಟ',
    'panchanga': 'ಪಂಚಾಂಗ',
    'stotra': 'ಸ್ತೋತ್ರಗಳು',
    'history': 'ಇತಿಹಾಸ',
    'sevas': 'ಸೇವೆಗಳು',
    'gallery': 'ಗ್ಯಾಲರಿ',
    'artefacts': 'ಪ್ರಕಟಣೆಗಳು',
    'room_booking': 'ವಸತಿ ಬುಕಿಂಗ್',
    'contact_us': 'ಸಂಪರ್ಕಿಸಿ',
    'quiz': 'ಪ್ರಶ್ನೋತ್ತರ',
    'branches': 'ಶಾಖೆಗಳು',
    'register': 'ನೋಂದಣಿ',
    'settings': 'ಸೆಟ್ಟಿಂಗ್‌ಗಳು',
    'quick_actions': 'ತ್ವರಿತ ಕ್ರಿಯೆಗಳು',
    'darshan_timings': 'ದರ್ಶನ ಸಮಯ',
    'select_language': 'ಭಾಷೆ ಆಯ್ಕೆಮಾಡಿ',
  },
  tulu: {
    'home': 'ಮುಖಪುಟ',
    'panchanga': 'ಪಂಚಾಂಗ',
    'stotra': 'ಸ್ತೋತ್ರೊಲು',
    'history': 'ಇತಿಹಾಸ',
    'sevas': 'ಸೇವೆಲು',
    'gallery': 'ಗ್ಯಾಲರಿ',
    'artefacts': 'ಪ್ರಕಟಣೆಲು',
    'room_booking': 'ವಸತಿ ಬುಕಿಂಗ್',
    'contact_us': 'ಸಂಪರ್ಕ',
    'quiz': 'ಪ್ರಶ್ನೆ',
    'branches': 'ಶಾಖೆಲು',
    'register': 'ನೋಂದಣಿ',
    'settings': 'ಸೆಟ್ಟಿಂಗ್',
    'quick_actions': 'ತ್ವರಿತ ಕ್ರಿಯೆಲು',
    'darshan_timings': 'ದರ್ಶನ ಸಮಯ',
    'select_language': 'ಭಾಷೆ ಆಯ್ಕೆ',
  },
};

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguageState] = useState<Language>('en');

  // Load saved language on mount
  useEffect(() => {
    const loadLanguage = async () => {
      try {
        const savedLang = await AsyncStorage.getItem(LANGUAGE_STORAGE_KEY);
        if (savedLang && (savedLang === 'en' || savedLang === 'kn' || savedLang === 'tulu')) {
          setLanguageState(savedLang as Language);
        }
      } catch (error) {
        console.warn('Error loading language:', error);
      }
    };
    loadLanguage();
  }, []);

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    i18nChangeLanguage(lang);
  }, []);

  const t = useCallback((key: string): string => {
    return translations[language]?.[key] || translations.en[key] || key;
  }, [language]);

  const currentLanguage = useMemo(() => 
    languages.find(l => l.code === language) || languages[0], [language]);
  const isKannada = language === 'kn';

  const value = useMemo(() => ({
    language,
    setLanguage,
    t,
    currentLanguage,
    isKannada,
  }), [language, setLanguage, t, currentLanguage, isKannada]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
