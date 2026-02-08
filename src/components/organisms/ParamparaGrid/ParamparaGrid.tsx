import React, { useCallback, useMemo } from 'react';
import { 
  Dimensions, 
  ImageBackground, 
  Pressable,
  ScrollView,
  StyleSheet, 
  Text, 
  View 
} from 'react-native';
import Animated, {
  FadeInDown,
  FadeIn,
} from 'react-native-reanimated';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

import type { Guru } from '@/data/paramparaData';
import { paramparaData } from '@/data/paramparaData';
import { getGuruPhoto } from '@/data/guruImages';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const GRID_PADDING = 12;
const GAP = 10;
const AVAILABLE_WIDTH = SCREEN_WIDTH - (GRID_PADDING * 2) - GAP;
const SMALL_TILE_WIDTH = AVAILABLE_WIDTH / 2;
const LARGE_TILE_WIDTH = AVAILABLE_WIDTH;

// Important gurus based on historical significance and contribution
// These will get larger tiles
const FEATURED_GURU_IDS = new Set([
  1,   // Sri Vishnutirtha - First Peethadhipathi, ordained by Madhwacharya
  20,  // Sri Vadirajatirtha - Most revered saint, 120 years lifespan
  36,  // Sri Vishwavallabhatirtha - Current Peethadhipathi
  19,  // Sri Vagishatirtha - Guru of Vadirajatirtha
  21,  // Sri Vedavedyatirtha - Direct disciple of Vadirajatirtha
  35,  // Sri Vishwottamatirtha - Previous Peethadhipathi
]);

// Very important gurus get the largest tiles
const HERO_GURU_IDS = new Set([20, 36, 1, 35]);

type TileSize = 'hero' | 'large' | 'medium' | 'small';

const getTileSize = (guruId: number): TileSize => {
  if (HERO_GURU_IDS.has(guruId)) return 'hero';
  if (FEATURED_GURU_IDS.has(guruId)) return 'large';
  // Alternate between medium and small for variety
  return guruId % 3 === 0 ? 'medium' : 'small';
};

interface GuruTileProps {
  guru: Guru;
  size: TileSize;
  onPress: (guru: Guru) => void;
  index: number;
}

const GuruTile: React.FC<GuruTileProps> = ({ guru, size, onPress, index }) => {
  const guruPhoto = getGuruPhoto(guru.id);
  const isHero = size === 'hero';
  const isLarge = size === 'large' || isHero;
  
  const tileStyle = [
    styles.tile,
    size === 'hero' && styles.tileHero,
    size === 'large' && styles.tileLarge,
    size === 'medium' && styles.tileMedium,
    size === 'small' && styles.tileSmall,
  ];

  const heightStyle = {
    hero: 220,
    large: 180,
    medium: 160,
    small: 140,
  };

  // Staggered entrance animation delay
  const entranceDelay = Math.min(index * 40, 400);

  return (
    <Animated.View
      entering={FadeInDown.delay(entranceDelay).duration(350).springify().damping(18)}
    >
      <Pressable
        style={({ pressed }) => [
          tileStyle, 
          { height: heightStyle[size] },
          pressed && styles.tilePressed
        ]}
        onPress={() => onPress(guru)}
      >
        <ImageBackground
          source={guruPhoto || require('../../../../assets/photos/template.jpeg')}
          style={styles.imageBackground}
          imageStyle={styles.image}
          resizeMode="cover"
        >
          {/* Gradient overlay for text readability */}
          <LinearGradient
            colors={['transparent', 'rgba(0,0,0,0.3)', 'rgba(0,0,0,0.7)']}
            locations={[0, 0.5, 1]}
            style={styles.gradient}
          >
            {/* Top badge with order number */}
            <View style={[styles.orderBadge, isHero && styles.orderBadgeHero]}>
              <Text style={styles.orderText}>{guru.id}</Text>
            </View>

            {/* Bottom content */}
            <View style={styles.contentContainer}>
              {/* Name */}
              <Text 
                style={[styles.name, isLarge && styles.nameLarge]} 
                numberOfLines={2}
              >
                {guru.name.replace('Sri ', '')}
              </Text>
              
              {/* Kannada name for larger tiles */}
              {isLarge && guru.nameKannada && (
                <Text style={styles.nameKannada} numberOfLines={1}>
                  {guru.nameKannada}
                </Text>
              )}

              {/* Timeline for featured gurus */}
              {isHero && guru.peethaFrom && guru.peethaTo && (
                <View style={styles.timelineContainer}>
                  <Icon name="calendar-clock" size={12} color="#D4AF37" />
                  <Text style={styles.timeline}>
                    {guru.peethaFrom} – {guru.peethaTo}
                  </Text>
                </View>
              )}
            </View>

            {/* Special golden border for featured gurus */}
            {FEATURED_GURU_IDS.has(guru.id) && (
              <View style={styles.goldenBorderOverlay} />
            )}
          </LinearGradient>
        </ImageBackground>

        {/* Arrow indicator */}
        <View style={[styles.arrowContainer, isLarge && styles.arrowContainerLarge]}>
          <Icon name="arrow-top-right" size={isLarge ? 16 : 14} color="#FFF" />
        </View>
      </Pressable>
    </Animated.View>
  );
};

