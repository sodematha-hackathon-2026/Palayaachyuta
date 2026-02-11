import React, { useState } from 'react';
import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
  StatusBar,
  TextInput,
} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import { useNavigation, DrawerActions } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';

import { useLanguage, Language } from '@/context/LanguageContext';
import { changeLanguage, LanguageCode } from '@/i18n';

interface AppHeaderProps {
  title?: string;
  showDrawerToggle?: boolean;
  showLanguageToggle?: boolean;
  showBackButton?: boolean;
  showSearch?: boolean;
  onSearch?: (query: string) => void;
  rightAction?: React.ReactNode;
}

const LANGUAGE_OPTIONS: { code: LanguageCode; label: string; labelNative: string }[] = [
  { code: 'en', label: 'English', labelNative: 'English' },
  { code: 'kn', label: 'Kannada', labelNative: 'ಕನ್ನಡ' },
  { code: 'tulu', label: 'Tulu', labelNative: 'ತುಳು' },
];

export const AppHeader: React.FC<AppHeaderProps> = ({
  title,
  showDrawerToggle = true,
  showLanguageToggle = true,
  showBackButton = false,
  showSearch = false,
  onSearch,
  rightAction,
}) => {
  const { language, setLanguage } = useLanguage();
  const { t } = useTranslation();
  const navigation = useNavigation();
  const [showLanguageModal, setShowLanguageModal] = useState(false);
  const [showSearchBar, setShowSearchBar] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleDrawerToggle = () => {
    navigation.dispatch(DrawerActions.toggleDrawer());
  };

  const handleBack = () => {
    navigation.goBack();
  };

  const handleLanguageSelect = async (lang: LanguageCode) => {
    setLanguage(lang as Language);
    await changeLanguage(lang);
    setShowLanguageModal(false);
  };

  const handleSearchSubmit = () => {
    if (onSearch && searchQuery.trim()) {
      onSearch(searchQuery.trim());
    }
  };

  const toggleSearchBar = () => {
    setShowSearchBar(!showSearchBar);
    if (showSearchBar) {
      setSearchQuery('');
    }
  };

  const getCurrentLanguageLabel = () => {
    const current = LANGUAGE_OPTIONS.find(opt => opt.code === language);
    return current?.labelNative || 'EN';
  };

  const renderLeftSection = () => {
    if (showBackButton) {
      return (
        <Pressable style={styles.iconButton} onPress={handleBack}>
          <Icon name="arrow-left" size={24} color="#FFF" />
        </Pressable>
      );
    }
    if (showDrawerToggle) {
      return (
        <Pressable style={styles.iconButton} onPress={handleDrawerToggle}>
          <Icon name="menu" size={24} color="#FFF" />
        </Pressable>
      );
    }
    return null;
  };

  // Search bar mode
  if (showSearchBar && showSearch) {
    return (
      <>
        <StatusBar barStyle="light-content" backgroundColor="#D4AF37" />
        <View style={styles.header}>
          <View style={styles.searchContainer}>
            <Pressable style={styles.iconButton} onPress={toggleSearchBar}>
              <Icon name="arrow-left" size={24} color="#FFF" />
            </Pressable>
            <TextInput
              style={styles.searchInput}
              placeholder={t('common.search_placeholder')}
              placeholderTextColor="rgba(255,255,255,0.7)"
              value={searchQuery}
              onChangeText={setSearchQuery}
              onSubmitEditing={handleSearchSubmit}
              autoFocus
              returnKeyType="search"
            />
            {searchQuery.length > 0 && (
              <Pressable style={styles.iconButton} onPress={() => setSearchQuery('')}>
                <Icon name="x" size={20} color="#FFF" />
              </Pressable>
            )}
          </View>
        </View>
      </>
    );
  }

  return (
    <>
      <StatusBar barStyle="light-content" backgroundColor="#D4AF37" />
      <View style={styles.header}>
        {/* Left Section */}
        <View style={styles.leftSection}>
          {renderLeftSection()}
        </View>

        {/* Center Title */}
        {title && (
          <View style={styles.centerSection}>
            <Text style={styles.title}>{title}</Text>
          </View>
        )}

        {/* Right Section */}
        <View style={styles.rightSection}>
          {showSearch && (
            <Pressable style={styles.iconButton} onPress={toggleSearchBar}>
              <Icon name="search" size={22} color="#FFF" />
            </Pressable>
          )}
          {showLanguageToggle && (
            <Pressable 
              style={styles.languageButton} 
              onPress={() => setShowLanguageModal(true)}
            >
              <Icon name="globe" size={18} color="#FFF" />
              <Text style={styles.languageButtonText}>{getCurrentLanguageLabel()}</Text>
            </Pressable>
          )}
          {rightAction}
        </View>
      </View>

      {/* Language Selection Modal */}
      <Modal
        visible={showLanguageModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowLanguageModal(false)}
      >
        <Pressable 
          style={styles.modalOverlay} 
          onPress={() => setShowLanguageModal(false)}
        >
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>{t('language.select')}</Text>
            <Text style={styles.modalSubtitle}>ಭಾಷೆ ಆಯ್ಕೆಮಾಡಿ</Text>
            
            {LANGUAGE_OPTIONS.map((option) => (
              <Pressable
                key={option.code}
                style={[
                  styles.languageOption,
                  language === option.code && styles.languageOptionActive,
                ]}
                onPress={() => handleLanguageSelect(option.code)}
              >
                <View style={styles.languageOptionContent}>
                  <Text style={[
                    styles.languageOptionLabel,
                    language === option.code && styles.languageOptionLabelActive,
                  ]}>
                    {option.label}
                  </Text>
                  <Text style={[
                    styles.languageOptionNative,
                    language === option.code && styles.languageOptionNativeActive,
                  ]}>
                    {option.labelNative}
                  </Text>
                </View>
                {language === option.code && (
                  <Icon name="check-circle" size={22} color="#D4AF37" />
                )}
              </Pressable>
            ))}
          </View>
        </Pressable>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#D4AF37',
    paddingHorizontal: 12,
    paddingVertical: 12,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  searchContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  searchInput: {
    flex: 1,
    color: '#FFF',
    fontSize: 16,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    minWidth: 50,
  },
  centerSection: {
    position: 'absolute',
    left: 0,
    right: 0,
    alignItems: 'center',
    pointerEvents: 'none',
  },
  rightSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    zIndex: 1,
  },
  iconButton: {
    padding: 8,
    borderRadius: 8,
    zIndex: 2,
  },
  title: {
    color: '#FFF',
    fontSize: 20,
    fontWeight: '700',
  },
  languageButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 6,
  },
  languageButtonText: {
    color: '#FFF',
    fontSize: 13,
    fontWeight: '600',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContent: {
    backgroundColor: '#FFFEF7',
    borderRadius: 16,
    padding: 24,
    width: '100%',
    maxWidth: 340,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#3A2A1E',
    textAlign: 'center',
  },
  modalSubtitle: {
    fontSize: 14,
    color: '#6B5344',
    textAlign: 'center',
    marginBottom: 20,
  },
  languageOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 12,
    marginBottom: 8,
    backgroundColor: '#FFF',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  languageOptionActive: {
    backgroundColor: '#FFF9E8',
    borderColor: '#D4AF37',
  },
  languageOptionContent: {
    flex: 1,
  },
  languageOptionLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#3A2A1E',
  },
  languageOptionLabelActive: {
    color: '#D4AF37',
  },
  languageOptionNative: {
    fontSize: 14,
    color: '#6B5344',
    marginTop: 2,
  },
  languageOptionNativeActive: {
    color: '#D4AF37',
  },
});
