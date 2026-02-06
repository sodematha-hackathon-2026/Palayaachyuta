import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { useLanguage, Language } from '@/context/LanguageContext';
import { changeLanguage, LanguageCode, languageOptions } from '@/i18n';

interface LanguageSelectorProps {
  style?: object;
  compact?: boolean;
}

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({
  style,
  compact = false,
}) => {
  const { language, setLanguage } = useLanguage();
  const { t } = useTranslation();

  const handleLanguageChange = async (code: LanguageCode) => {
    setLanguage(code as Language);
    await changeLanguage(code);
  };

  if (compact) {
    return (
      <View style={[styles.compactContainer, style]}>
        {languageOptions.map((option) => (
          <Pressable
            key={option.code}
            style={[
              styles.compactButton,
              language === option.code && styles.compactButtonActive,
            ]}
            onPress={() => handleLanguageChange(option.code)}
            accessibilityLabel={`Select ${option.label} language`}
            accessibilityRole="button"
          >
            <Text
              style={[
                styles.compactButtonText,
                language === option.code && styles.compactButtonTextActive,
              ]}
            >
              {option.code.toUpperCase()}
            </Text>
          </Pressable>
        ))}
      </View>
    );
  }

  return (
    <View style={[styles.container, style]}>
      <Text style={styles.label}>{t('language.select')}</Text>
      <View style={styles.buttonContainer}>
        {languageOptions.map((option) => (
          <Pressable
            key={option.code}
            style={[
              styles.button,
              language === option.code && styles.buttonActive,
            ]}
            onPress={() => handleLanguageChange(option.code)}
            accessibilityLabel={`Select ${option.label} language`}
            accessibilityRole="button"
          >
            <Text
              style={[
                styles.buttonLabel,
                language === option.code && styles.buttonLabelActive,
              ]}
            >
              {option.label}
            </Text>
            <Text
              style={[
                styles.buttonNative,
                language === option.code && styles.buttonNativeActive,
              ]}
            >
              {option.nativeLabel}
            </Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#3A2A1E',
    marginBottom: 12,
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  button: {
    flex: 1,
    paddingVertical: 16,
    paddingHorizontal: 12,
    borderRadius: 12,
    backgroundColor: '#FFF',
    borderWidth: 2,
    borderColor: '#E8E0D0',
    alignItems: 'center',
  },
  buttonActive: {
    backgroundColor: '#FFF9E8',
    borderColor: '#D4AF37',
  },
  buttonLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6B5344',
  },
  buttonLabelActive: {
    color: '#3A2A1E',
  },
  buttonNative: {
    fontSize: 12,
    color: '#9E9E9E',
    marginTop: 4,
  },
  buttonNativeActive: {
    color: '#D4AF37',
  },
  // Compact styles
  compactContainer: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 20,
    padding: 2,
  },
  compactButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 18,
  },
  compactButtonActive: {
    backgroundColor: '#D4AF37',
  },
  compactButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: 'rgba(255, 255, 255, 0.7)',
  },
  compactButtonTextActive: {
    color: '#FFF',
  },
});

export default LanguageSelector;