interface ParamparaGridProps {
  gurus?: Guru[];
  onGuruPress: (guru: Guru) => void;
  language?: 'en' | 'kn';
}

export const ParamparaGrid: React.FC<ParamparaGridProps> = ({ 
  gurus = paramparaData, 
  onGuruPress,
  language = 'en',
}) => {
  // Memoize the callback to prevent unnecessary re-renders
  const handleGuruPress = useCallback((guru: Guru) => {
    onGuruPress(guru);
  }, [onGuruPress]);

  // Organize gurus into a masonry-like layout with index tracking
  const organizedLayout = useMemo(() => {
    const layout: Array<{ guru: Guru; size: TileSize; spanFull: boolean; index: number }> = [];
    
    gurus.forEach((guru, idx) => {
      const size = getTileSize(guru.id);
      const spanFull = size === 'hero';
      layout.push({ guru, size, spanFull, index: idx });
    });

    return layout;
  }, [gurus]);

  // Split into rows for masonry effect
  const renderMasonryGrid = () => {
    const rows: React.ReactElement[] = [];
    let i = 0;

    while (i < organizedLayout.length) {
      const item = organizedLayout[i];

      if (item.spanFull) {
        // Full width row
        rows.push(
          <View key={`row-${i}`} style={styles.fullRow}>
            <GuruTile 
              guru={item.guru} 
              size={item.size} 
              onPress={handleGuruPress}
              index={item.index}
            />
          </View>
        );
        i++;
      } else {
        // Two-column row
        const firstItem = organizedLayout[i];
        const secondItem = organizedLayout[i + 1];

        rows.push(
          <View key={`row-${i}`} style={styles.twoColumnRow}>
            <GuruTile 
              guru={firstItem.guru} 
              size={firstItem.size} 
              onPress={handleGuruPress}
              index={firstItem.index}
            />
            {secondItem && (
              <GuruTile 
                guru={secondItem.guru} 
                size={secondItem.size} 
                onPress={handleGuruPress}
                index={secondItem.index}
              />
            )}
          </View>
        );
        i += secondItem ? 2 : 1;
      }
    }

    return rows;
  };

  return (
    <ScrollView 
      style={styles.scrollView}
      contentContainerStyle={styles.grid}
      showsVerticalScrollIndicator={false}
      scrollEventThrottle={16}
      removeClippedSubviews={false}
    >
      {/* Section Header */}
      <Animated.View 
        entering={FadeIn.duration(400)}
        style={styles.sectionHeader}
      >
        <View style={styles.sectionTitleRow}>
          <Text style={styles.sectionTitle}>Guru Parampara</Text>
          <View style={styles.dividerLine} />
        </View>
        <Text style={styles.sectionSubtitle}>
          36 Peethadhipathis in the sacred lineage
        </Text>
      </Animated.View>

      {/* Masonry Grid */}
      {renderMasonryGrid()}

      {/* Bottom spacing */}
      <View style={styles.bottomSpacer} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
    backgroundColor: '#FFFEF7',
  },
  grid: {
    padding: GRID_PADDING,
    paddingBottom: 100,
  },
  sectionHeader: {
    marginBottom: 20,
    paddingHorizontal: 4,
  },
  sectionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  sectionTitle: {
    fontSize: 28,
    fontWeight: '300',
    color: '#3A2A1E',
    letterSpacing: -0.5,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#D4AF37',
    marginLeft: 16,
    opacity: 0.5,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: '#8B7355',
    letterSpacing: 0.3,
  },
  fullRow: {
    marginBottom: GAP,
  },
  twoColumnRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: GAP,
  },
  tile: {
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#F5EFE0',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  tilePressed: {
    opacity: 0.9,
    transform: [{ scale: 0.98 }],
  },
  tileHero: {
    width: LARGE_TILE_WIDTH,
  },
  tileLarge: {
    width: SMALL_TILE_WIDTH - (GAP / 2),
  },
  tileMedium: {
    width: SMALL_TILE_WIDTH - (GAP / 2),
  },
  tileSmall: {
    width: SMALL_TILE_WIDTH - (GAP / 2),
  },
  imageBackground: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  image: {
    borderRadius: 16,
  },
  gradient: {
    flex: 1,
    justifyContent: 'space-between',
    padding: 12,
  },
  orderBadge: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  orderBadgeHero: {
    backgroundColor: '#D4AF37',
  },
  orderText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#3A2A1E',
  },
  contentContainer: {
    alignItems: 'flex-start',
  },
  name: {
    fontSize: 15,
    fontWeight: '600',
    color: '#FFFFFF',
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
    lineHeight: 20,
  },
  nameLarge: {
    fontSize: 18,
    fontWeight: '700',
    lineHeight: 24,
  },
  nameKannada: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.85)',
    marginTop: 2,
  },
  timelineContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  timeline: {
    fontSize: 11,
    color: '#D4AF37',
    marginLeft: 4,
    fontWeight: '500',
  },
  goldenBorderOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderWidth: 2,
    borderColor: '#D4AF37',
    borderRadius: 16,
  },
  arrowContainer: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  arrowContainerLarge: {
    width: 28,
    height: 28,
    borderRadius: 14,
  },
  bottomSpacer: {
    height: 20,
  },
});

export default ParamparaGrid;
