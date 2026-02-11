import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  ScrollView,
  Pressable,
  Dimensions,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Sound from 'react-native-sound';
import { StotraWithLyrics, TimedLyricLine, StotraLanguage, Stotra, StotraVerse } from '@/types';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

// Enable playback in silence mode (iOS)
Sound.setCategory('Playback');

// Premium color palette
const COLORS = {
  background: '#FFFEF9',
  textPrimary: '#1A1612',
  textSecondary: '#5C4D3D',
  textMuted: '#A89B8B',
  textActive: '#8B4513',
  gold: '#C9A227',
  goldLight: '#FDF8E8',
  goldDark: '#A68518',
  border: '#E8E0D4',
  highlight: '#FFF5E0',
  playBtnBg: '#2D2419',
};

interface StotraPlayerScreenProps {}

export const StotraPlayerScreen: React.FC<StotraPlayerScreenProps> = () => {
  const navigation = useNavigation();
  const route = useRoute<any>();
  const stotra = route.params?.stotra as (Stotra & Partial<StotraWithLyrics>);

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [selectedLanguage, setSelectedLanguage] = useState<StotraLanguage>('kannada');
  const [isLoaded, setIsLoaded] = useState(false);
  const [audioError, setAudioError] = useState<string | null>(null);
  
  const scrollViewRef = useRef<ScrollView>(null);
  const lyricRefs = useRef<{ [key: string]: number }>({});
  const soundRef = useRef<Sound | null>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Check if we have timed lyrics or just static verses
  const hasTimedLyrics = stotra?.timedLyrics && stotra.timedLyrics.length > 0;
  
  const duration = stotra?.durationSeconds || parseDuration(stotra?.duration) || 300;

  // Parse duration string (MM:SS) to seconds
  function parseDuration(durationStr?: string): number {
    if (!durationStr) return 300;
    const parts = durationStr.split(':');
    if (parts.length === 2) {
      return parseInt(parts[0]) * 60 + parseInt(parts[1]);
    }
    return 300;
  }

  // Find current lyric line
  const currentLyricLine = stotra?.timedLyrics?.find(
    (line) => currentTime >= line.startTime && currentTime < line.endTime
  );

  // Get audio filename from bundled URL
  const getAudioPath = (audioUrl: string) => {
    if (audioUrl.startsWith('bundled://')) {
      const filename = audioUrl.replace('bundled://', '');
      // For Android, files in android/app/src/main/res/raw need underscore replacement
      return filename.replace(/\s+/g, '_').replace('.mp3', '').toLowerCase();
    }
    return audioUrl;
  };

  // Initialize audio
  useEffect(() => {
    if (!stotra?.audioUrl) return;

    const audioPath = getAudioPath(stotra.audioUrl);
    
    // Try loading from raw resources (Android) or bundle (iOS)
    const sound = new Sound(audioPath, Sound.MAIN_BUNDLE, (error) => {
      if (error) {
        console.log('Failed to load sound from bundle, trying raw:', error);
        // Try loading from assets folder
        const rawSound = new Sound(stotra.audioUrl.replace('bundled://', ''), Sound.MAIN_BUNDLE, (err) => {
          if (err) {
            setAudioError('Unable to load audio');
            console.log('Failed to load sound:', err);
          } else {
            soundRef.current = rawSound;
            setIsLoaded(true);
          }
        });
      } else {
        soundRef.current = sound;
        setIsLoaded(true);
      }
    });

    return () => {
      if (soundRef.current) {
        soundRef.current.stop();
        soundRef.current.release();
        soundRef.current = null;
      }
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [stotra?.audioUrl]);

  // Update current time during playback
  useEffect(() => {
    if (isPlaying && soundRef.current) {
      intervalRef.current = setInterval(() => {
        soundRef.current?.getCurrentTime((seconds) => {
          setCurrentTime(seconds);
        });
      }, 100);
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isPlaying]);

  // Auto-scroll to current lyric
  useEffect(() => {
    if (currentLyricLine && scrollViewRef.current) {
      const offset = lyricRefs.current[currentLyricLine.id];
      if (offset !== undefined) {
        scrollViewRef.current.scrollTo({
          y: Math.max(0, offset - SCREEN_HEIGHT * 0.3),
          animated: true,
        });
      }
    }
  }, [currentLyricLine?.id]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleLyricPress = useCallback((line: TimedLyricLine) => {
    if (soundRef.current) {
      soundRef.current.setCurrentTime(line.startTime);
      setCurrentTime(line.startTime);
      if (!isPlaying) {
        soundRef.current.play((success) => {
          if (!success) {
            setIsPlaying(false);
          }
        });
        setIsPlaying(true);
      }
    } else {
      // Fallback for when audio isn't loaded - seek and auto-start playback
      setCurrentTime(line.startTime);
      if (!isPlaying) {
        setIsPlaying(true);
      }
    }
  }, [isPlaying]);

  const togglePlayPause = () => {
    if (soundRef.current) {
      if (isPlaying) {
        soundRef.current.pause();
        setIsPlaying(false);
      } else {
        soundRef.current.play((success) => {
          if (success) {
            setIsPlaying(false);
            setCurrentTime(0);
          }
        });
        setIsPlaying(true);
      }
    } else {
      // Fallback simulation when audio isn't available
      setIsPlaying(!isPlaying);
    }
  };

  const cycleSpeed = () => {
    const speeds = [0.75, 1, 1.25, 1.5, 2];
    const currentIndex = speeds.indexOf(playbackSpeed);
    const nextIndex = (currentIndex + 1) % speeds.length;
    const newSpeed = speeds[nextIndex];
    setPlaybackSpeed(newSpeed);
    if (soundRef.current) {
      soundRef.current.setSpeed(newSpeed);
    }
  };

  const getLyricText = (line: TimedLyricLine): string => {
    switch (selectedLanguage) {
      case 'english':
        return line.textEnglish;
      case 'sanskrit':
        return line.textSanskrit;
      default:
        return line.textKannada;
    }
  };

  const getVerseText = (verse: StotraVerse): string => {
    switch (selectedLanguage) {
      case 'english':
        return verse.english;
      case 'sanskrit':
        return verse.sanskrit;
      default:
        return verse.kannada;
    }
  };

  const getLanguageLabel = (lang: StotraLanguage): string => {
    switch (lang) {
      case 'kannada':
        return 'ಕನ್ನಡ';
      case 'english':
        return 'EN';
      case 'sanskrit':
        return 'संस्कृत';
      default:
        return lang;
    }
  };

  // Fallback simulation when audio isn't loaded
  // Using ref to track current time for interval to avoid stale closures
  const currentTimeRef = useRef(currentTime);
  currentTimeRef.current = currentTime;

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying && !soundRef.current) {
      interval = setInterval(() => {
        setCurrentTime((prev) => {
          if (prev >= duration) {
            setIsPlaying(false);
            return duration;
          }
          return prev + 0.1;
        });
      }, 100 / playbackSpeed);
    }
    return () => clearInterval(interval);
  }, [isPlaying, duration, playbackSpeed]);

  if (!stotra) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Stotra not found</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Icon name="arrow-left" size={24} color={COLORS.textPrimary} />
        </TouchableOpacity>
        
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle} numberOfLines={1}>
            {stotra.titleKannada || stotra.title}
          </Text>
          <Text style={styles.headerSubtitle}>{stotra.author}</Text>
        </View>

        {/* Controls */}
        <TouchableOpacity style={styles.speedButton} onPress={cycleSpeed}>
          <Text style={styles.speedText}>{playbackSpeed}x</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.downloadButton}>
          <Icon name="download-outline" size={22} color={COLORS.textSecondary} />
        </TouchableOpacity>
      </View>

      {/* Language Selector */}
      <View style={styles.languageRow}>
        {(['kannada', 'english', 'sanskrit'] as StotraLanguage[]).map((lang) => (
          <TouchableOpacity
            key={lang}
            style={[
              styles.langButton,
              selectedLanguage === lang && styles.langButtonActive,
            ]}
            onPress={() => setSelectedLanguage(lang)}
          >
            <Text
              style={[
                styles.langButtonText,
                selectedLanguage === lang && styles.langButtonTextActive,
              ]}
            >
              {getLanguageLabel(lang)}
            </Text>
          </TouchableOpacity>
        ))}

        {/* Time indicator */}
        <View style={styles.timeIndicator}>
          <Text style={styles.timeText}>
            {formatTime(currentTime)} / {formatTime(duration)}
          </Text>
        </View>
      </View>

      {/* Lyrics - Page Layout */}
      <ScrollView
        ref={scrollViewRef}
        style={styles.lyricsContainer}
        contentContainerStyle={styles.lyricsContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Decorative header */}
        <View style={styles.stotraHeader}>
          <Text style={styles.stotraHeaderText}>॥ ಶ್ರೀ ॥</Text>
        </View>

        {/* Timed lyrics (synced with audio) */}
        {hasTimedLyrics && stotra.timedLyrics?.map((line, index) => {
          const isActive = currentLyricLine?.id === line.id;
          const isPast = currentTime > line.endTime;

          return (
            <Pressable
              key={line.id}
              onPress={() => handleLyricPress(line)}
              onLayout={(event) => {
                lyricRefs.current[line.id] = event.nativeEvent.layout.y;
              }}
              style={styles.verseContainer}
            >
              <Text
                style={[
                  styles.verseText,
                  isActive && styles.verseTextActive,
                  isPast && styles.verseTextPast,
                ]}
              >
                {getLyricText(line)}
              </Text>
              
              {/* Verse number indicator for every other verse (pairs) */}
              {index % 2 === 1 && (
                <Text style={[styles.verseNumber, isPast && styles.verseNumberPast]}>
                  ॥ {Math.floor(index / 2) + 1} ॥
                </Text>
              )}

              {/* Playing indicator */}
              {isActive && (
                <View style={styles.playingIndicator}>
                  <Icon name="music-note" size={14} color={COLORS.gold} />
                </View>
              )}
            </Pressable>
          );
        })}

        {/* Static verses (when there are no timed lyrics) */}
        {!hasTimedLyrics && stotra.verses?.map((verse, index) => (
          <View key={verse.number} style={styles.verseContainer}>
            <Text style={styles.verseText}>
              {getVerseText(verse)}
            </Text>
            <Text style={styles.verseNumber}>
              ॥ {verse.number} ॥
            </Text>
          </View>
        ))}

        {/* Message when no lyrics available */}
        {!hasTimedLyrics && (!stotra.verses || stotra.verses.length === 0) && (
          <View style={styles.noLyricsContainer}>
            <Icon name="text-box-outline" size={48} color={COLORS.textMuted} />
            <Text style={styles.noLyricsText}>Lyrics will be added soon</Text>
          </View>
        )}
        
        {/* Decorative footer */}
        <View style={styles.stotraFooter}>
          <Text style={styles.stotraFooterText}>
            ॥ ಇತಿ {stotra.titleKannada || stotra.title} ಸಂಪೂರ್ಣಂ ॥
          </Text>
        </View>

        {/* Bottom padding */}
        <View style={styles.bottomPadding} />
      </ScrollView>

      {/* Floating Play Button */}
      <TouchableOpacity 
        style={styles.floatingPlayButton} 
        onPress={togglePlayPause}
        activeOpacity={0.9}
      >
        <Icon
          name={isPlaying ? 'pause' : 'play'}
          size={32}
          color="#FFFFFF"
        />
      </TouchableOpacity>

      {/* Audio loading indicator */}
      {!isLoaded && !audioError && (
        <View style={styles.loadingIndicator}>
          <Text style={styles.loadingText}>Loading audio...</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  errorText: {
    fontSize: 16,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: 100,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: COLORS.background,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  backButton: {
    padding: 4,
    marginRight: 12,
  },
  headerCenter: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  headerSubtitle: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 1,
  },
  speedButton: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    backgroundColor: COLORS.goldLight,
    borderRadius: 12,
    marginRight: 10,
  },
  speedText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.gold,
  },
  downloadButton: {
    padding: 6,
  },
  languageRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    gap: 8,
  },
  langButton: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 14,
    backgroundColor: COLORS.goldLight,
  },
  langButtonActive: {
    backgroundColor: COLORS.gold,
  },
  langButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  langButtonTextActive: {
    color: '#FFFFFF',
  },
  timeIndicator: {
    marginLeft: 'auto',
    paddingHorizontal: 10,
  },
  timeText: {
    fontSize: 11,
    color: COLORS.textMuted,
    fontWeight: '500',
    fontVariant: ['tabular-nums'],
  },
  lyricsContainer: {
    flex: 1,
  },
  lyricsContent: {
    paddingHorizontal: 24,
    paddingTop: 20,
  },
  stotraHeader: {
    alignItems: 'center',
    marginBottom: 24,
  },
  stotraHeaderText: {
    fontSize: 20,
    color: COLORS.gold,
    fontWeight: '600',
  },
  verseContainer: {
    marginBottom: 20,
    position: 'relative',
  },
  verseText: {
    fontSize: 18,
    lineHeight: 32,
    color: COLORS.textSecondary,
    textAlign: 'center',
    fontWeight: '400',
  },
  verseTextActive: {
    color: COLORS.textActive,
    fontWeight: '600',
  },
  verseTextPast: {
    color: COLORS.textMuted,
  },
  verseNumber: {
    fontSize: 14,
    color: COLORS.gold,
    textAlign: 'center',
    marginTop: 8,
    fontWeight: '500',
  },
  verseNumberPast: {
    color: COLORS.textMuted,
  },
  playingIndicator: {
    position: 'absolute',
    left: -20,
    top: 8,
  },
  noLyricsContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
    gap: 16,
  },
  noLyricsText: {
    fontSize: 16,
    color: COLORS.textMuted,
    textAlign: 'center',
  },
  stotraFooter: {
    alignItems: 'center',
    marginTop: 32,
    paddingTop: 24,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  stotraFooterText: {
    fontSize: 14,
    color: COLORS.textMuted,
    fontStyle: 'italic',
    textAlign: 'center',
  },
  bottomPadding: {
    height: 120,
  },
  floatingPlayButton: {
    position: 'absolute',
    bottom: 40,
    alignSelf: 'center',
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: COLORS.playBtnBg,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  loadingIndicator: {
    position: 'absolute',
    bottom: 110,
    alignSelf: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: 'rgba(0,0,0,0.7)',
    borderRadius: 16,
  },
  loadingText: {
    color: '#FFFFFF',
    fontSize: 12,
  },
});

export default StotraPlayerScreen;
