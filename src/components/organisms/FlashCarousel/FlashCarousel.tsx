import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Dimensions, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

import type { FlashUpdate } from '@/types';

const { width: screenWidth } = Dimensions.get('window');

interface FlashCarouselProps {
  updates: FlashUpdate[];
  autoScrollInterval?: number;
  onUpdatePress?: (update: FlashUpdate) => void;
}

export const FlashCarousel: React.FC<FlashCarouselProps> = ({
  updates,
  autoScrollInterval = 4000,
  onUpdatePress,
}) => {
  const scrollViewRef = useRef<ScrollView>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const scrollToIndex = useCallback((index: number) => {
    scrollViewRef.current?.scrollTo({
      x: index * (screenWidth - 24),
      animated: true,
    });
  }, []);

  // Auto-scroll effect
  useEffect(() => {
    if (updates.length <= 1) return;

    const interval = setInterval(() => {
      const nextIndex = (currentIndex + 1) % updates.length;
      setCurrentIndex(nextIndex);
      scrollToIndex(nextIndex);
    }, autoScrollInterval);

    return () => clearInterval(interval);
  }, [currentIndex, updates.length, autoScrollInterval, scrollToIndex]);

  const handleScroll = (event: any) => {
    const offsetX = event.nativeEvent.contentOffset.x;
    const index = Math.round(offsetX / (screenWidth - 24));
    if (index !== currentIndex && index >= 0 && index < updates.length) {
      setCurrentIndex(index);
    }
  };

  const getTypeColor = (type: FlashUpdate['type']) => {
    switch (type) {
      case 'aradhana':
        return '#D4AF37';
      case 'festival':
        return '#D4AF37';
      case 'utsava':
        return '#8B6914';
      case 'announcement':
        return '#5A4639';
      default:
        return '#6B5344';
    }
  };

  if (updates.length === 0) return null;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Icon name="bullhorn" size={16} color="#D4AF37" />
        <Text style={styles.headerText}>Updates</Text>
      </View>
      
      <ScrollView
        ref={scrollViewRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={handleScroll}
        contentContainerStyle={styles.scrollContent}
      >
        {updates.map((update) => (
          <Pressable
            key={update.id}
            style={[styles.card, { borderLeftColor: getTypeColor(update.type) }]}
            onPress={() => onUpdatePress?.(update)}
          >
            <Text style={styles.message}>{update.message}</Text>
            <View style={[styles.typeBadge, { backgroundColor: getTypeColor(update.type) }]}>
              <Text style={styles.typeText}>{update.type.toUpperCase()}</Text>
            </View>
          </Pressable>
        ))}
      </ScrollView>

      {/* Pagination dots */}
      {updates.length > 1 && (
        <View style={styles.pagination}>
          {updates.map((update, index) => (
            <Pressable
              key={`dot-${update.id}`}
              style={[styles.dot, currentIndex === index && styles.dotActive]}
              onPress={() => {
                setCurrentIndex(index);
                scrollToIndex(index);
              }}
            />
          ))}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 4,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 16,
    marginBottom: 6,
  },
  headerText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4A3728',
  },
  scrollContent: {
    paddingHorizontal: 12,
  },
  card: {
    width: screenWidth - 48,
    marginRight: 12,
    backgroundColor: '#FFF9E8',
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderLeftWidth: 3,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  message: {
    fontSize: 13,
    color: '#3A2A1E',
    lineHeight: 18,
    flex: 1,
    marginRight: 8,
  },
  typeBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 4,
  },
  typeText: {
    fontSize: 9,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 8,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#D4C4B0',
    marginHorizontal: 3,
  },
  dotActive: {
    backgroundColor: '#D4AF37',
    width: 16,
  },
});

export default FlashCarousel;
