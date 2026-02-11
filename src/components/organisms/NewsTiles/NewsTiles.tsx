import React, { useRef, useState } from 'react';
import { Dimensions, Image, Pressable, ScrollView, StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

import type { NewsArticle } from '@/types';

const { width: screenWidth } = Dimensions.get('window');
const CARD_WIDTH = screenWidth * 0.7;
const CARD_MARGIN = 10;

interface NewsTileProps {
  article: NewsArticle;
  onPress?: (article: NewsArticle) => void;
  size?: 'large' | 'small';
}

export const NewsTile: React.FC<NewsTileProps> = ({ article, onPress, size = 'small' }) => {
  const isLarge = size === 'large';

  return (
    <Pressable
      style={[styles.tile, isLarge ? styles.tileLarge : styles.tileSmall]}
      onPress={() => onPress?.(article)}
    >
      <Image
        source={{ uri: article.imageUrl }}
        style={[styles.image, isLarge ? styles.imageLarge : styles.imageSmall]}
        resizeMode="cover"
      />
      <View style={styles.content}>
        <Text style={[styles.title, isLarge && styles.titleLarge]} numberOfLines={2}>
          {article.title}
        </Text>
        <Text style={styles.summary} numberOfLines={isLarge ? 3 : 2}>
          {article.summary}
        </Text>
      </View>
    </Pressable>
  );
};

interface NewsTilesGridProps {
  articles: NewsArticle[];
  onArticlePress?: (article: NewsArticle) => void;
  onViewAllPress?: () => void;
}

export const NewsTilesGrid: React.FC<NewsTilesGridProps> = ({ articles, onArticlePress, onViewAllPress }) => {
  const topArticles = articles.slice(0, 5);
  const scrollViewRef = useRef<ScrollView>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleScroll = (event: any) => {
    const offsetX = event.nativeEvent.contentOffset.x;
    const index = Math.round(offsetX / (CARD_WIDTH + CARD_MARGIN * 2));
    if (index !== currentIndex && index >= 0 && index < topArticles.length) {
      setCurrentIndex(index);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Latest News</Text>
        {onViewAllPress && (
          <Pressable style={styles.viewAllButton} onPress={onViewAllPress}>
            <Text style={styles.viewAllText}>View All</Text>
            <Icon name="chevron-right" size={18} color="#D4AF37" />
          </Pressable>
        )}
      </View>
      
      {/* Horizontal Carousel */}
      <ScrollView
        ref={scrollViewRef}
        horizontal
        showsHorizontalScrollIndicator={false}
        decelerationRate="fast"
        snapToInterval={CARD_WIDTH + CARD_MARGIN * 2}
        snapToAlignment="center"
        contentContainerStyle={styles.carouselContent}
        onMomentumScrollEnd={handleScroll}
      >
        {topArticles.map((article, index) => (
          <View key={article.id} style={styles.carouselCardWrapper}>
            <Pressable
              style={[
                styles.carouselCard,
                currentIndex === index && styles.carouselCardActive,
              ]}
              onPress={() => onArticlePress?.(article)}
            >
              <Image
                source={{ uri: article.imageUrl }}
                style={styles.carouselImage}
                resizeMode="cover"
              />
              <View style={styles.carouselCardContent}>
                <Text style={styles.carouselTitle} numberOfLines={2}>{article.title}</Text>
                <Text style={styles.carouselSummary} numberOfLines={2}>{article.summary}</Text>
              </View>
              <TouchableOpacity 
                style={styles.readMoreBtn}
                onPress={() => onArticlePress?.(article)}
              >
                <Text style={styles.readMoreText}>Read More</Text>
              </TouchableOpacity>
            </Pressable>
          </View>
        ))}
      </ScrollView>

      {/* Pagination dots */}
      {topArticles.length > 1 && (
        <View style={styles.pagination}>
          {topArticles.map((_, index) => (
            <View
              key={`dot-${index}`}
              style={[styles.dot, currentIndex === index && styles.dotActive]}
            />
          ))}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 12,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#4A3728',
  },
  viewAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  viewAllText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#D4AF37',
  },
  tile: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    marginBottom: 12,
  },
  tileLarge: {
    width: '100%',
  },
  tileSmall: {
    width: '48%',
  },
  image: {
    width: '100%',
    backgroundColor: '#E0D8C8',
  },
  imageLarge: {
    height: 160,
  },
  imageSmall: {
    height: 100,
  },
  content: {
    padding: 10,
  },
  title: {
    fontSize: 14,
    fontWeight: '600',
    color: '#3A2A1E',
    marginBottom: 4,
  },
  titleLarge: {
    fontSize: 16,
  },
  summary: {
    fontSize: 12,
    color: '#6B5344',
    lineHeight: 16,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  // Carousel styles
  carouselContent: {
    paddingHorizontal: 16,
  },
  carouselCardWrapper: {
    marginHorizontal: CARD_MARGIN,
  },
  carouselCard: {
    width: CARD_WIDTH,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: '#F0EBE0',
    shadowColor: '#4A3728',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  carouselCardActive: {
    borderColor: '#D4AF37',
  },
  carouselImage: {
    width: '100%',
    height: 120,
    backgroundColor: '#FFF9E8',
  },
  carouselCardContent: {
    padding: 12,
  },
  carouselTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#4A3728',
    marginBottom: 6,
  },
  carouselSummary: {
    fontSize: 12,
    color: '#8B7355',
    lineHeight: 16,
  },
  readMoreBtn: {
    backgroundColor: '#D4AF37',
    marginHorizontal: 12,
    marginBottom: 12,
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  readMoreText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 14,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#E0D8C8',
    marginHorizontal: 4,
  },
  dotActive: {
    width: 24,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#D4AF37',
  },
});

export default NewsTilesGrid;
