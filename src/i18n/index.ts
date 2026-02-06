import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { NativeModules, Platform } from 'react-native';

import en from './en.json';
import kn from './kn.json';
import tulu from './tulu.json';

export const LANGUAGE_STORAGE_KEY = 'app-language';

export const resources = {
  en: { translation: en },
  kn: { translation: kn },
  tulu: { translation: tulu },
} as const;

export type LanguageCode = keyof typeof resources;

export const languageOptions: { code: LanguageCode; label: string; nativeLabel: string }[] = [
  { code: 'en', label: 'English', nativeLabel: 'English' },
  { code: 'kn', label: 'Kannada', nativeLabel: 'ಕನ್ನಡ' },
  { code: 'tulu', label: 'Tulu', nativeLabel: 'ತುಳು' },
];

// Get device language
const getDeviceLanguage = (): LanguageCode => {
  let deviceLanguage = 'en';

  try {
    if (Platform.OS === 'ios') {
      deviceLanguage =
        NativeModules.SettingsManager?.settings?.AppleLocale ||
        NativeModules.SettingsManager?.settings?.AppleLanguages?.[0] ||
        'en';
    } else {
      deviceLanguage = NativeModules.I18nManager?.localeIdentifier || 'en';
    }
  } catch (error) {
    console.warn('Error getting device language:', error);
  }

  // Extract language code (e.g., 'en_US' -> 'en', 'kn_IN' -> 'kn')
  const langCode = deviceLanguage.split(/[-_]/)[0].toLowerCase();

  // Map to supported languages
  if (langCode === 'kn') return 'kn';
  if (langCode === 'tu') return 'tulu';
  return 'en';
};

// Language detector that uses AsyncStorage
const languageDetector = {
  type: 'languageDetector' as const,
  async: true,
  detect: async (callback: (lng: LanguageCode) => void) => {
    try {
      const savedLanguage = await AsyncStorage.getItem(LANGUAGE_STORAGE_KEY);
      if (savedLanguage && savedLanguage in resources) {
        callback(savedLanguage as LanguageCode);
        return;
      }
    } catch (error) {
      console.warn('Error reading language from storage:', error);
    }
    // Fallback to device language or default to 'en'
    callback(getDeviceLanguage());
  },
  init: () => {},
  cacheUserLanguage: async (lng: LanguageCode) => {
    try {
      await AsyncStorage.setItem(LANGUAGE_STORAGE_KEY, lng);
    } catch (error) {
      console.warn('Error saving language to storage:', error);
    }
  },
};

// Initialize i18n
i18n
  .use(languageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    defaultNS: 'translation',
    ns: ['translation'],
    interpolation: {
      escapeValue: false, // React already escapes
    },
    react: {
      useSuspense: false, // Disable suspense for React Native
    },
    compatibilityJSON: 'v4', // Use v4 compatibility for React Native
  });

// Helper to change language
export const changeLanguage = async (lng: LanguageCode): Promise<void> => {
  await i18n.changeLanguage(lng);
  await AsyncStorage.setItem(LANGUAGE_STORAGE_KEY, lng);
};

// Helper to get current language
export const getCurrentLanguage = (): LanguageCode => {
  return i18n.language as LanguageCode;
};

// Helper to check if current language is RTL (not applicable for our languages, but included for completeness)
export const isRTL = (): boolean => {
  return false; // None of our languages are RTL
};

export default i18n;
