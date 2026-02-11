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

const { height: SCREEN_HEIGHT, width: SCREEN_WIDTH } = Dimensions.get('window');

// Premium Divine color palette - White and Gold
const COLORS = {
  background: '#FFFEF7',
  // Divine Gold shades
  gold: '#D4AF37',
  goldLight: '#F4D03F',
  goldMedium: '#E8B923',
  goldDark: '#C9A227',
  goldDeep: '#996515',
  // Warm divine glow
  divineGlow: 'rgba(212, 175, 55, 0.3)',
  divineGlowLight: 'rgba(212, 175, 55, 0.1)',
  // Text colors
  textPrimary: '#1A1A1A',
  textGold: '#B8860B',
  white: '#FFFFFF',
  black: '#000000',
  // Subtle outer ring
  outerRingColor: 'rgba(212, 175, 55, 0.2)',
  innerRingColor: 'rgba(212, 175, 55, 0.35)',
};

// Sanskrit title
const SANSKRIT_TITLE = 'पालयाच्युत';
const MATHA_NAME = 'श्री सोदे मठ';

// Circle sizes - adjusted for proper circular layout
const OUTER_CIRCLE_SIZE = SCREEN_WIDTH * 0.85;
const CENTER_IMAGE_SIZE = 110;

// Profile images configuration - 10 profiles in proper circle
const PROFILE_COUNT = 10;
const PROFILE_SIZE = 62;
// Expansion radius - distance from center to profile tiles
const EXPANSION_RADIUS = CENTER_IMAGE_SIZE + PROFILE_SIZE * 0.7;

// Profile positions - 10 tiles evenly distributed in a circle
const getProfileAngle = (index: number): number => {
  const startAngle = -Math.PI / 2;
  const angleStep = (2 * Math.PI) / PROFILE_COUNT;
  return startAngle + (index * angleStep);
};

// Avatar images - Dashavatar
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

// Animated Profile Image Component with orbital rotation
interface ProfileImageProps {
  readonly index: number;
  readonly source: any;
  readonly animationProgress: SharedValue<number>;
}

