import React, { useState } from 'react';
import { Modal, Pressable, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useTranslation } from 'react-i18next';

import { PanchangaCalendar } from '@/components/organisms';
import { changeLanguage, LanguageCode } from '@/i18n';
import { useLanguage, Language } from '@/context/LanguageContext';
import type { CalendarEvent, PanchangaData } from '@/types';

const LANGUAGE_OPTIONS: { code: LanguageCode; label: string; labelNative: string }[] = [
  { code: 'en', label: 'English', labelNative: 'English' },
  { code: 'kn', label: 'Kannada', labelNative: 'ಕನ್ನಡ' },
  { code: 'tulu', label: 'Tulu', labelNative: 'ತುಳು' },
];

export const Panchanga = () => {
  const { t } = useTranslation();
  const { language, setLanguage } = useLanguage();
  const [showLanguageModal, setShowLanguageModal] = useState(false);

  const handleDateSelect = (date: Date, panchanga: PanchangaData) => {
    console.log('Selected date:', date.toDateString());
    console.log('Panchanga:', panchanga);
  };

  const handleEventPress = (event: CalendarEvent) => {
    console.log('Event pressed:', event.title);
  };

  const handleLanguageSelect = async (lang: LanguageCode) => {
    setLanguage(lang as Language);
    await changeLanguage(lang);
    setShowLanguageModal(false);
  };

  const getCurrentLanguageLabel = () => {
    const current = LANGUAGE_OPTIONS.find(opt => opt.code === language);
    return current?.labelNative || 'EN';
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1A1918" />
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>{t('panchanga.title')}</Text>
        <TouchableOpacity 
          style={styles.languageButton}
          onPress={() => setShowLanguageModal(true)}
        >
          <Text style={styles.languageButtonText}>{getCurrentLanguageLabel()}</Text>
          <Icon name="chevron-down" size={16} color="#D4AF37" />
        </TouchableOpacity>
      </View>
      
      {/* Panchanga Calendar */}
      <PanchangaCalendar
        onDateSelect={handleDateSelect}
        onEventPress={handleEventPress}
      />

      {/* Language Selection Modal */}
      <Modal
        visible={showLanguageModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowLanguageModal(false)}
      >
        <Pressable style={styles.modalOverlay} onPress={() => setShowLanguageModal(false)}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>{t('language.select')}</Text>
            {LANGUAGE_OPTIONS.map((option) => (
              <TouchableOpacity
                key={option.code}
                style={[
                  styles.languageOption,
                  language === option.code && styles.languageOptionActive,
                ]}
                onPress={() => handleLanguageSelect(option.code)}
              >
                <Text style={[
                  styles.languageLabel,
                  language === option.code && styles.languageLabelActive,
                ]}>
                  {option.label}
                </Text>
                <Text style={[
                  styles.languageNative,
                  language === option.code && styles.languageLabelActive,
                ]}>
                  {option.labelNative}
                </Text>
                {language === option.code && (
                  <Icon name="check" size={20} color="#D4AF37" />
                )}
              </TouchableOpacity>
            ))}
          </View>
        </Pressable>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1A1918',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#2D2A27',
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '700',
  },
  languageButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2D2A27',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    gap: 4,
  },
  languageButtonText: {
    color: '#D4AF37',
    fontSize: 14,
    fontWeight: '600',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#2D2A27',
    borderRadius: 16,
    padding: 20,
    width: '80%',
    maxWidth: 320,
  },
  modalTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 16,
    textAlign: 'center',
  },
  languageOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 10,
    marginBottom: 8,
  },
  languageOptionActive: {
    backgroundColor: 'rgba(212, 175, 55, 0.15)',
  },
  languageLabel: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 16,
  },
  languageNative: {
    color: '#8B7355',
    fontSize: 14,
    marginRight: 12,
  },
  languageLabelActive: {
    color: '#D4AF37',
  },
});

export default Panchanga;
