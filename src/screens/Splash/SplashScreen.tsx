import type { RootScreenProps } from '@/navigation/types';

import React, { useEffect, useMemo } from 'react';
import { Dimensions, Image, Platform, StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  interpolate,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSequence,
  withTiming,
  type SharedValue,
} from 'react-native-reanimated';
import Svg, { Defs, LinearGradient as SvgLinearGradient, Stop, Circle as SvgCircle } from 'react-native-svg';

import { Paths } from '@/navigation/paths';

const { height: SCREEN_HEIGHT, width: SCREEN_WIDTH } = Dimensions.get('window');

// Premium Divine color palette - White and Gold
const COLORS = {
  background: '#FFFFFF',
  // Divine Gold shades
  gold: '#D4AF37',
  goldLight: '#F4D03F',
  goldMedium: '#E8B923',
  goldDark: '#C9A227',
  goldDeep: '#996515',
  // Warm divine glow
  divineGlow: 'rgba(212, 175, 55, 0.25)',
  // Text colors
  textPrimary: '#1A1A1A',
  textGold: '#B8860B',
  white: '#FFFFFF',
  black: '#000000',
  // Subtle outer ring
  outerRingColor: 'rgba(212, 175, 55, 0.15)',
};

// Sanskrit title
const SANSKRIT_TITLE = 'पालयाच्युत';

// Circle sizes - adjusted for proper circular layout
const OUTER_CIRCLE_SIZE = SCREEN_WIDTH * 0.82;
const CENTER_IMAGE_SIZE = 120; // Bigger center image

// Profile images configuration - 10 profiles in proper circle
const PROFILE_COUNT = 10;
const PROFILE_SIZE = 70; // Uniform tile size
// Expansion radius - distance from center to profile tiles
const EXPANSION_RADIUS = CENTER_IMAGE_SIZE + PROFILE_SIZE * 0.65;

// Profile positions - 10 tiles evenly distributed in a circle
// Each tile is 36 degrees apart (360/10 = 36)
const getProfileAngle = (index: number): number => {
  // Start from top (-90 degrees) and go clockwise
  const startAngle = -Math.PI / 2;
  const angleStep = (2 * Math.PI) / PROFILE_COUNT;
  return startAngle + (index * angleStep);
};

// Placeholder profile data - 10 profiles
const PROFILE_IMAGES = [
  { id: 1, source: require('../../../assets/matsya.jpeg') },
  { id: 2, source: require('../../../assets/kurma.jpeg') },
  { id: 3, source: require('../../../assets/danvantri.jpeg') },
  { id: 4, source: require('../../../assets/mohini.jpeg') },
  { id: 5, source: require('../../../assets/vamana.jpeg') },
  { id: 6, source: require('../../../assets/parashurama.jpeg') },
  { id: 7, source: require('../../../assets/rama.jpeg') },
  { id: 8, source: require('../../../assets/krishna.jpeg') },
  { id: 9, source: require('../../../assets/rukmini.jpeg') },
  { id: 10, source: require('../../../assets/kalki.jpeg') },
];

// Divine Gold Gradient Circle Component using SVG
interface GradientCircleProps {
  readonly size: number;
  readonly strokeWidth?: number;
}

function GradientCircle({ size, strokeWidth = 3 }: GradientCircleProps) {
  const radius = (size - strokeWidth) / 2;
  const center = size / 2;
  
  return (
    <Svg width={size} height={size} style={styles.gradientCircle}>
      <Defs>
        {/* Divine Gold Gradient - warm and premium */}
        <SvgLinearGradient id="divineGoldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <Stop offset="0%" stopColor={COLORS.goldLight} stopOpacity="1" />
          <Stop offset="25%" stopColor={COLORS.gold} stopOpacity="1" />
          <Stop offset="50%" stopColor={COLORS.goldMedium} stopOpacity="1" />
          <Stop offset="75%" stopColor={COLORS.goldDark} stopOpacity="1" />
          <Stop offset="100%" stopColor={COLORS.goldDeep} stopOpacity="1" />
        </SvgLinearGradient>
      </Defs>
      <SvgCircle
        cx={center}
        cy={center}
        r={radius}
        stroke="url(#divineGoldGradient)"
        strokeWidth={strokeWidth}
        fill="transparent"
      />
    </Svg>
  );
}