function AnimatedProfileImage({ index, source, animationProgress }: ProfileImageProps) {
  const baseAngle = getProfileAngle(index);
  
  const animatedStyle = useAnimatedStyle(() => {
    const progress = animationProgress.value;
    
    // === PHASE 1: Expand outward (0.2 - 0.45) ===
    const expandStart = 0.2;
    const expandEnd = 0.45;
    const staggerOffset = (index / PROFILE_COUNT) * 0.04;
    const individualExpandStart = expandStart + staggerOffset;
    const individualExpandEnd = expandEnd + staggerOffset * 0.3;
    
    const expandProgress = interpolate(
      progress,
      [individualExpandStart, individualExpandEnd],
      [0, 1],
      'clamp'
    );
    
    // === PHASE 2: Orbital rotation clockwise (0.45 - 0.65) ===
    const orbitClockwiseStart = 0.45;
    const orbitClockwiseEnd = 0.65;
    const orbitClockwiseProgress = interpolate(
      progress,
      [orbitClockwiseStart, orbitClockwiseEnd],
      [0, 1],
      'clamp'
    );
    // Rotate 120 degrees clockwise (one third of circle)
    const orbitClockwiseAngle = orbitClockwiseProgress * (2 * Math.PI / 3);
    
    // === PHASE 3: Orbital rotation counter-clockwise back (0.65 - 0.85) ===
    const orbitCounterStart = 0.65;
    const orbitCounterEnd = 0.85;
    const orbitCounterProgress = interpolate(
      progress,
      [orbitCounterStart, orbitCounterEnd],
      [0, 1],
      'clamp'
    );
    // Rotate back 120 degrees counter-clockwise
    const orbitCounterAngle = orbitCounterProgress * (-2 * Math.PI / 3);
    
    // === PHASE 4: Collapse back to center (0.85 - 1.0) ===
    const collapseStart = 0.85;
    const collapseEnd = 1.0;
    const collapseProgress = interpolate(
      progress,
      [collapseStart, collapseEnd],
      [0, 1],
      'clamp'
    );
    
    // Calculate current orbital offset
    const totalOrbitAngle = orbitClockwiseAngle + orbitCounterAngle;
    const currentAngle = baseAngle + totalOrbitAngle;
    
    // Expansion radius with collapse
    const expandedRadius = interpolate(
      expandProgress,
      [0, 0.7, 0.9, 1],
      [0, EXPANSION_RADIUS * 0.9, EXPANSION_RADIUS * 1.03, EXPANSION_RADIUS],
      'clamp'
    );
    
    // Collapse radius
    const collapseRadius = interpolate(
      collapseProgress,
      [0, 0.3, 1],
      [EXPANSION_RADIUS, EXPANSION_RADIUS * 0.5, 0],
      'clamp'
    );
    
    // Final radius - use expanded during phases 1-3, collapse during phase 4
    const finalRadius = collapseProgress > 0 ? collapseRadius : expandedRadius;
    
    const translateX = finalRadius * Math.cos(currentAngle);
    const translateY = finalRadius * Math.sin(currentAngle);
    
    // Scale animation
    const expandScale = interpolate(
      expandProgress, 
      [0, 0.4, 0.8, 1], 
      [0.2, 0.85, 1.05, 1], 
      'clamp'
    );
    const collapseScale = interpolate(
      collapseProgress,
      [0, 0.5, 1],
      [1, 0.6, 0],
      'clamp'
    );
    const scale = collapseProgress > 0 ? collapseScale : expandScale;
    
    // Opacity
    const expandOpacity = interpolate(expandProgress, [0, 0.15], [0, 1], 'clamp');
    const collapseOpacity = interpolate(collapseProgress, [0, 0.8, 1], [1, 0.5, 0], 'clamp');
    const opacity = collapseProgress > 0 ? collapseOpacity : expandOpacity;
    
    // Self rotation (spin) during expand
    const selfRotation = interpolate(
      expandProgress,
      [0, 1],
      [360, 0],
      'clamp'
    );
    
    // Additional spin during orbit
    const orbitSpin = interpolate(
      progress,
      [orbitClockwiseStart, orbitClockwiseEnd],
      [0, 90],
      'clamp'
    ) + interpolate(
      progress,
      [orbitCounterStart, orbitCounterEnd],
      [0, -90],
      'clamp'
    );
    
    // Collapse spin
    const collapseSpin = interpolate(
      collapseProgress,
      [0, 1],
      [0, -360],
      'clamp'
    );
    
    const totalRotation = selfRotation + orbitSpin + collapseSpin;
    
    return {
      opacity,
      transform: [
        { translateX },
        { translateY },
        { scale },
        { rotate: `${totalRotation}deg` },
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
    
    // Appear elegantly
    const scaleProgress = interpolate(progress, [0.02, 0.22], [0.3, 1], 'clamp');
    const opacity = interpolate(progress, [0.02, 0.15], [0, 1], 'clamp');
    
    // Breathing pulse effect during orbit phase
    const breathe = interpolate(
      progress, 
      [0.45, 0.55, 0.65, 0.75, 0.85], 
      [1, 1.04, 1, 1.03, 1], 
      'clamp'
    );
    
    // Slight glow increase during collapse
    const collapseGlow = interpolate(progress, [0.85, 1], [1, 1.1], 'clamp');
    
    return {
      opacity,
      transform: [{ scale: scaleProgress * breathe * collapseGlow }],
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

// Logo at top center
interface TopLogoProps {
  readonly animationProgress: SharedValue<number>;
}

function TopLogo({ animationProgress }: TopLogoProps) {
  const animatedStyle = useAnimatedStyle(() => {
    const progress = animationProgress.value;
    
    const opacity = interpolate(progress, [0.05, 0.2], [0, 1], 'clamp');
    const translateY = interpolate(progress, [0.05, 0.2], [-25, 0], 'clamp');
    const scale = interpolate(progress, [0.05, 0.2], [0.7, 1], 'clamp');
    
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

// Sanskrit Title Component
interface SanskritTitleProps {
  readonly animationProgress: SharedValue<number>;
}

function SanskritTitle({ animationProgress }: SanskritTitleProps) {
  const animatedStyle = useAnimatedStyle(() => {
    const progress = animationProgress.value;
    
    const opacity = interpolate(progress, [0.2, 0.35], [0, 1], 'clamp');
    const translateY = interpolate(progress, [0.2, 0.35], [20, 0], 'clamp');
    const scale = interpolate(progress, [0.2, 0.35], [0.85, 1], 'clamp');
    
    return {
      opacity,
      transform: [{ translateY }, { scale }],
    };
  });

  return (
    <Animated.View style={[styles.sanskritContainer, animatedStyle]}>
      <Animated.Text style={styles.mathaText}>{MATHA_NAME}</Animated.Text>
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
    
    const opacity = interpolate(progress, [0.08, 0.3], [0, 1], 'clamp');
    const scale = interpolate(progress, [0.08, 0.3], [0.6, 1], 'clamp');
    
    // Continuous rotation with varying speed
    const rotate = interpolate(progress, [0.08, 0.5, 1], [0, 180, 360], 'clamp');
    
    return {
      opacity,
      transform: [{ scale }, { rotate: `${rotate}deg` }],
    };
  });

  return (
    <Animated.View style={[styles.gradientCircleContainer, animatedStyle]}>
      <GradientCircle size={OUTER_CIRCLE_SIZE} strokeWidth={2.5} />
    </Animated.View>
  );
}

// Inner decorative circle
function InnerRing({ animationProgress }: { animationProgress: SharedValue<number> }) {
  const animatedStyle = useAnimatedStyle(() => {
    const progress = animationProgress.value;
    
    const opacity = interpolate(progress, [0.15, 0.35], [0, 0.6], 'clamp');
    const scale = interpolate(progress, [0.15, 0.35], [0.5, 1], 'clamp');
    
    // Counter-rotate
    const rotate = interpolate(progress, [0.15, 0.6, 1], [0, -120, -240], 'clamp');
    
    return {
      opacity,
      transform: [{ scale }, { rotate: `${rotate}deg` }],
    };
  });

  return (
    <Animated.View style={[styles.innerRingContainer, animatedStyle]}>
      <View style={styles.innerRing} />
    </Animated.View>
  );
}

// Outer decorative ring
function OuterRing({ animationProgress }: { animationProgress: SharedValue<number> }) {
  const animatedStyle = useAnimatedStyle(() => {
    const progress = animationProgress.value;
    
    const opacity = interpolate(progress, [0.35, 0.55], [0, 0.4], 'clamp');
    const scale = interpolate(progress, [0.35, 0.55], [0.8, 1], 'clamp');
    
    // Slow rotation
    const rotate = interpolate(progress, [0.35, 1], [0, 90], 'clamp');
    
    return {
      opacity,
      transform: [{ scale }, { rotate: `${rotate}deg` }],
    };
  });

  return (
    <Animated.View style={[styles.outerRingContainer, animatedStyle]}>
      <View style={styles.outerRing} />
    </Animated.View>
  );
}

// Particle/sparkle effects (decorative dots)
function Particles({ animationProgress }: { animationProgress: SharedValue<number> }) {
  const particles = useMemo(() => {
    const count = 12;
    return Array.from({ length: count }, (_, i) => {
      const angle = (i / count) * 2 * Math.PI - Math.PI / 2;
      const radius = OUTER_CIRCLE_SIZE / 2 + 10;
      return {
        id: i,
        x: Math.cos(angle) * radius,
        y: Math.sin(angle) * radius,
        delay: i * 0.02,
      };
    });
  }, []);

  return (
    <>
      {particles.map((particle) => (
        <AnimatedParticle
          key={particle.id}
          x={particle.x}
          y={particle.y}
          delay={particle.delay}
          animationProgress={animationProgress}
        />
      ))}
    </>
  );
}

function AnimatedParticle({ 
  x, y, delay, animationProgress 
}: { 
  x: number; y: number; delay: number; animationProgress: SharedValue<number> 
}) {
  const animatedStyle = useAnimatedStyle(() => {
    const progress = animationProgress.value;
    
    const opacity = interpolate(
      progress,
      [0.4 + delay, 0.5 + delay, 0.7, 0.85],
      [0, 0.8, 0.8, 0],
      'clamp'
    );
    
    const scale = interpolate(
      progress,
      [0.4 + delay, 0.5 + delay, 0.6],
      [0, 1, 1.2],
      'clamp'
    );
    
    return {
      opacity,
      transform: [
        { translateX: x },
        { translateY: y },
        { scale },
      ],
    };
  });

  return <Animated.View style={[styles.particle, animatedStyle]} />;
}

interface SplashScreenProps extends RootScreenProps<'splash'> {
  onAnimationComplete?: () => void;
}

function SplashScreen({ navigation, onAnimationComplete }: Readonly<SplashScreenProps>) {
  const animationProgress = useSharedValue(0);

  const handleAnimationComplete = () => {
    onAnimationComplete?.();
  };

  useEffect(() => {
    // Divine animation sequence - total ~8 seconds
    animationProgress.value = withSequence(
      // Phase 1: Logo + Center image appear (0-0.2) - 1.5s
      withTiming(0.2, { 
        duration: 1500, 
        easing: Easing.bezier(0.25, 0.1, 0.25, 1) 
      }),
      // Phase 2: Tiles expand outward with spin (0.2-0.45) - 1.8s
      withTiming(0.45, { 
        duration: 1800, 
        easing: Easing.bezier(0.16, 1, 0.3, 1)
      }),
      // Phase 3: Orbital rotation clockwise (0.45-0.65) - 1.5s
      withTiming(0.65, { 
        duration: 1500, 
        easing: Easing.bezier(0.4, 0, 0.2, 1)
      }),
      // Phase 4: Orbital rotation counter-clockwise (0.65-0.85) - 1.5s
      withTiming(0.85, { 
        duration: 1500, 
        easing: Easing.bezier(0.4, 0, 0.2, 1)
      }),
      // Phase 5: Collapse back to center (0.85-1.0) - 1.2s
      withTiming(1, { 
        duration: 1200, 
        easing: Easing.bezier(0.6, 0, 0.4, 1)
      }),
      // Hold then complete
      withDelay(
        500,
        withTiming(1.1, { duration: 0 }, () => {
          runOnJS(handleAnimationComplete)();
        })
      )
    );
  }, []);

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
      {/* Top Logo */}
      <TopLogo animationProgress={animationProgress} />
      
      {/* Main content centered */}
      <View style={styles.centerContent}>
        {/* Outer decorative ring */}
        <OuterRing animationProgress={animationProgress} />
        
        {/* Divine Gold Gradient Circle */}
        <AnimatedGradientCircle animationProgress={animationProgress} />
        
        {/* Inner decorative ring */}
        <InnerRing animationProgress={animationProgress} />
        
        {/* Sparkle particles */}
        <Particles animationProgress={animationProgress} />
        
        {/* Profile images wrapper */}
        <View style={styles.profilesWrapper}>
          {profileElements}
        </View>
        
        {/* Center Image */}
        <CenterImage animationProgress={animationProgress} />
        
        {/* Sanskrit Titles */}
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
    width: 60,
    height: 60,
  },
  gradientCircleContainer: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
  },
  gradientCircle: {
    position: 'absolute',
  },
  innerRingContainer: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
  },
  innerRing: {
    width: OUTER_CIRCLE_SIZE - 40,
    height: OUTER_CIRCLE_SIZE - 40,
    borderRadius: (OUTER_CIRCLE_SIZE - 40) / 2,
    borderWidth: 1,
    borderColor: COLORS.innerRingColor,
    borderStyle: 'dashed',
  },
  outerRingContainer: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
  },
  outerRing: {
    width: OUTER_CIRCLE_SIZE + 50,
    height: OUTER_CIRCLE_SIZE + 50,
    borderRadius: (OUTER_CIRCLE_SIZE + 50) / 2,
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
    borderRadius: PROFILE_SIZE / 2,
    overflow: 'hidden',
    backgroundColor: COLORS.white,
    shadowColor: COLORS.gold,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
    borderWidth: 2,
    borderColor: COLORS.gold,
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
    padding: 8,
    borderRadius: (CENTER_IMAGE_SIZE + 36) / 2,
    backgroundColor: COLORS.divineGlow,
  },
  goldRing: {
    width: CENTER_IMAGE_SIZE + 16,
    height: CENTER_IMAGE_SIZE + 16,
    borderRadius: (CENTER_IMAGE_SIZE + 16) / 2,
    borderWidth: 3,
    borderColor: COLORS.gold,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    shadowColor: COLORS.gold,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.7,
    shadowRadius: 20,
    elevation: 15,
  },
  centerImage: {
    width: CENTER_IMAGE_SIZE,
    height: CENTER_IMAGE_SIZE,
    borderRadius: CENTER_IMAGE_SIZE / 2,
  },
  sanskritContainer: {
    position: 'absolute',
    top: SCREEN_HEIGHT * 0.5 + CENTER_IMAGE_SIZE / 2 + 25,
    alignItems: 'center',
  },
  mathaText: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textGold,
    letterSpacing: 2,
    fontFamily: Platform.OS === 'ios' ? 'Kohinoor Devanagari' : 'Noto Sans Devanagari',
    marginBottom: 4,
  },
  sanskritText: {
    fontSize: 22,
    fontWeight: '400',
    fontStyle: 'italic',
    color: COLORS.textGold,
    letterSpacing: 3,
    fontFamily: Platform.OS === 'ios' ? 'Kohinoor Devanagari' : 'Noto Sans Devanagari',
    textShadowColor: 'rgba(184, 134, 11, 0.25)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
  particle: {
    position: 'absolute',
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.gold,
  },
});

export default SplashScreen;
