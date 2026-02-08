import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Dimensions,
  Image,
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Animated, {
  Extrapolation,
  interpolate,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import LinearGradient from 'react-native-linear-gradient';

import { AppIcon, Material } from '@/components/atoms';
import type { Guru } from '@/data/paramparaData';
import { paramparaData } from '@/data/paramparaData';
import { getGuruPhoto } from '@/data/guruImages';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
const SWIPE_THRESHOLD = SCREEN_WIDTH * 0.2;
const IMAGE_HEIGHT = SCREEN_HEIGHT * 0.55; // Fixed 55% for image

// Premium Divine color palette
const COLORS = {
  background: '#FFFEF7',
  cardBackground: '#FFFFFF',
  gold: '#D4AF37',
  goldLight: '#F4E4BC',
  goldDark: '#B8920F',
  goldGradientStart: '#F4D03F',
  goldGradientEnd: '#C9A227',
  accent: '#D4AF37',
  textPrimary: '#3A2A1E',
  textSecondary: '#6B5344',
  textMuted: '#9E9E9E',
  border: '#E8E0D0',
  white: '#FFFFFF',
  shadow: '#000000',
  overlay: 'rgba(0,0,0,0.3)',
};

interface GuruCardSliderProps {
  readonly initialGuru: Guru;
  readonly onGuruChange?: (guru: Guru) => void;
  readonly language?: 'en' | 'kn';
}

export const GuruCardSlider: React.FC<GuruCardSliderProps> = ({
  initialGuru,
  onGuruChange,
  language = 'en',
}) => {
  // Find the index of the initial guru in paramparaData
  const initialIndex = paramparaData.findIndex((g) => g.id === initialGuru.id);
  const [currentIndex, setCurrentIndex] = useState(Math.max(initialIndex, 0));
  const [currentGuru, setCurrentGuru] = useState(initialGuru);
  const [isAnimating, setIsAnimating] = useState(false);
  const scrollViewRef = useRef<ScrollView>(null);
  // Animation values
  const translateX = useSharedValue(0);

  // Reset to the selected guru when initialGuru changes (fixes navigation issue)
  useEffect(() => {
    const newIndex = paramparaData.findIndex((g) => g.id === initialGuru.id);
    if (newIndex !== -1 && newIndex !== currentIndex) {
      setCurrentIndex(newIndex);
      setCurrentGuru(initialGuru);
      translateX.value = 0;
      scrollViewRef.current?.scrollTo({ y: 0, animated: false });
    }
  }, [initialGuru.id]);

  // Reset scroll position to top
  const resetScrollPosition = useCallback(() => {
    scrollViewRef.current?.scrollTo({ y: 0, animated: false });
  }, []);

  // Navigate to specific guru - slide animation with instant content
  const navigateToGuru = useCallback(
    (direction: 'next' | 'prev') => {
      if (isAnimating) return;

      const newIndex =
        direction === 'next'
          ? Math.min(currentIndex + 1, paramparaData.length - 1)
          : Math.max(currentIndex - 1, 0);

      if (newIndex === currentIndex) return;

      setIsAnimating(true);

      // Reset info section position and scroll when changing guru
      resetScrollPosition();

      // Slide OUT in the swipe direction (visible movement)
      const slideOutX = direction === 'next' ? -SCREEN_WIDTH * 0.5 : SCREEN_WIDTH * 0.5;
      
      translateX.value = withTiming(slideOutX, { duration: 120 }, () => {
        // Update content while off-screen
        runOnJS(setCurrentIndex)(newIndex);
        runOnJS(setCurrentGuru)(paramparaData[newIndex]);
        if (onGuruChange) {
          runOnJS(onGuruChange)(paramparaData[newIndex]);
        }

        // Jump to opposite side and slide IN
        translateX.value = direction === 'next' ? SCREEN_WIDTH * 0.5 : -SCREEN_WIDTH * 0.5;
        
        translateX.value = withTiming(0, { duration: 150 }, () => {
          runOnJS(setIsAnimating)(false);
        });
      });
    },
    [currentIndex, isAnimating, onGuruChange, translateX, resetScrollPosition]
  );

  // Handle navigation
  const handleNext = () => {
    if (currentIndex < paramparaData.length - 1) {
      navigateToGuru('next');
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      navigateToGuru('prev');
    }
  };

  // Navigate to specific index (for guru/shishya clicks)
  const navigateToIndex = (targetIndex: number) => {
    if (isAnimating || targetIndex === currentIndex) return;
    if (targetIndex < 0 || targetIndex >= paramparaData.length) return;

    setIsAnimating(true);
    const direction = targetIndex > currentIndex ? 'next' : 'prev';
    const slideOutX = direction === 'next' ? -SCREEN_WIDTH * 0.5 : SCREEN_WIDTH * 0.5;

    // Reset info section position and scroll when changing guru
    resetScrollPosition();

    translateX.value = withTiming(slideOutX, { duration: 120 }, () => {
      runOnJS(setCurrentIndex)(targetIndex);
      runOnJS(setCurrentGuru)(paramparaData[targetIndex]);
      if (onGuruChange) {
        runOnJS(onGuruChange)(paramparaData[targetIndex]);
      }
      translateX.value = direction === 'next' ? SCREEN_WIDTH * 0.5 : -SCREEN_WIDTH * 0.5;
      translateX.value = withTiming(0, { duration: 150 }, () => {
        runOnJS(setIsAnimating)(false);
      });
    });
  };

  // Swipe gesture - only activates on horizontal movement in image area
  const panGesture = Gesture.Pan()
    .activeOffsetX([-30, 30]) // Only activate after 30px horizontal movement
    .failOffsetY([-5, 5]) // Fail quickly if vertical movement detected
    .onUpdate((event) => {
      if (!isAnimating) {
        translateX.value = event.translationX * 0.5;
      }
    })
    .onEnd((event) => {
      if (isAnimating) {
        translateX.value = withSpring(0);
        return;
      }

      if (event.translationX < -SWIPE_THRESHOLD && currentIndex < paramparaData.length - 1) {
        runOnJS(handleNext)();
      } else if (event.translationX > SWIPE_THRESHOLD && currentIndex > 0) {
        runOnJS(handlePrev)();
      } else {
        translateX.value = withSpring(0, { damping: 15 });
      }
    });

  // Current page animated style - simple slide with subtle rotation
  const currentPageStyle = useAnimatedStyle(() => {
    const rotateY = interpolate(
      translateX.value,
      [-SCREEN_WIDTH / 2, 0, SCREEN_WIDTH / 2],
      [-8, 0, 8],
      Extrapolation.CLAMP
    );

    const scale = interpolate(
      Math.abs(translateX.value),
      [0, SCREEN_WIDTH / 2],
      [1, 0.95],
      Extrapolation.CLAMP
    );

    return {
      transform: [
        { perspective: 1200 },
        { translateX: translateX.value },
        { rotateY: `${rotateY}deg` },
        { scale },
      ],
    };
  });

  // Open map for vrindavana location
  const openMap = () => {
    if (currentGuru.vrindavanaLocation?.latitude && currentGuru.vrindavanaLocation?.longitude) {
      const url = `https://www.google.com/maps/search/?api=1&query=${currentGuru.vrindavanaLocation.latitude},${currentGuru.vrindavanaLocation.longitude}`;
      Linking.openURL(url);
    }
  };

  const canGoNext = currentIndex < paramparaData.length - 1;
  const canGoPrev = currentIndex > 0;

  // Animated style for image section (fixed height)
  const imageSectionStyle = useAnimatedStyle(() => ({
    height: IMAGE_HEIGHT,
  }));

  // Render image section only (for swipe gesture)
  const renderImageSection = (guru: Guru) => {
    const guruPhoto = getGuruPhoto(guru.id);
    
    return (
      <Animated.View style={[styles.imageSection, imageSectionStyle]}>
        {guruPhoto ? (
          <Image
            source={guruPhoto}
            style={styles.guruPhoto}
            resizeMode="cover"
          />
        ) : (
          <LinearGradient
            colors={[COLORS.goldGradientStart, COLORS.goldGradientEnd]}
            style={styles.photoPlaceholder}
          >
            <Material name="hands-pray" size={80} color={COLORS.white} />
          </LinearGradient>
        )}

        {/* Gradient overlay at bottom of image */}
        <LinearGradient
          colors={['transparent', 'rgba(0,0,0,0.4)']}
          style={styles.imageOverlay}
        />

        {/* Peetha Badge */}
        <View style={styles.peethaBadge}>
          <Text style={styles.peethaBadgeText}>
            #{guru.peethaNumber ?? guru.id}
          </Text>
        </View>

        {/* Name on Image */}
        <View style={styles.nameOnImage}>
          <Text style={styles.guruNameOverlay}>
            {language === 'kn' && guru.nameKannada ? guru.nameKannada : guru.name}
          </Text>
          {Boolean((language === 'kn' && guru.name) || (language === 'en' && guru.nameKannada)) && (
            <Text style={styles.guruNameKannadaOverlay}>
              {language === 'kn' ? guru.name : guru.nameKannada}
            </Text>
          )}
        </View>
      </Animated.View>
    );
  };

  // Render info section (content only, no scroll - parent scrolls)
  const renderInfoSection = (guru: Guru) => {
    const guruAsramaGuru = guru.asramaGuru
      ? paramparaData.find((g) => g.id === guru.asramaGuru)
      : null;
    const guruAsramaShishya = guru.asramaShishya
      ? paramparaData.find((g) => g.id === guru.asramaShishya)
      : null;
    
    // Special case: Vishnutirtha (id=1) was ordained by Madhwacharya
    const isMadhwacharyaGuru = guru.id === 1 && !guru.asramaGuru;
    const guruDisplayName = isMadhwacharyaGuru ? 'Sri Madhwacharya' : (guruAsramaGuru?.name || '—');

    return (
      <View style={styles.infoSection}>
        {/* Peetha Timeline */}
        {(guru.peethaFrom || guru.peethaTo) && (
          <View style={styles.timelineContainer}>
            <AppIcon name="calendar" size={18} color={COLORS.gold} />
            <Text style={styles.timelineText}>
              {language === 'kn' ? 'ಪೀಠಾಧಿಕಾರ' : 'Peetha'}: {guru.peethaFrom || '?'} - {guru.peethaTo || (language === 'kn' ? 'ಪ್ರಸ್ತುತ' : 'Present')}
            </Text>
          </View>
        )}

        {/* Divider */}
        <View style={styles.divider} />

        {/* Lineage Links */}
        <View style={styles.lineageRow}>
          <Pressable 
            style={styles.lineageItem}
            onPress={() => {
              if (guruAsramaGuru) {
                const idx = paramparaData.findIndex((g) => g.id === guruAsramaGuru.id);
                if (idx >= 0) navigateToIndex(idx);
              }
            }}
            disabled={!guruAsramaGuru && !isMadhwacharyaGuru}
          >
            <AppIcon name="arrow-up-circle" size={22} color={COLORS.gold} />
            <Text style={styles.lineageLabel}>{language === 'kn' ? 'ಗುರು' : 'GURU'}</Text>
            <Text style={[styles.lineageName, (guruAsramaGuru || isMadhwacharyaGuru) && styles.lineageNameClickable]} numberOfLines={1}>
              {guruDisplayName}
            </Text>
          </Pressable>
          <View style={styles.lineageDivider} />
          <Pressable 
            style={styles.lineageItem}
            onPress={() => {
              if (guruAsramaShishya) {
                const idx = paramparaData.findIndex((g) => g.id === guruAsramaShishya.id);
                if (idx >= 0) navigateToIndex(idx);
              }
            }}
            disabled={!guruAsramaShishya}
          >
            <AppIcon name="arrow-down-circle" size={22} color={COLORS.gold} />
            <Text style={styles.lineageLabel}>{language === 'kn' ? 'ಶಿಷ್ಯ' : 'SHISHYA'}</Text>
            <Text style={[styles.lineageName, guruAsramaShishya && styles.lineageNameClickable]} numberOfLines={1}>
              {guruAsramaShishya?.name || '—'}
            </Text>
          </Pressable>
        </View>

        {/* Details Grid */}
        {guru.poorvashramaName && (
          <View style={styles.detailItem}>
            <Text style={styles.detailLabel}>{language === 'kn' ? 'ಪೂರ್ವಾಶ್ರಮ ನಾಮ' : 'POORVASHRAMA NAME'}</Text>
            <Text style={styles.detailValue}>{guru.poorvashramaName}</Text>
          </View>
        )}

        {guru.aradhana && (
          <View style={styles.detailItem}>
            <Text style={styles.detailLabel}>{language === 'kn' ? 'ಆರಾಧನೆ' : 'AARADHANE'}</Text>
            <Text style={styles.detailValue}>{language === 'kn' && guru.aradhanaKannada ? guru.aradhanaKannada : guru.aradhana}</Text>
            {Boolean((language === 'kn' && guru.aradhana) || (language === 'en' && guru.aradhanaKannada)) && (
              <Text style={styles.detailValueKannada}>
                {language === 'kn' ? guru.aradhana : guru.aradhanaKannada}
              </Text>
            )}
          </View>
        )}

        {/* Key Works */}
        {guru.keyWorks && guru.keyWorks.length > 0 && (
          <View style={styles.worksContainer}>
            <Text style={styles.sectionTitle}>{language === 'kn' ? 'ಪ್ರಮುಖ ಕೃತಿಗಳು' : 'Key Works'}</Text>
            {guru.keyWorks.map((work, idx) => (
              <View key={`${work}-${idx}`} style={styles.workItem}>
                <View style={styles.workBullet} />
                <Text style={styles.workText}>{work}</Text>
              </View>
            ))}
          </View>
        )}

        {/* Description */}
        {guru.description && (
          <View style={styles.descriptionContainer}>
            <Text style={styles.sectionTitle}>{language === 'kn' ? 'ಪರಿಚಯ' : 'About'}</Text>
            <Text style={styles.descriptionText}>
              {(language === 'kn' && (guru as any).descriptionKannada) || guru.description}
            </Text>
          </View>
        )}

        {/* Vrindavana Location */}
        {guru.vrindavanaLocation && (
          <View style={styles.locationContainer}>
            <Text style={styles.sectionTitle}>{language === 'kn' ? 'ವೃಂದಾವನ' : 'Vrindavana'}</Text>
            <Text style={styles.locationName}>
              {guru.vrindavanaLocation.name}
            </Text>
            {guru.vrindavanaLocation.latitude && (
              <Pressable style={styles.mapButton} onPress={openMap}>
                <AppIcon name="map-pin" size={18} color={COLORS.white} />
                <Text style={styles.mapButtonText}>{language === 'kn' ? 'ನಕ್ಷೆಯಲ್ಲಿ ನೋಡಿ' : 'View on Map'}</Text>
              </Pressable>
            )}
          </View>
        )}

        {/* Bottom padding for scroll */}
        <View style={styles.bottomPadding} />
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.pageContainer}>
        {/* Current Page with image and info */}
        <Animated.View style={[styles.page, currentPageStyle]}>
          <ScrollView
            ref={scrollViewRef}
            style={styles.mainScroll}
            contentContainerStyle={styles.mainScrollContent}
            showsVerticalScrollIndicator={true}
            bounces={true}
            scrollEventThrottle={16}
          >
            {/* Image Section - Wrapped in GestureDetector for swipe */}
            <GestureDetector gesture={panGesture}>
              {renderImageSection(currentGuru)}
            </GestureDetector>

            {/* Info Section */}
            {renderInfoSection(currentGuru)}
          </ScrollView>
        </Animated.View>

        {/* Navigation Arrows - Fixed Position */}
        <View style={[styles.navButton, styles.navButtonLeft, !canGoPrev && styles.navButtonDisabled]}>
          <Pressable
            style={styles.navButtonInner}
            onPress={handlePrev}
            disabled={!canGoPrev || isAnimating}
          >
            <AppIcon
              name="chevron-left"
              size={24}
              color={canGoPrev ? COLORS.white : 'rgba(255,255,255,0.4)'}
            />
          </Pressable>
        </View>

        <View style={[styles.navButton, styles.navButtonRight, !canGoNext && styles.navButtonDisabled]}>
          <Pressable
            style={styles.navButtonInner}
            onPress={handleNext}
            disabled={!canGoNext || isAnimating}
          >
            <AppIcon
              name="chevron-right"
              size={24}
              color={canGoNext ? COLORS.white : 'rgba(255,255,255,0.4)'}
            />
          </Pressable>
        </View>
      </View>

      {/* Progress Indicator */}
      <View style={styles.progressContainer}>
        <Text style={styles.progressText}>
          {currentIndex + 1} / {paramparaData.length}
        </Text>
        <View style={styles.progressBar}>
          <Animated.View
            style={[
              styles.progressFill,
              { width: `${((currentIndex + 1) / paramparaData.length) * 100}%` },
            ]}
          />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  pageContainer: {
    flex: 1,
    position: 'relative',
  },
  page: {
    flex: 1,
    backgroundColor: COLORS.cardBackground,
    borderRadius: 0,
    overflow: 'hidden',
  },
  pageContent: {
    flex: 1,
  },
  // Image Section - Animated height (no fixed height here, controlled by animated style)
  imageSection: {
    backgroundColor: COLORS.goldLight,
    position: 'relative',
    overflow: 'hidden',
  },
  guruPhoto: {
    width: '100%',
    height: '100%',
  },
  photoPlaceholder: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 100,
  },
  peethaBadge: {
    position: 'absolute',
    top: 16,
    right: 16,
    backgroundColor: COLORS.gold,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  peethaBadgeText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '700',
  },
  nameOnImage: {
    position: 'absolute',
    bottom: 44,
    left: 20,
    right: 20,
  },
  guruNameOverlay: {
    fontSize: 28,
    fontWeight: '800',
    color: COLORS.white,
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  guruNameKannadaOverlay: {
    fontSize: 18,
    color: COLORS.white,
    marginTop: 4,
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
  // Main scroll for entire page
  mainScroll: {
    flex: 1,
  },
  mainScrollContent: {
    flexGrow: 1,
  },
  // Info Section - Content container
  infoSection: {
    backgroundColor: COLORS.cardBackground,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    marginTop: -24,
    paddingTop: 20,
    paddingHorizontal: 20,
    paddingBottom: 40,
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: -6 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 12,
    minHeight: SCREEN_HEIGHT * 0.5,
  },
  timelineContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12,
    backgroundColor: COLORS.goldLight,
    borderRadius: 12,
    marginBottom: 16,
  },
  timelineText: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 12,
  },
  lineageRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  lineageItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 12,
  },
  lineageDivider: {
    width: 1,
    height: 60,
    backgroundColor: COLORS.border,
  },
  lineageLabel: {
    fontSize: 11,
    color: COLORS.textMuted,
    letterSpacing: 1,
    marginTop: 6,
  },
  lineageName: {
    fontSize: 14,
    color: COLORS.textSecondary,
    fontWeight: '700',
    textAlign: 'center',
    marginTop: 4,
    paddingHorizontal: 8,
  },
  lineageNameClickable: {
    color: COLORS.gold,
    textDecorationLine: 'underline',
  },
  detailItem: {
    marginBottom: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  detailLabel: {
    fontSize: 11,
    color: COLORS.textMuted,
    letterSpacing: 1,
    marginBottom: 4,
  },
  detailValue: {
    fontSize: 18,
    color: COLORS.textPrimary,
    fontWeight: '600',
  },
  detailValueKannada: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginTop: 4,
  },
  worksContainer: {
    marginVertical: 12,
    padding: 16,
    backgroundColor: COLORS.goldLight,
    borderRadius: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 12,
  },
  workItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  workBullet: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.gold,
    marginRight: 12,
    marginTop: 6,
  },
  workText: {
    flex: 1,
    fontSize: 14,
    color: COLORS.textSecondary,
    lineHeight: 22,
  },
  descriptionContainer: {
    marginVertical: 12,
  },
  descriptionText: {
    fontSize: 15,
    color: COLORS.textSecondary,
    lineHeight: 24,
  },
  locationContainer: {
    marginVertical: 12,
    padding: 16,
    backgroundColor: '#FFF9E8',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  locationName: {
    fontSize: 16,
    color: COLORS.textPrimary,
    fontWeight: '600',
    marginBottom: 8,
  },
  mapButton: {
    marginTop: 8,
    backgroundColor: COLORS.goldDark,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    alignSelf: 'flex-start',
  },
  mapButtonText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: '700',
  },
  bottomPadding: {
    height: 40,
  },
  // Navigation Buttons - Smaller with dark tint for visibility
  navButton: {
    position: 'absolute',
    top: IMAGE_HEIGHT - 22, // Position at bottom of image section
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 4,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    zIndex: 100,
  },
  navButtonInner: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  navButtonLeft: {
    left: 12,
  },
  navButtonRight: {
    right: 12,
  },
  navButtonDisabled: {
    opacity: 0.3,
  },
  // Progress
  progressContainer: {
    paddingHorizontal: 24,
    paddingVertical: 16,
    alignItems: 'center',
    backgroundColor: COLORS.background,
  },
  progressText: {
    fontSize: 14,
    color: COLORS.textSecondary,
    fontWeight: '600',
    marginBottom: 10,
  },
  progressBar: {
    width: '70%',
    height: 6,
    backgroundColor: COLORS.border,
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: COLORS.gold,
    borderRadius: 3,
  },
});

export default GuruCardSlider;
