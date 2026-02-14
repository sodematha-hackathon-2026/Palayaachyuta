import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  StatusBar,
  Vibration,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

import { AppHeader } from '@/components/molecules/AppHeader';

const COLORS = {
  background: '#FFFEF7',
  gold: '#D4AF37',
  goldLight: '#E8D48A',
  brown: '#4A3728',
  brownLight: '#8B7355',
  cream: '#FFF9E8',
  white: '#FFFFFF',
  text: '#3A2A1E',
  border: '#F0EBE0',
};

const STORAGE_KEY = '@japa_counter';
const TARGETS = [108, 1008, 10008];

interface JapaData {
  todayCount: number;
  totalCount: number;
  lastDate: string;
  target: number;
  sessions: { date: string; count: number }[];
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

const JapaCounterScreen: React.FC = () => {
  const [japaData, setJapaData] = useState<JapaData>({
    todayCount: 0,
    totalCount: 0,
    lastDate: new Date().toDateString(),
    target: 108,
    sessions: [],
  });

  // Animation values
  const scale = useSharedValue(1);
  const ripple = useSharedValue(0);

  // Load data on mount
  useEffect(() => {
    loadJapaData();
  }, []);

  const loadJapaData = async () => {
    try {
      const stored = await AsyncStorage.getItem(STORAGE_KEY);
      if (stored) {
        const data: JapaData = JSON.parse(stored);
        // Reset today count if new day
        const today = new Date().toDateString();
        if (data.lastDate !== today) {
          // Save previous day's session if there was count
          if (data.todayCount > 0) {
            data.sessions = [
              { date: data.lastDate, count: data.todayCount },
              ...(data.sessions || []).slice(0, 29), // Keep last 30 days
            ];
          }
          data.todayCount = 0;
          data.lastDate = today;
        }
        setJapaData(data);
      }
    } catch (error) {
      console.error('Error loading japa data:', error);
    }
  };

  const saveJapaData = async (data: JapaData) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (error) {
      console.error('Error saving japa data:', error);
    }
  };

  const handleCount = useCallback(() => {
    // Safe vibration - wrapped in try-catch for compatibility
    try {
      Vibration.vibrate(10);
    } catch {
      // Vibration not supported on this device
    }
    
    // Animate
    scale.value = withSequence(
      withSpring(0.9, { damping: 10 }),
      withSpring(1, { damping: 8 })
    );
    ripple.value = withSequence(
      withTiming(1, { duration: 300 }),
      withTiming(0, { duration: 0 })
    );

    setJapaData(prev => {
      const newData = {
        ...prev,
        todayCount: prev.todayCount + 1,
        totalCount: prev.totalCount + 1,
        lastDate: new Date().toDateString(),
      };
      saveJapaData(newData);
      return newData;
    });
  }, []);

  const handleReset = () => {
    setJapaData(prev => {
      const newData = {
        ...prev,
        todayCount: 0,
      };
      saveJapaData(newData);
      return newData;
    });
  };

  const cycleTarget = () => {
    const currentIndex = TARGETS.indexOf(japaData.target);
    const nextIndex = (currentIndex + 1) % TARGETS.length;
    setJapaData(prev => {
      const newData = { ...prev, target: TARGETS[nextIndex] };
      saveJapaData(newData);
      return newData;
    });
  };

