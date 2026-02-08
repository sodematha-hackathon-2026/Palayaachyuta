import React, { useState } from 'react';
import { SafeAreaView, StyleSheet, View, Pressable, Text, StatusBar } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

import { GuruCardSlider } from '@/components/organisms/GuruCardSlider';
import type { Guru } from '@/data/paramparaData';

type GuruDetailRouteParams = {
  GuruDetail: {
    guru: Guru;
    language?: 'en' | 'kn';
  };
};

export const GuruDetailScreen: React.FC = () => {
  const navigation = useNavigation();
  const route = useRoute<RouteProp<GuruDetailRouteParams, 'GuruDetail'>>();
  const { guru: initialGuru, language: initialLanguage = 'en' } = route.params;
  const [currentGuru, setCurrentGuru] = useState(initialGuru);
  const [language, setLanguage] = useState<'en' | 'kn'>(initialLanguage);

  const handleGuruChange = (guru: Guru) => {
    setCurrentGuru(guru);
  };

  // Get displayed name based on language
  const displayName = language === 'kn' && currentGuru.nameKannada 
    ? currentGuru.nameKannada 
    : currentGuru.name;
  const displaySubtitle = language === 'kn' 
    ? currentGuru.name 
    : currentGuru.nameKannada;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFEF7" />
      
      {/* Header with Language Toggle */}
      <View style={styles.header}>
        <Pressable style={styles.backButton} onPress={() => navigation.goBack()}>
          <Icon name="arrow-left" size={22} color="#3A2A1E" />
        </Pressable>
        
        <View style={styles.headerTitleContainer}>
          <Text style={styles.headerTitle} numberOfLines={1}>
            {displayName}
          </Text>
          {displaySubtitle && (
            <Text style={styles.headerSubtitle} numberOfLines={1}>
              {displaySubtitle}
            </Text>
          )}
        </View>

        {/* Language Toggle */}
        <View style={styles.languageToggle}>
          <Pressable 
            style={[styles.langOption, language === 'en' && styles.langOptionActive]}
            onPress={() => setLanguage('en')}
          >
            <Text style={[styles.langText, language === 'en' && styles.langTextActive]}>EN</Text>
          </Pressable>
          <Pressable 
            style={[styles.langOption, language === 'kn' && styles.langOptionActive]}
            onPress={() => setLanguage('kn')}
          >
            <Text style={[styles.langText, language === 'kn' && styles.langTextActive]}>ಕ</Text>
          </Pressable>
        </View>
      </View>

      {/* Card Slider */}
      <GuruCardSlider 
        initialGuru={initialGuru} 
        onGuruChange={handleGuruChange}
        language={language}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFEF7',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFFEF7',
    borderBottomWidth: 1,
    borderBottomColor: '#E8E0D0',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F5EFE0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitleContainer: {
    flex: 1,
    marginLeft: 12,
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#3A2A1E',
  },
  headerSubtitle: {
    fontSize: 12,
    color: '#6B5344',
    marginTop: 1,
  },
  languageToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5EFE0',
    borderRadius: 18,
    padding: 2,
    borderWidth: 1.5,
    borderColor: '#D4AF37',
  },
  langOption: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 14,
  },
  langOptionActive: {
    backgroundColor: '#D4AF37',
  },
  langText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#8B7355',
  },
  langTextActive: {
    color: '#FFF',
  },
});

export default GuruDetailScreen;
