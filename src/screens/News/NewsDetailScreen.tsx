import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Dimensions,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation, useRoute } from '@react-navigation/native';
import Animated, { FadeIn, FadeInDown, FadeInUp } from 'react-native-reanimated';

const { height } = Dimensions.get('window');

interface NewsItem {
  id: string;
  title: string;
  description: string;
  image?: string;
  date: Date;
  category: string;
  isLive?: boolean;
  author: {
    name: string;
    avatar?: string;
  };
}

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

export const NewsDetailScreen: React.FC = () => {
  const navigation = useNavigation();
  const route = useRoute<any>();
  const news: NewsItem = route.params?.news;

  if (!news) {
    return (
      <View style={styles.container}>
        <Text>News not found</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" translucent backgroundColor="transparent" />
      
      {/* Hero Image */}
      <Animated.View entering={FadeIn.duration(400)} style={styles.heroContainer}>
        <Image
          source={{ uri: news.image || 'https://picsum.photos/800/600' }}
          style={styles.heroImage}
          resizeMode="cover"
        />
        <View style={styles.heroOverlay} />
        
        {/* Back Button */}
        <SafeAreaView style={styles.headerOverlay} edges={['top']}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Icon name="arrow-left" size={24} color="#4A3728" />
          </TouchableOpacity>
        </SafeAreaView>
      </Animated.View>

      {/* Content Card */}
      <Animated.View 
        entering={FadeInUp.duration(500).delay(200)} 
        style={styles.contentCard}
      >
        <ScrollView 
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Title */}
          <Text style={styles.title}>{news.title}</Text>
          
          {/* Time */}
          <Text style={styles.timeText}>Updated {getTimeAgo(news.date)}</Text>
          
          {/* Author Row */}
          <View style={styles.authorRow}>
            <View style={styles.authorAvatar}>
              <Icon name="account" size={18} color="#FFF" />
            </View>
            <View style={styles.authorInfo}>
              <Text style={styles.publishedBy}>Published by</Text>
              <Text style={styles.authorName}>{news.author.name}</Text>
            </View>
            <TouchableOpacity style={styles.followButton}>
              <Text style={styles.followText}>Follow</Text>
            </TouchableOpacity>
          </View>
          
          {/* Description */}
          <Text style={styles.description}>{news.description}</Text>
          
          {/* Extended content for demo */}
          <Text style={styles.description}>
            The celebrations bring together devotees from across the nation, united in their devotion and spiritual pursuit. Various cultural programs, special sevas, and educational sessions are being organized throughout the duration of the event.
          </Text>
          
          <Text style={styles.description}>
            His Holiness has emphasized the importance of maintaining our traditional values while adapting to modern times. The teachings from ancient scriptures remain as relevant today as they were thousands of years ago.
          </Text>

          {/* Related Image */}
          <View style={styles.relatedImageContainer}>
            <Image
              source={{ uri: 'https://picsum.photos/800/400?random=10' }}
              style={styles.relatedImage}
              resizeMode="cover"
            />
          </View>

          <Text style={styles.description}>
            Devotees are encouraged to participate in the various programs and take blessings. The matha has made special arrangements for accommodation and prasadam for visitors coming from distant places.
          </Text>
        </ScrollView>
        
        {/* Bottom Actions */}
        <Animated.View entering={FadeInDown.duration(400).delay(400)} style={styles.actionsBar}>
          <TouchableOpacity style={styles.actionButton}>
            <Icon name="thumb-up-outline" size={22} color="#6B5C4A" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <Icon name="bookmark-outline" size={22} color="#6B5C4A" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <Icon name="share-variant-outline" size={22} color="#6B5C4A" />
          </TouchableOpacity>
        </Animated.View>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#4A3728',
  },
  heroContainer: {
    height: height * 0.35,
    position: 'relative',
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  headerOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.9)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  contentCard: {
    flex: 1,
    backgroundColor: '#FFFEF7',
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    marginTop: -32,
    overflow: 'hidden',
  },
  scrollContent: {
    padding: 24,
    paddingBottom: 100,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#4A3728',
    lineHeight: 32,
    marginBottom: 12,
  },
  timeText: {
    fontSize: 12,
    color: '#8B7355',
    marginBottom: 20,
  },
  authorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
    paddingBottom: 24,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.08)',
  },
  authorAvatar: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#D4AF37',
    alignItems: 'center',
    justifyContent: 'center',
  },
  authorInfo: {
    flex: 1,
    marginLeft: 12,
  },
  publishedBy: {
    fontSize: 10,
    color: '#8B7355',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  authorName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#4A3728',
    marginTop: 2,
  },
  followButton: {
    backgroundColor: '#D4AF37',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 24,
  },
  followText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FFF',
  },
  description: {
    fontSize: 15,
    color: '#4A3728',
    lineHeight: 24,
    marginBottom: 20,
  },
  relatedImageContainer: {
    borderRadius: 16,
    overflow: 'hidden',
    marginVertical: 12,
  },
  relatedImage: {
    width: '100%',
    height: 180,
  },
  actionsBar: {
    position: 'absolute',
    bottom: 24,
    right: 24,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  actionButton: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#4A3728',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    borderWidth: 1,
    borderColor: '#F0E6D3',
  },
});