  const buttonAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const rippleAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: 1 + ripple.value * 0.5 }],
    opacity: 1 - ripple.value,
  }));

  const progress = Math.min(japaData.todayCount / japaData.target, 1);
  const progressDegrees = progress * 360;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
      <AppHeader title="Japa Counter" showBackButton />

      <View style={styles.content}>
        {/* Target Selector */}
        <Pressable style={styles.targetSelector} onPress={cycleTarget}>
          <Text style={styles.targetLabel}>Target</Text>
          <View style={styles.targetValue}>
            <Text style={styles.targetNumber}>{japaData.target}</Text>
            <Icon name="chevron-right" size={18} color={COLORS.brownLight} />
          </View>
        </Pressable>

        {/* Main Counter Display */}
        <View style={styles.counterSection}>
          {/* Progress Ring */}
          <View style={styles.progressRing}>
            <View style={styles.progressBg}>
              <View 
                style={[
                  styles.progressFill,
                  { 
                    transform: [{ rotate: `${progressDegrees}deg` }],
                    opacity: progress > 0 ? 1 : 0,
                  }
                ]} 
              />
            </View>
            
            {/* Counter Button */}
            <AnimatedPressable
              style={[styles.counterButton, buttonAnimatedStyle]}
              onPress={handleCount}
            >
              <Animated.View style={[styles.rippleEffect, rippleAnimatedStyle]} />
              <Text style={styles.counterNumber}>{japaData.todayCount}</Text>
              <Text style={styles.counterLabel}>Today</Text>
            </AnimatedPressable>
          </View>

          {/* Tap instruction */}
          <Text style={styles.tapHint}>Tap to count</Text>
        </View>

        {/* Stats Row */}
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Icon name="calendar-today" size={20} color={COLORS.gold} />
            <Text style={styles.statValue}>{japaData.todayCount}</Text>
            <Text style={styles.statLabel}>Today</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statCard}>
            <Icon name="sigma" size={20} color={COLORS.brown} />
            <Text style={styles.statValue}>{japaData.totalCount}</Text>
            <Text style={styles.statLabel}>Total</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statCard}>
            <Icon name="target" size={20} color={COLORS.brownLight} />
            <Text style={styles.statValue}>{Math.round(progress * 100)}%</Text>
            <Text style={styles.statLabel}>Progress</Text>
          </View>
        </View>

        {/* Recent Sessions */}
        {japaData.sessions.length > 0 && (
          <View style={styles.sessionsSection}>
            <Text style={styles.sessionsTitle}>Recent Sessions</Text>
            <View style={styles.sessionsList}>
              {japaData.sessions.slice(0, 5).map((session, index) => (
                <View key={`session-${session.date}`} style={styles.sessionItem}>
                  <Text style={styles.sessionDate}>{session.date}</Text>
                  <Text style={styles.sessionCount}>{session.count} japa</Text>
                </View>
              ))}
            </View>
          </View>
        )}

        {/* Reset Button */}
        <Pressable 
          style={styles.resetButton} 
          onPress={handleReset}
        >
          <Icon name="refresh" size={18} color={COLORS.brownLight} />
          <Text style={styles.resetText}>Reset Today's Count</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  targetSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.cream,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    marginTop: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  targetLabel: {
    fontSize: 14,
    color: COLORS.brownLight,
  },
  targetValue: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  targetNumber: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.brown,
  },
  counterSection: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  progressRing: {
    width: 220,
    height: 220,
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressBg: {
    position: 'absolute',
    width: 220,
    height: 220,
    borderRadius: 110,
    borderWidth: 8,
    borderColor: COLORS.border,
  },
  progressFill: {
    position: 'absolute',
    width: 220,
    height: 220,
    borderRadius: 110,
    borderWidth: 8,
    borderColor: COLORS.gold,
    borderLeftColor: 'transparent',
    borderBottomColor: 'transparent',
  },
  counterButton: {
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: COLORS.gold,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.gold,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 10,
  },
  rippleEffect: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: COLORS.goldLight,
  },
  counterNumber: {
    fontSize: 52,
    fontWeight: '700',
    color: COLORS.white,
  },
  counterLabel: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.85)',
    marginTop: 4,
  },
  tapHint: {
    fontSize: 13,
    color: COLORS.brownLight,
    marginTop: 16,
  },
  statsRow: {
    flexDirection: 'row',
    backgroundColor: COLORS.cream,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
    gap: 6,
  },
  statValue: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.brown,
  },
  statLabel: {
    fontSize: 11,
    color: COLORS.brownLight,
  },
  statDivider: {
    width: 1,
    backgroundColor: COLORS.border,
    marginHorizontal: 8,
  },
  sessionsSection: {
    marginTop: 24,
  },
  sessionsTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.brown,
    marginBottom: 12,
  },
  sessionsList: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    overflow: 'hidden',
  },
  sessionItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  sessionDate: {
    fontSize: 13,
    color: COLORS.text,
  },
  sessionCount: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.gold,
  },
  resetButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    marginTop: 24,
    marginBottom: 40,
  },
  resetText: {
    fontSize: 14,
    color: COLORS.brownLight,
  },
});

export default JapaCounterScreen;
