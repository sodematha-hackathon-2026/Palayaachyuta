import React, { useState, useCallback, useMemo, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  StatusBar,
  ScrollView,
  TextInput,
  Image,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';
import Animated, { FadeIn, FadeInDown, SlideInRight } from 'react-native-reanimated';
import { newsService, NewsItem as NewsItemType } from '@/services/newsService';

// Extended NewsItem for display
interface NewsItem {
  id: string;
  title: string;
  description: string;
  image?: string;
  date: Date;
  category: 'trending' | 'events' | 'spiritual' | 'announcements' | 'announcement' | 'event' | 'news' | 'update';
  isLive?: boolean;
  author: {
    name: string;
    avatar?: string;
  };
}

const newsData: NewsItem[] = [
  {
    id: '1',
    title: 'Paryaya Mahotsava Celebrations Begin at Udupi',
    description: 'Grand celebrations marking the Paryaya Mahotsava at Sri Krishna Matha, Udupi. Devotees from across the country are attending the sacred event with great devotion. Special sevas and cultural programs are scheduled throughout.',
    image: 'https://picsum.photos/800/600?random=1',
    date: new Date(),
    category: 'trending',
    isLive: true,
    author: { name: 'Matha Office' },
  },
  {
    id: '2',
    title: 'Sri Vishwavallabha Tirtha Swamiji Pravachana Series',
    description: 'A special series of pravachanas on Bhagavad Gita by His Holiness will be held at Sode Matha starting next week.',
    image: 'https://picsum.photos/800/600?random=2',
    date: new Date(Date.now() - 3600000),
    category: 'spiritual',
    author: { name: 'Spiritual Desk' },
  },
  {
    id: '3',
    title: 'Maha Shivaratri Special Seva Registrations Open',
    description: 'Special prayers and abhishekam will be performed throughout the night on the auspicious occasion of Maha Shivaratri.',
    image: 'https://picsum.photos/800/600?random=3',
    date: new Date(Date.now() - 7200000),
    category: 'events',
    author: { name: 'Events Team' },
  },
  {
    id: '4',
    title: 'New Branch Inauguration in Bengaluru',
    description: 'A new branch of Sri Sode Vadiraja Matha will be inaugurated in Bengaluru, expanding the reach of spiritual services.',
    image: 'https://picsum.photos/800/600?random=4',
    date: new Date(Date.now() - 86400000),
    category: 'announcements',
    author: { name: 'Matha Admin' },
  },
  {
    id: '5',
    title: 'Vasanthotsava Cultural Programs Announced',
    description: 'The annual Vasanthotsava celebrations will be held with special sevas and cultural programs. Various competitions for children.',
    image: 'https://picsum.photos/800/600?random=5',
    date: new Date(Date.now() - 172800000),
    category: 'events',
    author: { name: 'Cultural Wing' },
  },
];

// Fallback mock data for when Firestore is empty
const fallbackNewsData: NewsItem[] = [
  {
    id: '1',
    title: 'Paryaya Mahotsava Celebrations Begin at Udupi',
    description: 'Grand celebrations marking the Paryaya Mahotsava at Sri Krishna Matha, Udupi. Devotees from across the country are attending the sacred event with great devotion. Special sevas and cultural programs are scheduled throughout.',
    image: 'https://picsum.photos/800/600?random=1',
    date: new Date(),
    category: 'trending',
    isLive: true,
    author: { name: 'Matha Office' },
  },
  {
    id: '2',
    title: 'Sri Vishwavallabha Tirtha Swamiji Pravachana Series',
    description: 'A special series of pravachanas on Bhagavad Gita by His Holiness will be held at Sode Matha starting next week.',
    image: 'https://picsum.photos/800/600?random=2',
    date: new Date(Date.now() - 3600000),
    category: 'spiritual',
    author: { name: 'Spiritual Desk' },
  },
  {
    id: '3',
    title: 'Maha Shivaratri Special Seva Registrations Open',
    description: 'Special prayers and abhishekam will be performed throughout the night on the auspicious occasion of Maha Shivaratri.',
    image: 'https://picsum.photos/800/600?random=3',
    date: new Date(Date.now() - 7200000),
    category: 'events',
    author: { name: 'Events Team' },
  },
  {
    id: '4',
    title: 'New Branch Inauguration in Bengaluru',
    description: 'A new branch of Sri Sode Vadiraja Matha will be inaugurated in Bengaluru, expanding the reach of spiritual services.',
    image: 'https://picsum.photos/800/600?random=4',
    date: new Date(Date.now() - 86400000),
    category: 'announcements',
    author: { name: 'Matha Admin' },
  },
  {
    id: '5',
    title: 'Vasanthotsava Cultural Programs Announced',
    description: 'The annual Vasanthotsava celebrations will be held with special sevas and cultural programs. Various competitions for children.',
    image: 'https://picsum.photos/800/600?random=5',
    date: new Date(Date.now() - 172800000),
    category: 'events',
    author: { name: 'Cultural Wing' },
  },
];

const categories = [
  { id: 'trending', name: 'Trending' },
  { id: 'events', name: 'Events' },
  { id: 'spiritual', name: 'Spiritual' },
  { id: 'announcements', name: 'News' },
];

const getTimeAgo = (date: Date): string => {
  const seconds = Math.floor((Date.now() - date.getTime()) / 1000);
  if (seconds < 60) return 'just now';
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes} mins ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} hours ago`;
  const days = Math.floor(hours / 24);
  return `${days} days ago`;
};

const ItemSeparator = () => <View style={{ height: 12 }} />;

type ViewMode = 'feed' | 'search' | 'saved';

// Map Firestore news to local NewsItem format
const mapFirestoreToNewsItem = (item: NewsItemType): NewsItem => ({
  id: item.id,
  title: item.title,
  description: item.summary || item.content.substring(0, 200),
  image: item.imageUrl,
  date: item.publishedAt,
  category: item.category as any,
  isLive: item.priority === 'high',
  author: { name: item.createdBy || 'Matha Office' },
});

export const NewsListScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const [selectedCategory, setSelectedCategory] = useState('trending');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<ViewMode>('feed');
  const [savedItems, setSavedItems] = useState<string[]>([]);
  const [newsData, setNewsData] = useState<NewsItem[]>(fallbackNewsData);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // Fetch news from Firestore
  const fetchNews = useCallback(async () => {
    try {
      const firestoreNews = await newsService.getPublishedNews(30);
      if (firestoreNews.length > 0) {
        setNewsData(firestoreNews.map(mapFirestoreToNewsItem));
      }
    } catch (error) {
      console.error('Error fetching news:', error);
      // Keep fallback data
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  // Subscribe to real-time news updates
  useEffect(() => {
    setLoading(true);
    const unsubscribe = newsService.subscribeToNews((news) => {
      if (news.length > 0) {
        setNewsData(news.map(mapFirestoreToNewsItem));
      }
      setLoading(false);
    }, 30);

    return () => unsubscribe();
  }, []);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    fetchNews();
  }, [fetchNews]);

  const filteredNews = useMemo(() => {
    let news = selectedCategory === 'trending'
      ? newsData
      : newsData.filter(item => item.category === selectedCategory);

    if (viewMode === 'saved') {
      news = newsData.filter(item => savedItems.includes(item.id));
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      news = news.filter(
        item =>
          item.title.toLowerCase().includes(query) ||
          item.description.toLowerCase().includes(query)
      );
    }

    return news;
  }, [selectedCategory, searchQuery, viewMode, savedItems]);

  const featuredNews = viewMode === 'feed' ? filteredNews[0] : null;
  const otherNews = viewMode === 'feed' ? filteredNews.slice(1) : filteredNews;

  const handleNewsPress = useCallback((item: NewsItem) => {
    navigation.navigate('NewsDetail', { news: item });
  }, [navigation]);

  const toggleSaved = useCallback((id: string) => {
    setSavedItems(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  }, []);

  const renderHeader = () => (
    <Animated.View entering={FadeIn.duration(300)} style={styles.header}>
      <TouchableOpacity 
        onPress={() => navigation.navigate('MainTabs', { screen: 'Home' })} 
        style={styles.headerButton}
      >
        <Icon name="home-outline" size={24} color="#4A3728" />
      </TouchableOpacity>
      <Text style={styles.headerTitle}>News & Updates</Text>
      <TouchableOpacity 
        onPress={() => navigation.goBack()} 
        style={styles.headerButton}
      >
        <Icon name="close" size={24} color="#4A3728" />
      </TouchableOpacity>
    </Animated.View>
  );

  const renderSearchBar = () => (
    <Animated.View entering={FadeInDown.duration(400).delay(100)} style={styles.searchContainer}>
      <View style={styles.searchBar}>
        <Icon name="magnify" size={20} color="#8B7355" />
        <TextInput
          style={styles.searchInput}
          placeholder="Search news..."
          placeholderTextColor="#A89880"
          value={searchQuery}
          onChangeText={setSearchQuery}
          onFocus={() => setViewMode('search')}
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={() => setSearchQuery('')}>
            <Icon name="close-circle" size={18} color="#8B7355" />
          </TouchableOpacity>
        )}
      </View>
    </Animated.View>
  );

  const renderViewTabs = () => (
    <Animated.View entering={FadeInDown.duration(400).delay(150)} style={styles.viewTabsContainer}>
      <TouchableOpacity
        style={[styles.viewTab, viewMode === 'feed' && styles.viewTabActive]}
        onPress={() => setViewMode('feed')}
      >
        <Icon 
          name="newspaper-variant-outline" 
          size={18} 
          color={viewMode === 'feed' ? '#FFF' : '#4A3728'} 
        />
        <Text style={[styles.viewTabText, viewMode === 'feed' && styles.viewTabTextActive]}>
          Feed
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={[styles.viewTab, viewMode === 'saved' && styles.viewTabActive]}
        onPress={() => setViewMode('saved')}
      >
        <Icon 
          name="bookmark-outline" 
          size={18} 
          color={viewMode === 'saved' ? '#FFF' : '#4A3728'} 
        />
        <Text style={[styles.viewTabText, viewMode === 'saved' && styles.viewTabTextActive]}>
          Saved ({savedItems.length})
        </Text>
      </TouchableOpacity>
    </Animated.View>
  );

  const renderCategories = () => {
    if (viewMode !== 'feed') return null;
    
    return (
      <Animated.View entering={FadeIn.duration(400).delay(200)} style={styles.categoriesContainer}>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesScroll}
        >
          {categories.map((category) => (
            <TouchableOpacity
              key={category.id}
              style={[
                styles.categoryChip,
                selectedCategory === category.id && styles.categoryChipActive,
              ]}
              onPress={() => setSelectedCategory(category.id)}
            >
              <Text
                style={[
                  styles.categoryText,
                  selectedCategory === category.id && styles.categoryTextActive,
                ]}
              >
                {category.name}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </Animated.View>
    );
  };

  const renderFeaturedCard = () => {
    if (!featuredNews) return null;
    const isSaved = savedItems.includes(featuredNews.id);
    
    return (
      <Animated.View entering={FadeInDown.duration(500).delay(250)}>
        <TouchableOpacity
          style={styles.featuredCard}
          activeOpacity={0.95}
          onPress={() => handleNewsPress(featuredNews)}
        >
          {featuredNews.image && (
            <Image 
              source={{ uri: featuredNews.image }} 
              style={styles.featuredImage}
              resizeMode="cover"
            />
          )}
          <View style={styles.featuredContent}>
            {featuredNews.isLive && (
              <View style={styles.liveBadge}>
                <View style={styles.liveIndicator} />
                <Text style={styles.liveText}>LIVE</Text>
              </View>
            )}
            
            <Text style={styles.featuredTitle}>{featuredNews.title}</Text>
            
            <Text style={styles.featuredTime}>Updated {getTimeAgo(featuredNews.date)}</Text>
            
            <View style={styles.authorRow}>
              <View style={styles.authorAvatar}>
                <Icon name="account" size={16} color="#FFF" />
              </View>
              <View style={styles.authorInfo}>
                <Text style={styles.publishedBy}>Published by</Text>
                <Text style={styles.authorName}>{featuredNews.author.name}</Text>
              </View>
            </View>
            
            <Text style={styles.featuredDescription} numberOfLines={3}>
              {featuredNews.description}
            </Text>
            
            <View style={styles.actionsRow}>
              <TouchableOpacity style={styles.actionButton}>
                <Icon name="thumb-up-outline" size={18} color="#8B7355" />
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.actionButton}
                onPress={() => toggleSaved(featuredNews.id)}
              >
                <Icon 
                  name={isSaved ? "bookmark" : "bookmark-outline"} 
                  size={18} 
                  color={isSaved ? "#D4AF37" : "#8B7355"} 
                />
              </TouchableOpacity>
              <TouchableOpacity style={styles.actionButton}>
                <Icon name="share-variant-outline" size={18} color="#8B7355" />
              </TouchableOpacity>
            </View>
          </View>
        </TouchableOpacity>
      </Animated.View>
    );
  };

  const renderNewsCard = ({ item, index }: { item: NewsItem; index: number }) => {
    const isSaved = savedItems.includes(item.id);
    
    return (
      <Animated.View entering={SlideInRight.duration(400).delay(300 + index * 80)}>
        <TouchableOpacity
          style={styles.newsCard}
          activeOpacity={0.95}
          onPress={() => handleNewsPress(item)}
        >
          {item.image && (
            <Image 
              source={{ uri: item.image }} 
              style={styles.newsCardImage}
              resizeMode="cover"
            />
          )}
          <View style={styles.newsCardContent}>
            <Text style={styles.newsCardTitle} numberOfLines={2}>{item.title}</Text>
            <Text style={styles.newsCardDescription} numberOfLines={2}>{item.description}</Text>
            <View style={styles.newsCardMeta}>
              <Text style={styles.newsCardTime}>{getTimeAgo(item.date)}</Text>
              <View style={styles.newsCardActions}>
                <TouchableOpacity onPress={() => toggleSaved(item.id)}>
                  <Icon 
                    name={isSaved ? "bookmark" : "bookmark-outline"} 
                    size={18} 
                    color={isSaved ? "#D4AF37" : "#8B7355"} 
                  />
                </TouchableOpacity>
                <Icon name="chevron-right" size={18} color="#D4AF37" />
              </View>
            </View>
          </View>
        </TouchableOpacity>
      </Animated.View>
    );
  };

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <Icon 
        name={viewMode === 'saved' ? "bookmark-off-outline" : "newspaper-variant-outline"} 
        size={64} 
        color="#D4AF37" 
      />
      <Text style={styles.emptyTitle}>
        {viewMode === 'saved' ? 'No Saved News' : 'No News Found'}
      </Text>
      <Text style={styles.emptySubtitle}>
        {viewMode === 'saved' 
          ? 'Bookmark articles to read them later' 
          : 'Try adjusting your search or category'}
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFEF7" />
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        {renderHeader()}
        {renderSearchBar()}
        {renderViewTabs()}
        {renderCategories()}
      </SafeAreaView>
      
      <FlatList
        data={otherNews}
        renderItem={renderNewsCard}
        keyExtractor={item => item.id}
        ListHeaderComponent={renderFeaturedCard}
        ListEmptyComponent={renderEmptyState}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={ItemSeparator}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFEF7',
  },
  safeArea: {
    backgroundColor: '#FFFEF7',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0E6D3',
  },
  headerButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#FFF9E8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#4A3728',
  },
  searchContainer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: '#F0E6D3',
    shadowColor: '#4A3728',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: '#4A3728',
    marginLeft: 10,
    paddingVertical: 0,
  },
  viewTabsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    gap: 12,
    marginBottom: 8,
  },
  viewTab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: '#FFF9E8',
    borderWidth: 1,
    borderColor: '#F0E6D3',
    gap: 6,
  },
  viewTabActive: {
    backgroundColor: '#D4AF37',
    borderColor: '#D4AF37',
  },
  viewTabText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4A3728',
  },
  viewTabTextActive: {
    color: '#FFF',
  },
  categoriesContainer: {
    paddingVertical: 8,
  },
  categoriesScroll: {
    paddingHorizontal: 16,
    gap: 8,
  },
  categoryChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#FFF9E8',
    borderWidth: 1,
    borderColor: '#E8D48A',
  },
  categoryChipActive: {
    backgroundColor: '#4A3728',
    borderColor: '#4A3728',
  },
  categoryText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#6B5C4A',
  },
  categoryTextActive: {
    color: '#FFF',
  },
  listContent: {
    padding: 16,
    paddingBottom: 40,
  },
  featuredCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    overflow: 'hidden',
    marginBottom: 16,
    shadowColor: '#4A3728',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  featuredImage: {
    width: '100%',
    height: 180,
  },
  featuredContent: {
    padding: 18,
  },
  liveBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#D4AF37',
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 6,
    marginBottom: 12,
    gap: 6,
  },
  liveIndicator: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#FFF',
  },
  liveText: {
    fontSize: 10,
    fontWeight: '800',
    color: '#FFF',
    letterSpacing: 0.5,
  },
  featuredTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#4A3728',
    lineHeight: 26,
    marginBottom: 8,
  },
  featuredTime: {
    fontSize: 12,
    color: '#8B7355',
    marginBottom: 14,
  },
  authorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },
  authorAvatar: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: '#D4AF37',
    alignItems: 'center',
    justifyContent: 'center',
  },
  authorInfo: {
    flex: 1,
    marginLeft: 10,
  },
  publishedBy: {
    fontSize: 10,
    color: '#A89880',
    textTransform: 'uppercase',
    letterSpacing: 0.3,
  },
  authorName: {
    fontSize: 13,
    fontWeight: '600',
    color: '#4A3728',
  },
  featuredDescription: {
    fontSize: 14,
    color: '#6B5C4A',
    lineHeight: 20,
    marginBottom: 14,
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  actionButton: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: '#FFF9E8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  newsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    overflow: 'hidden',
    flexDirection: 'row',
    shadowColor: '#4A3728',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  newsCardImage: {
    width: 100,
    height: 100,
  },
  newsCardContent: {
    flex: 1,
    padding: 12,
    justifyContent: 'space-between',
  },
  newsCardTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#4A3728',
    lineHeight: 20,
  },
  newsCardDescription: {
    fontSize: 12,
    color: '#8B7355',
    lineHeight: 16,
    marginTop: 4,
  },
  newsCardMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  newsCardTime: {
    fontSize: 11,
    color: '#A89880',
  },
  newsCardActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
    paddingHorizontal: 32,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#4A3728',
    marginTop: 16,
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#8B7355',
    textAlign: 'center',
    marginTop: 8,
  },
});