// Animated Profile Image Component
interface ProfileImageProps {
  readonly index: number;
  readonly source: any;
  readonly animationProgress: SharedValue<number>;
}

function AnimatedProfileImage({ index, source, animationProgress }: ProfileImageProps) {
  // Calculate angle for this profile - evenly distributed in circle
  const angle = getProfileAngle(index);
  
  const animatedStyle = useAnimatedStyle(() => {
    const progress = animationProgress.value;
    
    // Phase 2: Profiles expand outward smoothly (0.4 to 0.9)
    const expandStart = 0.4;
    const expandEnd = 0.88;
    
    // Staggered animation - each tile animates slightly after the previous
    const staggerOffset = (index / PROFILE_COUNT) * 0.06;
    const individualStart = expandStart + staggerOffset;
    const individualEnd = expandEnd + staggerOffset * 0.2;
    
    const individualProgress = interpolate(
      progress,
      [individualStart, individualEnd],
      [0, 1],
      'clamp'
    );
    
    // Smooth expansion with slight overshoot
    const easedRadius = interpolate(
      individualProgress,
      [0, 0.75, 0.92, 1],
      [0, EXPANSION_RADIUS * 0.92, EXPANSION_RADIUS * 1.02, EXPANSION_RADIUS],
      'clamp'
    );
    
    const translateX = easedRadius * Math.cos(angle);
    const translateY = easedRadius * Math.sin(angle);
    
    // Scale with smooth bounce
    const scale = interpolate(
      individualProgress, 
      [0, 0.5, 0.85, 1], 
      [0.3, 0.9, 1.02, 1], 
      'clamp'
    );
    
    // Smooth fade in
    const opacity = interpolate(individualProgress, [0, 0.2], [0, 1], 'clamp');
    
    return {
      opacity,
      transform: [
        { translateX },
        { translateY },
        { scale },
      ],
    };
  });

  return (
    <Animated.View style={[styles.profileContainer, animatedStyle]}>
      <Image source={source} style={styles.profileImage} resizeMode="cover" />
    </Animated.View>
  );
}

// Center Image with Divine Gold Ring
interface CenterImageProps {
  readonly animationProgress: SharedValue<number>;
}

function CenterImage({ animationProgress }: CenterImageProps) {
  const animatedStyle = useAnimatedStyle(() => {
    const progress = animationProgress.value;
    
    // Phase 1: Center image scales up elegantly (0 to 0.4)
    const scaleProgress = interpolate(progress, [0.05, 0.35], [0.3, 1], 'clamp');
    const opacity = interpolate(progress, [0.05, 0.25], [0, 1], 'clamp');
    
    // Subtle glow pulse effect
    const glowScale = interpolate(progress, [0.3, 0.5, 0.7], [1, 1.02, 1], 'clamp');
    
    return {
      opacity,
      transform: [{ scale: scaleProgress * glowScale }],
    };
  });

  return (
    <Animated.View style={[styles.centerImageWrapper, animatedStyle]}>
      <View style={styles.goldRingOuter}>
        <View style={styles.goldRing}>
          <Image
            source={require('../../../assets/mula.jpeg')}
            style={styles.centerImage}
            resizeMode="cover"
          />
        </View>
      </View>
    </Animated.View>
  );
}

// Logo at top center - smaller and elegant
interface TopLogoProps {
  readonly animationProgress: SharedValue<number>;
}

