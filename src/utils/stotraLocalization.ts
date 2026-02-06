import { getCurrentLanguage } from '@/i18n';

export interface StotraContent {
  id: string;
  title: {
    en: string;
    kn: string;
    tulu?: string;
  };
  verses: {
    en: string;
    kn: string;
    tulu?: string;
  };
  meaning?: {
    en: string;
    kn: string;
    tulu?: string;
  };
  audioUrl?: string;
}

export interface LocalizedStotra {
  id: string;
  title: string;
  verses: string;
  meaning?: string;
  audioUrl?: string;
}

/**
 * Get localized stotra content based on current language
 * Falls back to Kannada for spiritual content, then English
 */
export const getLocalizedStotra = (stotra: StotraContent): LocalizedStotra => {
  const currentLang = getCurrentLanguage();

  // Helper to get localized text with fallback chain
  const getLocalizedText = (
    content: { en: string; kn: string; tulu?: string },
    preferKannada = true
  ): string => {
    // For stotra verses, prefer Kannada (spiritual content)
    if (preferKannada) {
      if (currentLang === 'kn' || currentLang === 'tulu') {
        return content.kn;
      }
      // For English, still return Kannada for authentic spiritual text
      // but could return translation if available
      return content.kn;
    }

    // For titles and meanings, use current language
    switch (currentLang) {
      case 'kn':
        return content.kn;
      case 'tulu':
        return content.tulu || content.kn;
      case 'en':
      default:
        return content.en;
    }
  };

  return {
    id: stotra.id,
    title: getLocalizedText(stotra.title, false),
    verses: getLocalizedText(stotra.verses, true), // Always prefer Kannada for verses
    meaning: stotra.meaning ? getLocalizedText(stotra.meaning, false) : undefined,
    audioUrl: stotra.audioUrl,
  };
};

/**
 * Get title in current language for stotra list display
 */
export const getLocalizedTitle = (
  title: { en: string; kn: string; tulu?: string }
): string => {
  const currentLang = getCurrentLanguage();

  switch (currentLang) {
    case 'kn':
      return title.kn;
    case 'tulu':
      return title.tulu || title.kn;
    case 'en':
    default:
      return title.en;
  }
};

/**
 * Get localized verse text (always returns Kannada for authenticity)
 */
export const getLocalizedVerses = (
  verses: { en: string; kn: string; tulu?: string }
): string => {
  // Stotra verses should always be in Kannada for spiritual authenticity
  return verses.kn;
};

/**
 * Get meaning/translation in current language
 */
export const getLocalizedMeaning = (
  meaning: { en: string; kn: string; tulu?: string }
): string => {
  const currentLang = getCurrentLanguage();

  switch (currentLang) {
    case 'kn':
      return meaning.kn;
    case 'tulu':
      return meaning.tulu || meaning.kn;
    case 'en':
    default:
      return meaning.en;
  }
};

export default {
  getLocalizedStotra,
  getLocalizedTitle,
  getLocalizedVerses,
  getLocalizedMeaning,
};
