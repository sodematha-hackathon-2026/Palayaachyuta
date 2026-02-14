import React, { useState, useEffect } from 'react';
import { ScrollView, StatusBar, StyleSheet, Text, View, TouchableOpacity, Dimensions, RefreshControl } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const { width } = Dimensions.get('window');

import { DarshanTimingsCard, FlashCarousel, MathaHeader, NewsTilesGrid, SocialMediaBar } from '@/components/organisms';
import { mockDarshanTimings, mockFlashUpdates, mockNewsArticles, mockSocialMediaLinks } from '@/data/mockData';
import { AppHeader } from '@/components/molecules/AppHeader';
import { newsService } from '@/services';
import { useAppSections } from '@/hooks';

// Quick Action Item Component with better aesthetics
const QuickActionItem = ({ 
  icon, 
  label,
  onPress, 
  color = '#D4AF37',
  isCompact = false,
}: {
  icon: string;
  label: string;
  onPress: () => void;
  color?: string;
  isCompact?: boolean;
}) => {
  if (isCompact) {
    // Floating action button style (no label)
    return (
      <TouchableOpacity 
        style={[styles.quickActionCompact, { backgroundColor: color }]} 
        onPress={onPress} 
        activeOpacity={0.8}
      >
        <Icon name={icon} size={24} color="#FFF" />
      </TouchableOpacity>
    );
  }
  
  return (
    <TouchableOpacity style={styles.quickActionCard} onPress={onPress} activeOpacity={0.7}>
      <View style={[styles.quickActionIconWrapper, { backgroundColor: `${color}15` }]}>
        <View style={[styles.quickActionIconInner, { backgroundColor: color }]}>
          <Icon name={icon} size={22} color="#FFF" />
        </View>
      </View>
      <Text style={styles.quickActionLabel} numberOfLines={1}>{label}</Text>
    </TouchableOpacity>
  );
};

export const Home = () => {
  const navigation = useNavigation<any>();
  const { isSectionEnabled, refresh: refreshSections } = useAppSections();
  const [newsArticles, setNewsArticles] = useState<any[]>(mockNewsArticles);
  const [flashUpdates, setFlashUpdates] = useState<any[]>(mockFlashUpdates);
  const [refreshing, setRefreshing] = useState(false);

  // Fetch real news from Firebase
  useEffect(() => {
    const unsubscribe = newsService.subscribeToNews((news) => {
      if (news.length > 0) {
        // Convert to display format
        const articles = news.slice(0, 5).map(item => ({
          id: item.id,
          title: item.title,
          summary: item.summary || item.content.substring(0, 150),
          description: item.summary || item.content.substring(0, 150),
          imageUrl: item.imageUrl || 'https://picsum.photos/800/600',
          image: item.imageUrl || 'https://picsum.photos/800/600',
          category: item.category,
          createdAt: item.publishedAt,
          date: item.publishedAt,
        }));
        setNewsArticles(articles);

        // Use high priority items as flash updates
        const updates = news
          .filter(n => n.priority === 'high')
          .slice(0, 3)
          .map(item => ({
            id: item.id,
            title: item.title,
            subtitle: item.summary || item.content.substring(0, 100),
            message: item.summary || item.content.substring(0, 100),
            type: item.category,
            createdAt: item.publishedAt,
          }));
        if (updates.length > 0) {
          setFlashUpdates(updates);
        }
      }
    }, 10);

    return () => unsubscribe();
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    await refreshSections();
    const news = await newsService.getPublishedNews(10);
    if (news.length > 0) {
      const articles = news.slice(0, 5).map(item => ({
        id: item.id,
        title: item.title,
        summary: item.summary || item.content.substring(0, 150),
        description: item.summary || item.content.substring(0, 150),
        imageUrl: item.imageUrl || 'https://picsum.photos/800/600',
        image: item.imageUrl || 'https://picsum.photos/800/600',
        category: item.category,
        createdAt: item.publishedAt,
        date: item.publishedAt,
      }));
      setNewsArticles(articles);
    }
    setRefreshing(false);
  };

  const handleArticlePress = (article: any) => {
    navigation.navigate('NewsDetail', { article });
  };

  const handleUpdatePress = (update: any) => {
    // Navigate to news list when update is pressed
    navigation.navigate('NewsList');
  };

  // Filter quick actions based on section visibility
  const allQuickActions = [
    { icon: 'hand-heart', label: 'Sevas', route: 'Sevas', color: '#D4AF37', section: 'sevas' },
    { icon: 'bed-outline', label: 'Room Booking', route: 'RoomBooking', color: '#8B7355', section: 'sevas' },
    { icon: 'image-multiple', label: 'Gallery', route: 'Gallery', color: '#4A3728', section: 'gallery' },
    { icon: 'map-marker-path', label: 'How to Reach', route: 'TravelRoutes', color: '#27AE60', section: 'branches' },
  ];

  const quickActions = allQuickActions.filter(action => 
    isSectionEnabled(action.section as any)
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFEF7" />
      
      {/* App Header with Hamburger Menu */}
      <AppHeader showLanguageToggle={false} title="श्री सोदे मठ" />
      
      <ScrollView 
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor="#D4AF37"
            colors={['#D4AF37']}
          />
        }
      >
        {/* Header with Logo and Swamiji photos */}
        <MathaHeader />
        
        {/* Flash Updates Carousel */}
        {isSectionEnabled('news') && (
          <FlashCarousel 
            updates={flashUpdates} 
            onUpdatePress={handleUpdatePress}
            autoScrollInterval={5000}
          />
        )}

        {/* Quick Actions Grid */}
        <View style={styles.quickActionsSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Quick Actions</Text>
          </View>
          <View style={styles.quickActionsRow}>
            {quickActions.map((action) => (
              <QuickActionItem
                key={action.route}
                icon={action.icon}
                label={action.label}
                color={action.color}
                onPress={() => navigation.navigate(action.route)}
              />
            ))}
          </View>
        </View>
        
        {/* Top 5 News Articles */}
        {isSectionEnabled('news') && (
          <NewsTilesGrid 
            articles={newsArticles} 
            onArticlePress={handleArticlePress}
            onViewAllPress={() => navigation.navigate('NewsList')}
          />
        )}
        
        {/* Darshan Timings */}
        <DarshanTimingsCard timings={mockDarshanTimings} />
        
        {/* Social Media Links */}
        <SocialMediaBar links={mockSocialMediaLinks} />
        
        <View style={styles.bottomPadding} />
      </ScrollView>
      
      {/* Floating Contact Button */}
      <TouchableOpacity 
        style={styles.floatingContactButton}
        onPress={() => navigation.navigate('ContactUs')}
        activeOpacity={0.85}
      >
        <Icon name="phone" size={24} color="#FFF" />
      </TouchableOpacity>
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
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: 16,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#4A3728',
  },
  quickActionsSection: {
    marginTop: 20,
    marginBottom: 8,
  },
  quickActionsRow: {
    flexDirection: 'row',
    paddingHorizontal: 12,
    justifyContent: 'space-between',
  },
  quickActionCard: {
    width: (width - 48) / 4,
    alignItems: 'center',
    backgroundColor: '#FFF',
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 6,
    shadowColor: '#4A3728',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#F0EBE0',
  },
  quickActionIconWrapper: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  quickActionIconInner: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quickActionLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: '#4A3728',
    textAlign: 'center',
  },
  quickActionCompact: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 5,
  },
  bottomPadding: {
    height: 100,
  },
  floatingContactButton: {
    position: 'absolute',
    bottom: 100,
    right: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#D4AF37',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#4A3728',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
});
export default Home;
