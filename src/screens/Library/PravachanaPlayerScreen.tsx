import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Dimensions,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import Animated, { 
  useAnimatedStyle, 
  useSharedValue, 
  withRepeat, 
  withTiming,
  withSequence,
  Easing,
  cancelAnimation,
} from 'react-native-reanimated';

import { Publication } from '@/data/libraryData';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const COLORS = {
  background: '#FFFEF7',
  gold: '#D4AF37',
  goldDark: '#B8962F',
  brown: '#4A3728',
  brownLight: '#8B7355',
  cream: '#FFF9E8',
  white: '#FFFFFF',
  text: '#3A2A1E',
  textLight: '#6B5344',
  border: '#E8D48A',
};

type RouteParams = {
  PravachanaPlayer: {
    publication: Publication;
  };
};

const PravachanaPlayerScreen: React.FC = () => {
  const navigation = useNavigation();
  const route = useRoute<RouteProp<RouteParams, 'PravachanaPlayer'>>();
  const { publication } = route.params;
  
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);

  // Animation values
  const rotation = useSharedValue(0);
  const pulseScale = useSharedValue(1);

  // Parse duration string to seconds
  useEffect(() => {
    if (publication.duration) {
      const parts = publication.duration.split(':');
      if (parts.length === 2) {
        setDuration(parseInt(parts[0]) * 60 + parseInt(parts[1]));
      } else if (parts.length === 3) {
        setDuration(parseInt(parts[0]) * 3600 + parseInt(parts[1]) * 60 + parseInt(parts[2]));
      }
    }
  }, [publication.duration]);

  // Animate when playing
  useEffect(() => {
    if (isPlaying) {
      rotation.value = withRepeat(
        withTiming(360, { duration: 6000, easing: Easing.linear }),
        -1,
        false
      );
      pulseScale.value = withRepeat(
        withSequence(
          withTiming(1.05, { duration: 1000 }),
          withTiming(1, { duration: 1000 })
        ),
        -1,
        true
      );
    } else {
      cancelAnimation(rotation);
      cancelAnimation(pulseScale);
      pulseScale.value = withTiming(1, { duration: 200 });
    }
  }, [isPlaying]);

  const discAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotation.value}deg` }],
  }));

  const pulseAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pulseScale.value }],
  }));

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    if (h > 0) {
      return `${h}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    }
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const togglePlayback = () => {
    setIsPlaying(!isPlaying);
    // TODO: Implement actual audio playback
  };

  const skipBackward = () => {
    setCurrentTime(Math.max(0, currentTime - 15));
  };

  const skipForward = () => {
    setCurrentTime(Math.min(duration, currentTime + 15));
  };

  const cycleSpeed = () => {
    const speeds = [0.75, 1, 1.25, 1.5, 2];
    const currentIndex = speeds.indexOf(playbackSpeed);
    const nextIndex = (currentIndex + 1) % speeds.length;
    setPlaybackSpeed(speeds[nextIndex]);
  };

  const progress = duration > 0 ? currentTime / duration : 0;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
      
      {/* Header */}
      <View style={styles.header}>
        <Pressable style={styles.backButton} onPress={() => navigation.goBack()}>
          <Icon name="chevron-down" size={28} color={COLORS.brown} />
        </Pressable>
        <Text style={styles.headerLabel}>Pravachana</Text>
        <Pressable style={styles.menuButton}>
          <Icon name="dots-horizontal" size={24} color={COLORS.brown} />
        </Pressable>
      </View>

      {/* Disc Animation */}
      <View style={styles.discContainer}>
        <Animated.View style={[styles.discOuter, pulseAnimatedStyle]}>
          <View style={styles.discGlow} />
          <Animated.View style={[styles.disc, discAnimatedStyle]}>
            <View style={styles.discInner}>
              <View style={styles.discCenter}>
                <Icon name="microphone" size={40} color={COLORS.gold} />
              </View>
            </View>
            {/* Disc grooves */}
            {[...Array(6)].map((_, i) => (
              <View 
                key={i} 
                style={[
                  styles.discGroove, 
                  { 
                    width: 160 + i * 20, 
                    height: 160 + i * 20,
                    borderRadius: 80 + i * 10,
                  }
                ]} 
              />
            ))}
          </Animated.View>
        </Animated.View>
      </View>

      {/* Info */}
      <View style={styles.infoContainer}>
        <Text style={styles.title} numberOfLines={2}>{publication.title}</Text>
        {publication.titleKannada && (
          <Text style={styles.titleKannada}>{publication.titleKannada}</Text>
        )}
        {publication.author && (
          <Text style={styles.author}>{publication.author}</Text>
        )}
      </View>

      {/* Progress */}
      <View style={styles.progressContainer}>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: `${progress * 100}%` }]} />
          <View style={[styles.progressThumb, { left: `${progress * 100}%` }]} />
        </View>
        <View style={styles.timeRow}>
          <Text style={styles.timeText}>{formatTime(currentTime)}</Text>
          <Text style={styles.timeText}>{formatTime(duration)}</Text>
        </View>
      </View>

      {/* Controls */}
      <View style={styles.controlsContainer}>
        <Pressable style={styles.speedButton} onPress={cycleSpeed}>
          <Text style={styles.speedText}>{playbackSpeed}x</Text>
        </Pressable>

        <View style={styles.mainControls}>
          <Pressable style={styles.skipButton} onPress={skipBackward}>
            <Icon name="rewind-15" size={32} color={COLORS.brown} />
          </Pressable>

          <Pressable style={styles.playButton} onPress={togglePlayback}>
            <Icon 
              name={isPlaying ? 'pause' : 'play'} 
              size={36} 
              color={COLORS.white} 
            />
          </Pressable>

          <Pressable style={styles.skipButton} onPress={skipForward}>
            <Icon name="fast-forward-15" size={32} color={COLORS.brown} />
          </Pressable>
        </View>

        <Pressable style={styles.repeatButton}>
          <Icon name="repeat" size={24} color={COLORS.brownLight} />
        </Pressable>
      </View>

      {/* Additional Info */}
      <View style={styles.additionalInfo}>
        {publication.description && (
          <Text style={styles.description} numberOfLines={3}>
            {publication.description}
          </Text>
        )}
        <View style={styles.tagsRow}>
          {publication.tags.slice(0, 3).map((tag, index) => (
            <View key={index} style={styles.tag}>
              <Text style={styles.tagText}>{tag}</Text>
            </View>
          ))}
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  backButton: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.brownLight,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  menuButton: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  discContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 30,
  },
  discOuter: {
    width: 280,
    height: 280,
    justifyContent: 'center',
    alignItems: 'center',
  },
  discGlow: {
    position: 'absolute',
    width: 260,
    height: 260,
    borderRadius: 130,
    backgroundColor: COLORS.gold,
    opacity: 0.15,
  },
  disc: {
    width: 240,
    height: 240,
    borderRadius: 120,
    backgroundColor: COLORS.brown,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 10,
  },
  discInner: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: COLORS.cream,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  discCenter: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.border,
  },
  discGroove: {
    position: 'absolute',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  infoContainer: {
    alignItems: 'center',
    paddingHorizontal: 24,
    marginBottom: 24,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: COLORS.brown,
    textAlign: 'center',
    marginBottom: 6,
  },
  titleKannada: {
    fontSize: 16,
    color: COLORS.brownLight,
    textAlign: 'center',
    marginBottom: 8,
  },
  author: {
    fontSize: 14,
    color: COLORS.textLight,
  },
  progressContainer: {
    paddingHorizontal: 24,
    marginBottom: 24,
  },
  progressBar: {
    height: 4,
    backgroundColor: COLORS.border,
    borderRadius: 2,
    overflow: 'visible',
  },
  progressFill: {
    height: '100%',
    backgroundColor: COLORS.gold,
    borderRadius: 2,
  },
  progressThumb: {
    position: 'absolute',
    top: -6,
    marginLeft: -8,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: COLORS.gold,
    borderWidth: 3,
    borderColor: COLORS.white,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  timeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  timeText: {
    fontSize: 12,
    color: COLORS.brownLight,
  },
  controlsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    marginBottom: 32,
  },
  speedButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.cream,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  speedText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.brown,
  },
  mainControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
  },
  skipButton: {
    width: 54,
    height: 54,
    justifyContent: 'center',
    alignItems: 'center',
  },
  playButton: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: COLORS.gold,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: COLORS.gold,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 6,
  },
  repeatButton: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  additionalInfo: {
    paddingHorizontal: 24,
    alignItems: 'center',
  },
  description: {
    fontSize: 14,
    color: COLORS.textLight,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 16,
  },
  tagsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  tag: {
    backgroundColor: COLORS.cream,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  tagText: {
    fontSize: 12,
    color: COLORS.brownLight,
  },
});

export default PravachanaPlayerScreen;