function TopLogo({ animationProgress }: TopLogoProps) {
  const animatedStyle = useAnimatedStyle(() => {
    const progress = animationProgress.value;
    
    // Logo appears smoothly early in animation
    const opacity = interpolate(progress, [0.08, 0.3], [0, 1], 'clamp');
    const translateY = interpolate(progress, [0.08, 0.3], [-20, 0], 'clamp');
    const scale = interpolate(progress, [0.08, 0.3], [0.8, 1], 'clamp');
    
    return {
      opacity,
      transform: [{ translateY }, { scale }],
    };
  });

  return (
    <Animated.View style={[styles.topLogoContainer, animatedStyle]}>
      <Image
        source={require('../../../assets/logo.png')}
        style={styles.topLogo}
        resizeMode="contain"
      />
    </Animated.View>
  );
}

// Sanskrit Title Component - Divine styling
interface SanskritTitleProps {
  readonly animationProgress: SharedValue<number>;
}

function SanskritTitle({ animationProgress }: SanskritTitleProps) {
  const animatedStyle = useAnimatedStyle(() => {
    const progress = animationProgress.value;
    
    // Title appears after center image establishes
    const opacity = interpolate(progress, [0.28, 0.45], [0, 1], 'clamp');
    const translateY = interpolate(progress, [0.28, 0.45], [15, 0], 'clamp');
    const scale = interpolate(progress, [0.28, 0.45], [0.9, 1], 'clamp');
    
    return {
      opacity,
      transform: [{ translateY }, { scale }],
    };
  });

  return (
    <Animated.View style={[styles.sanskritContainer, animatedStyle]}>
      <Animated.Text style={styles.sanskritText}>{SANSKRIT_TITLE}</Animated.Text>
    </Animated.View>
  );
}

// Divine Gold Gradient Circle Animation
interface AnimatedGradientCircleProps {
  readonly animationProgress: SharedValue<number>;
}

function AnimatedGradientCircle({ animationProgress }: AnimatedGradientCircleProps) {
  const animatedStyle = useAnimatedStyle(() => {
    const progress = animationProgress.value;
    
    // Circle appears with elegant expansion
    const opacity = interpolate(progress, [0.12, 0.38], [0, 1], 'clamp');
    const scale = interpolate(progress, [0.12, 0.38], [0.7, 1], 'clamp');
    
    // Subtle rotation for divine effect
    const rotate = interpolate(progress, [0, 1], [0, 15], 'clamp');
    
    return {
      opacity,
      transform: [{ scale }, { rotate: `${rotate}deg` }],
    };
  });

  return (
    <Animated.View style={[styles.gradientCircleContainer, animatedStyle]}>
      <GradientCircle size={OUTER_CIRCLE_SIZE} strokeWidth={3} />
    </Animated.View>
  );
}

// Outer divine ring with subtle gold tint
interface OuterRingProps {
  readonly animationProgress: SharedValue<number>;
}

function OuterRing({ animationProgress }: OuterRingProps) {
  const animatedStyle = useAnimatedStyle(() => {
    const progress = animationProgress.value;
    
    // Outer ring appears during profile expansion
    const opacity = interpolate(progress, [0.5, 0.75], [0, 0.6], 'clamp');
    const scale = interpolate(progress, [0.5, 0.8], [0.85, 1], 'clamp');
    
    return {
      opacity,
      transform: [{ scale }],
    };
  });

  return (
    <Animated.View style={[styles.outerRingContainer, animatedStyle]}>
      <View style={styles.outerRing} />
    </Animated.View>
  );
}

interface SplashScreenProps extends RootScreenProps<Paths.Splash> {
  onAnimationComplete?: () => void;
}

