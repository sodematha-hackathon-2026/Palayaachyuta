import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  StatusBar,
  Pressable,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { AppHeader } from '@/components/molecules/AppHeader';
import { useAppMode, modeInfo, AppMode } from '@/context/AppModeContext';

const COLORS = {
  background: '#FFFEF7',
  gold: '#D4AF37',
  goldLight: '#E8D48A',
  brown: '#4A3728',
  brownLight: '#8B7355',
  cream: '#FFF9E8',
  white: '#FFFFFF',
  text: '#3A2A1E',
  textLight: '#6B5344',
  border: '#F0EBE0',
  success: '#27AE60',
};

const modes: AppMode[] = ['normal', 'paryaya', 'chaturmasya'];

interface ModeCardProps {
  mode: AppMode;
  isActive: boolean;
  onSelect: () => void;
  index: number;
}

const ModeCard: React.FC<ModeCardProps> = ({ mode, isActive, onSelect, index }) => {
  const info = modeInfo[mode];
  
  return (
    <Animated.View entering={FadeInDown.duration(300).delay(index * 100)}>
      <Pressable 
        style={[
          styles.modeCard, 
          isActive && styles.modeCardActive,
          isActive && { borderColor: info.color }
        ]}
        onPress={onSelect}
      >
        <View style={[styles.modeIconBg, { backgroundColor: `${info.color}20` }]}>
          <Icon name={info.icon} size={28} color={info.color} />
        </View>
        
        <View style={styles.modeContent}>
          <View style={styles.modeHeader}>
            <Text style={styles.modeTitleKn}>{info.titleKannada}</Text>
            {isActive && (
              <View style={[styles.activeBadge, { backgroundColor: info.color }]}>
                <Icon name="check" size={12} color={COLORS.white} />
                <Text style={styles.activeBadgeText}>Active</Text>
              </View>
            )}
          </View>
          <Text style={styles.modeTitle}>{info.title}</Text>
          <Text style={styles.modeDesc}>{info.description}</Text>
        </View>
        
        <View style={[styles.radioOuter, isActive && { borderColor: info.color }]}>
          {isActive && (
            <View style={[styles.radioInner, { backgroundColor: info.color }]} />
          )}
        </View>
      </Pressable>
    </Animated.View>
  );
};

const AppModeScreen: React.FC = () => {
  const { currentMode, setMode, features } = useAppMode();

  const handleModeSelect = (mode: AppMode) => {
    setMode(mode);
  };

  // Get active features count
  const activeFeatures = Object.values(features).filter(Boolean).length;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
      <AppHeader title="App Mode" showBackButton />

      <ScrollView 
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Info Card */}
        <View style={styles.infoCard}>
          <Icon name="information-outline" size={22} color={COLORS.gold} />
          <Text style={styles.infoText}>
            Select the appropriate mode based on current events. Special modes unlock additional features and content.
          </Text>
        </View>

        {/* Mode Selection */}
        <Text style={styles.sectionTitle}>Select Mode</Text>
        
        {modes.map((mode, index) => (
          <ModeCard
            key={mode}
            mode={mode}
            isActive={currentMode === mode}
            onSelect={() => handleModeSelect(mode)}
            index={index}
          />
        ))}

        {/* Active Features */}
        <View style={styles.featuresSection}>
          <Text style={styles.sectionTitle}>Active Features</Text>
          <View style={styles.featuresCard}>
            <View style={styles.featureRow}>
              <Icon name="check-circle" size={18} color={COLORS.success} />
              <Text style={styles.featureText}>
                {activeFeatures} features enabled with {modeInfo[currentMode].title}
              </Text>
            </View>
            
            {currentMode === 'paryaya' && (
              <>
                <View style={styles.featureItem}>
                  <Icon name="timer-outline" size={16} color={COLORS.brownLight} />
                  <Text style={styles.featureItemText}>Paryaya Countdown</Text>
                </View>
                <View style={styles.featureItem}>
                  <Icon name="video" size={16} color={COLORS.brownLight} />
                  <Text style={styles.featureItemText}>Enhanced Live Stream</Text>
                </View>
                <View style={styles.featureItem}>
                  <Icon name="calendar-star" size={16} color={COLORS.brownLight} />
                  <Text style={styles.featureItemText}>Special Pooja Schedule</Text>
                </View>
              </>
            )}
            
            {currentMode === 'chaturmasya' && (
              <>
                <View style={styles.featureItem}>
                  <Icon name="calendar-clock" size={16} color={COLORS.brownLight} />
                  <Text style={styles.featureItemText}>Chaturmasya Schedule</Text>
                </View>
                <View style={styles.featureItem}>
                  <Icon name="microphone" size={16} color={COLORS.brownLight} />
                  <Text style={styles.featureItemText}>Daily Pravachan</Text>
                </View>
                <View style={styles.featureItem}>
                  <Icon name="book-open-variant" size={16} color={COLORS.brownLight} />
                  <Text style={styles.featureItemText}>Vrata Niyama Guide</Text>
                </View>
              </>
            )}
            
            {currentMode === 'normal' && (
              <>
                <View style={styles.featureItem}>
                  <Icon name="video" size={16} color={COLORS.brownLight} />
                  <Text style={styles.featureItemText}>Live Stream</Text>
                </View>
                <View style={styles.featureItem}>
                  <Icon name="bell-outline" size={16} color={COLORS.brownLight} />
                  <Text style={styles.featureItemText}>Daily Notifications</Text>
                </View>
              </>
            )}
          </View>
        </View>

        <View style={styles.bottomPadding} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
  },
  infoCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: `${COLORS.gold}12`,
    borderRadius: 12,
    padding: 14,
    gap: 12,
    marginBottom: 24,
  },
  infoText: {
    flex: 1,
    fontSize: 13,
    color: COLORS.text,
    lineHeight: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.brown,
    marginBottom: 12,
  },
  modeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    borderWidth: 2,
    borderColor: COLORS.border,
  },
  modeCardActive: {
    backgroundColor: COLORS.cream,
  },
  modeIconBg: {
    width: 56,
    height: 56,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  modeContent: {
    flex: 1,
  },
  modeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 2,
  },
  modeTitleKn: {
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.brown,
  },
  activeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
    gap: 4,
  },
  activeBadgeText: {
    fontSize: 10,
    fontWeight: '600',
    color: COLORS.white,
  },
  modeTitle: {
    fontSize: 12,
    color: COLORS.brownLight,
    marginBottom: 4,
  },
  modeDesc: {
    fontSize: 11,
    color: COLORS.textLight,
    lineHeight: 16,
  },
  radioOuter: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  radioInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  featuresSection: {
    marginTop: 12,
  },
  featuresCard: {
    backgroundColor: COLORS.white,
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    marginBottom: 12,
  },
  featureText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.text,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 8,
  },
  featureItemText: {
    fontSize: 13,
    color: COLORS.textLight,
  },
  bottomPadding: {
    height: 80,
  },
});

export { AppModeScreen };
export default AppModeScreen;
