import React, { useState, useCallback } from 'react';
import { 
  Image,
  Pressable, 
  SafeAreaView, 
  ScrollView, 
  StyleSheet, 
  Text, 
  View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

import { ParamparaGrid } from '@/components/organisms/ParamparaGrid';
import { MadhwacharyaSection } from '@/components/organisms/MadhwacharyaSection';
import { BhootarajaSection } from '@/components/organisms/BhootarajaSection';
import { MathaHistorySection } from '@/components/organisms/MathaHistorySection';
import type { Guru } from '@/data/paramparaData';

// Import the Sode logo
const SodeLogo = require('../../../assets/logo.png');

type TabKey = 'history' | 'parampara' | 'acharya' | 'bhootaraja';

interface Tab {
  key: TabKey;
  label: string;
  labelKannada: string;
  icon: string;
}

const TABS: Tab[] = [
  { key: 'history', label: 'Matha', labelKannada: 'ಮಠ', icon: 'temple-hindu' },
  { key: 'parampara', label: 'Parampara', labelKannada: 'ಪರಂಪರೆ', icon: 'account-group' },
  { key: 'acharya', label: 'Acharya', labelKannada: 'ಆಚಾರ್ಯ', icon: 'book-open-page-variant' },
  { key: 'bhootaraja', label: 'Bhootaraja', labelKannada: 'ಭೂತರಾಜ', icon: 'shield-star' },
];

export const HistoryScreen: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabKey>('history');
  const [language, setLanguage] = useState<'en' | 'kn'>('en');
  const navigation = useNavigation<StackNavigationProp<any>>();

  const handleGuruPress = useCallback((guru: Guru) => {
    navigation.navigate('GuruDetail', { guru, language });
  }, [navigation, language]);

  const renderTabContent = () => {
    switch (activeTab) {
      case 'history':
        return <MathaHistorySection language={language} />;
      case 'parampara':
        return <ParamparaGrid onGuruPress={handleGuruPress} language={language} />;
      case 'acharya':
        return <MadhwacharyaSection language={language} />;
      case 'bhootaraja':
        return <BhootarajaSection language={language} />;
      default:
        return null;
    }
  };

  const getActiveTabInfo = () => {
    const tab = TABS.find(t => t.key === activeTab);
    return tab || TABS[0];
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Elegant Header */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <View style={styles.headerTitleContainer}>
            <Text style={styles.headerTitle}>Heritage</Text>
            <View style={styles.goldenAccent} />
          </View>
          <Text style={styles.headerSubtitle}>
            Sri Sode Vadiraja Matha
          </Text>
        </View>
        
        {/* Language Toggle + Sode Matha Logo */}
        <View style={styles.headerRightSection}>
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
          <View style={styles.logoContainer}>
            <Image 
              source={SodeLogo} 
              style={styles.logo}
              resizeMode="contain"
            />
          </View>
        </View>
      </View>

      {/* Modern Tab Bar with Pills */}
      <View style={styles.tabBarWrapper}>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.tabBarContent}
        >
          {TABS.map((tab) => {
            const isActive = activeTab === tab.key;
            return (
              <Pressable
                key={tab.key}
                style={[styles.tab, isActive && styles.tabActive]}
                onPress={() => setActiveTab(tab.key)}
              >
                <View style={[styles.tabIconContainer, isActive && styles.tabIconContainerActive]}>
                  <Icon 
                    name={tab.icon} 
                    size={18} 
                    color={isActive ? '#FFFFFF' : '#8B7355'} 
                  />
                </View>
                <View style={styles.tabTextContainer}>
                  <Text style={[styles.tabLabel, isActive && styles.tabLabelActive]}>
                    {tab.label}
                  </Text>
                  <Text style={[styles.tabLabelKannada, isActive && styles.tabLabelKannadaActive]}>
                    {tab.labelKannada}
                  </Text>
                </View>
              </Pressable>
            );
          })}
        </ScrollView>
        
        {/* Subtle gradient fade on edges */}
        <View style={styles.tabBarFadeLeft} />
        <View style={styles.tabBarFadeRight} />
      </View>

      {/* Active Tab Indicator */}
      <View style={styles.activeTabIndicator}>
        <View style={styles.indicatorLine} />
        <View style={styles.indicatorContent}>
          <Icon 
            name={getActiveTabInfo().icon} 
            size={14} 
            color="#D4AF37" 
          />
          <Text style={styles.indicatorText}>
            {getActiveTabInfo().label} • {getActiveTabInfo().labelKannada}
          </Text>
        </View>
        <View style={styles.indicatorLine} />
      </View>

      {/* Content */}
      <View style={styles.contentContainer}>
        {renderTabContent()}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFEF7',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 16,
    backgroundColor: '#FFFEF7',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  headerContent: {
    flex: 1,
  },
  headerTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: '300',
    color: '#3A2A1E',
    letterSpacing: -0.5,
  },
  goldenAccent: {
    width: 40,
    height: 2,
    backgroundColor: '#D4AF37',
    marginLeft: 12,
    marginTop: 4,
  },
  headerSubtitle: {
    fontSize: 13,
    color: '#8B7355',
    marginTop: 4,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  decorativeContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#FFF9E8',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#D4AF37',
  },
  decorativeSymbol: {
    fontSize: 24,
    color: '#D4AF37',
    fontWeight: '300',
  },
  logoContainer: {
    width: 48,
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: 48,
    height: 48,
  },
  tabBarWrapper: {
    position: 'relative',
    backgroundColor: '#FFFEF7',
  },
  tabBarContent: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    gap: 10,
  },
  tab: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 24,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E8E0D0',
  },
  tabActive: {
    backgroundColor: '#D4AF37',
    borderColor: '#D4AF37',
    borderWidth: 1.5,
    shadowColor: '#B8920F',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  tabIconContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F5EFE0',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  tabIconContainerActive: {
    backgroundColor: 'rgba(255,255,255,0.3)',
  },
  tabTextContainer: {
    alignItems: 'flex-start',
  },
  tabLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#6B5344',
  },
  tabLabelActive: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  tabLabelKannada: {
    fontSize: 10,
    color: '#9E9E9E',
    marginTop: 1,
  },
  tabLabelKannadaActive: {
    color: 'rgba(255,255,255,0.85)',
  },
  tabBarFadeLeft: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 16,
    backgroundColor: 'transparent',
  },
  tabBarFadeRight: {
    position: 'absolute',
    right: 0,
    top: 0,
    bottom: 0,
    width: 16,
    backgroundColor: 'transparent',
  },
  activeTabIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: '#FFF9E8',
  },
  indicatorLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#E8E0D0',
  },
  indicatorContent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    gap: 6,
  },
  indicatorText: {
    fontSize: 12,
    color: '#8B7355',
    fontWeight: '500',
    letterSpacing: 0.3,
  },
  contentContainer: {
    flex: 1,
    backgroundColor: '#FFFEF7',
  },
  headerRightSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  languageToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5EFE0',
    borderRadius: 20,
    padding: 3,
    borderWidth: 1.5,
    borderColor: '#D4AF37',
  },
  langOption: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  langOptionActive: {
    backgroundColor: '#D4AF37',
  },
  langText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#8B7355',
  },
  langTextActive: {
    color: '#FFF',
  },
});

export default HistoryScreen;