function SplashScreen({ navigation, onAnimationComplete }: Readonly<SplashScreenProps>) {
  const animationProgress = useSharedValue(0);

  const handleAnimationComplete = () => {
    onAnimationComplete?.();
  };

  useEffect(() => {
    // Premium SLOW divine animation sequence - total ~6 seconds
    animationProgress.value = withSequence(
      // Phase 1: Logo + Center image + Gold ring appear elegantly (0-0.4) - 2.5s
      withTiming(0.4, { 
        duration: 2500, 
        easing: Easing.bezier(0.25, 0.1, 0.25, 1) 
      }),
      // Phase 2: Profiles expand outward beautifully (0.4-1.0) - 3s
      withTiming(1, { 
        duration: 3000, 
        easing: Easing.bezier(0.16, 1, 0.3, 1) // Smooth expo out
      }),
      // Hold for appreciation then complete - 1.5s
      withDelay(
        1500,
        withTiming(1.1, { 
          duration: 0 
        }, () => {
          runOnJS(handleAnimationComplete)();
        })
      )
    );
  }, []);

  // Memoize profile images to prevent re-renders
  const profileElements = useMemo(() => {
    return PROFILE_IMAGES.map((profile, index) => (
      <AnimatedProfileImage
        key={profile.id}
        index={index}
        source={profile.source}
        animationProgress={animationProgress}
      />
    ));
  }, [animationProgress]);

  return (
    <View style={styles.container}>
      {/* Top Logo - smaller and elegant */}
      <TopLogo animationProgress={animationProgress} />
      
      {/* Main content centered */}
      <View style={styles.centerContent}>
        {/* Outer decorative divine ring */}
        <OuterRing animationProgress={animationProgress} />
        
        {/* Divine Gold Gradient Circle */}
        <AnimatedGradientCircle animationProgress={animationProgress} />
        
        {/* Profile images that expand outward elegantly */}
        <View style={styles.profilesWrapper}>
          {profileElements}
        </View>
        
        {/* Center Image with divine gold ring */}
        <CenterImage animationProgress={animationProgress} />
        
        {/* Sanskrit Title below center */}
        <SanskritTitle animationProgress={animationProgress} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  centerContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  topLogoContainer: {
    position: 'absolute',
    top: SCREEN_HEIGHT * 0.06,
    alignSelf: 'center',
    zIndex: 100,
  },
  topLogo: {
    width: 55,
    height: 55,
  },
  gradientCircleContainer: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
  },
  gradientCircle: {
    position: 'absolute',
  },
  outerRingContainer: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
  },
  outerRing: {
    width: OUTER_CIRCLE_SIZE + 60,
    height: OUTER_CIRCLE_SIZE + 60,
    borderRadius: (OUTER_CIRCLE_SIZE + 60) / 2,
    borderWidth: 1,
    borderColor: COLORS.outerRingColor,
  },
  profilesWrapper: {
    position: 'absolute',
    width: PROFILE_SIZE,
    height: PROFILE_SIZE,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 40,
  },
  profileContainer: {
    position: 'absolute',
    width: PROFILE_SIZE,
    height: PROFILE_SIZE,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: COLORS.white,
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 8,
    borderWidth: 3,
    borderColor: COLORS.white,
  },
  profileImage: {
    width: '100%',
    height: '100%',
  },
  centerImageWrapper: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 60,
  },
  goldRingOuter: {
    padding: 6,
    borderRadius: (CENTER_IMAGE_SIZE + 32) / 2,
    backgroundColor: COLORS.divineGlow,
  },
  goldRing: {
    width: CENTER_IMAGE_SIZE + 14,
    height: CENTER_IMAGE_SIZE + 14,
    borderRadius: (CENTER_IMAGE_SIZE + 14) / 2,
    borderWidth: 3,
    borderColor: COLORS.gold,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    shadowColor: COLORS.gold,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 25,
    elevation: 15,
  },
  centerImage: {
    width: CENTER_IMAGE_SIZE,
    height: CENTER_IMAGE_SIZE,
    borderRadius: CENTER_IMAGE_SIZE / 2,
  },
  sanskritContainer: {
    position: 'absolute',
    top: SCREEN_HEIGHT * 0.5 + CENTER_IMAGE_SIZE / 2 + 18,
    alignItems: 'center',
  },
  sanskritText: {
    fontSize: 18,
    fontWeight: '400',
    fontStyle: 'italic',
    color: COLORS.textGold,
    letterSpacing: 1.5,
    fontFamily: Platform.OS === 'ios' ? 'Kohinoor Devanagari' : 'Noto Sans Devanagari',
    textShadowColor: 'rgba(184, 134, 11, 0.2)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
});

export default SplashScreen;
