import React from 'react';
import { Pressable, ScrollView, StatusBar, StyleSheet, Text, View, TouchableOpacity, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Feather';
import { useTranslation } from 'react-i18next';

const MathaLogo = require('../../../assets/logo.png');

import { useAuth } from '@/context/AuthContext';
import { DarshanTimingsCard, FlashCarousel, MathaHeader, NewsTilesGrid, SocialMediaBar } from '@/components/organisms';
import { mockDarshanTimings, mockFlashUpdates, mockNewsArticles, mockSocialMediaLinks } from '@/data/mockData';
import { AppHeader } from '@/components/molecules/AppHeader';

// Quick Action Item Component - Uses Feather icons
const FEATHER_ICON_MAP: Record<string, string> = {
  'hand-heart': 'heart',
  'image-multiple': 'image',
  'bed': 'home',
  'phone': 'phone',
  'head-question': 'help-circle',
};

const QuickActionItem = ({ 
  icon, 
  labelKey,
  onPress, 
  color = '#922B3E' 
}: {
  icon: string;
  labelKey: string;
  onPress: () => void;
  color?: string;
}) => {
  const { t } = useTranslation();
  const featherIcon = FEATHER_ICON_MAP[icon] || 'circle';
  
  return (
    <TouchableOpacity style={styles.quickAction} onPress={onPress} activeOpacity={0.7}>
      <View style={[styles.quickActionIcon, { backgroundColor: color }]}>
        <Icon name={featherIcon} size={24} color="#FFF" />
      </View>
      <Text style={styles.quickActionLabel}>{t(labelKey)}</Text>
    </TouchableOpacity>
  );
};

export const Home = () => {
  const { signOut, user } = useAuth();
  const navigation = useNavigation<any>();
  const { t } = useTranslation();

  const handleArticlePress = (article: any) => {
    // TODO: Navigate to article detail
    console.log('Article pressed:', article.title);
  };

  const handleUpdatePress = (update: any) => {
    // TODO: Handle flash update press
    console.log('Update pressed:', update.message);
  };

  const handleSignOut = async () => {
    await signOut();
  };

  const quickActions = [
    { icon: 'hand-heart', labelKey: 'sevas.title', route: 'Sevas', color: '#922B3E' },
    { icon: 'bed', labelKey: 'room_booking.title', route: 'RoomBooking', color: '#27AE60' },
    { icon: 'image-multiple', labelKey: 'gallery.title', route: 'Gallery', color: '#4A3728' },
    { icon: 'head-question', labelKey: 'home.youth_quiz', route: 'YouthQuiz', color: '#F39C12' },
    { icon: 'phone', labelKey: 'contact.title', route: 'ContactUs', color: '#3498DB' },
  ];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFEF7" />
      
      {/* App Header with Hamburger Menu */}
      <AppHeader 
        showLanguageToggle={false} 
        rightAction={
          <Image source={MathaLogo} style={styles.headerLogo} resizeMode="contain" />
        }
      />
      
      <ScrollView 
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header with Logo and Swamiji photos */}
        <MathaHeader />
        
        {/* Flash Updates Carousel */}
        <FlashCarousel 
          updates={mockFlashUpdates} 
          onUpdatePress={handleUpdatePress}
          autoScrollInterval={5000}
        />

        {/* Quick Actions Grid */}
        <View style={styles.quickActionsSection}>
          <Text style={styles.sectionTitle}>{t('home.quick_actions')}</Text>
          <View style={styles.quickActionsGrid}>
            {quickActions.map((action) => (
              <QuickActionItem
                key={action.route}
                icon={action.icon}
                labelKey={action.labelKey}
                color={action.color}
                onPress={() => navigation.navigate(action.route)}
              />
            ))}
          </View>
        </View>
        
        {/* Top 5 News Articles */}
        <NewsTilesGrid 
          articles={mockNewsArticles} 
          onArticlePress={handleArticlePress}
          onViewAllPress={() => navigation.navigate('NewsList')}
        />
        
        {/* Darshan Timings */}
        <DarshanTimingsCard timings={mockDarshanTimings} />
        
        {/* Social Media Links */}
        <SocialMediaBar links={mockSocialMediaLinks} />

        {/* Temporary Sign Out Button for testing */}
        <View style={styles.signOutSection}>
          <Text style={styles.userInfo}>
            Logged in: {user?.phoneNumber || 'Unknown'}
          </Text>
          <Pressable style={styles.signOutButton} onPress={handleSignOut}>
            <Text style={styles.signOutText}>Sign Out (Test)</Text>
          </Pressable>
        </View>
        
        <View style={styles.bottomPadding} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFEF7',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#4A3728',
    marginHorizontal: 16,
  },
  sectionTitleKannada: {
    fontSize: 14,
    color: '#8B7355',
    marginHorizontal: 16,
    marginBottom: 12,
    fontFamily: 'NotoSansKannada-Regular',
  },
  quickActionsSection: {
    marginTop: 16,
    marginBottom: 8,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 12,
    justifyContent: 'space-between',
  },
  quickAction: {
    width: '23%',
    alignItems: 'center',
    marginBottom: 16,
  },
  quickActionIcon: {
    width: 52,
    height: 52,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  quickActionLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#4A3728',
    textAlign: 'center',
  },
  quickActionLabelKannada: {
    fontSize: 10,
    color: '#8B7355',
    textAlign: 'center',
    fontFamily: 'NotoSansKannada-Regular',
  },
  bottomPadding: {
    height: 80,
  },
  signOutSection: {
    margin: 12,
    padding: 16,
    backgroundColor: '#FFF9E8',
    borderRadius: 12,
    alignItems: 'center',
  },
  userInfo: {
    fontSize: 12,
    color: '#6B5344',
    marginBottom: 10,
  },
  signOutButton: {
    backgroundColor: '#922B3E',
    paddingVertical: 10,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  signOutText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 14,
  },
  headerLogo: {
    width: 36,
    height: 36,
    borderRadius: 6,
  },
});
export default Home;
