import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Pressable,
  ScrollView,
  Modal,
  Dimensions,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Animated, {
  FadeIn,
  FadeInDown,
  FadeInUp,
  ZoomIn,
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withSequence,
  withSpring,
  withDelay,
  Easing,
} from 'react-native-reanimated';
import LinearGradient from 'react-native-linear-gradient';
import { badges, sampleLeaderboard, Badge, LeaderboardEntry, sampleQuestions } from '@/data/quizData';

const SodeLogo = require('../../../assets/logo.png');
const { width: SCREEN_WIDTH } = Dimensions.get('window');

type TabType = 'play' | 'leaderboard' | 'achievements';

// Confetti particle for birthday popper effect
const CONFETTI_COLORS = ['#D4AF37', '#922B3E', '#4ECDC4', '#E91E63', '#9B59B6', '#FF6B6B', '#FFE66D', '#4CAF50'];

// Simple animated confetti particle
const ConfettiParticle: React.FC<{
  index: number;
  color: string;
}> = ({ index, color }) => {
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const opacity = useSharedValue(1);
  const rotation = useSharedValue(0);
  const scale = useSharedValue(0);

  // Pre-calculate final position based on index for uniform burst pattern
  const angle = (360 / 30) * index;
  const targetX = Math.cos((angle * Math.PI) / 180) * (100 + Math.random() * 80);
  const targetY = Math.sin((angle * Math.PI) / 180) * (100 + Math.random() * 80);
  const delay = index * 15;
  const size = 8 + Math.random() * 6;
  const isCircle = index % 3 === 0;

  useEffect(() => {
    // Pop animation
    scale.value = withDelay(delay, withSpring(1, { damping: 6, stiffness: 200 }));
    translateX.value = withDelay(delay, withSpring(targetX, { damping: 15, stiffness: 60 }));
    translateY.value = withDelay(delay, withSequence(
      withSpring(targetY, { damping: 10, stiffness: 80 }),
      withTiming(targetY + 150, { duration: 2000, easing: Easing.in(Easing.quad) })
    ));
    rotation.value = withDelay(delay, withRepeat(
      withTiming(360, { duration: 800 }),
      -1,
      false
    ));
    // Fade out
    opacity.value = withDelay(delay + 800, withTiming(0, { duration: 1200 }));
  }, [delay, opacity, rotation, scale, targetX, targetY, translateX, translateY]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
      { scale: scale.value },
      { rotate: `${rotation.value}deg` },
    ],
  }));

  return (
    <Animated.View
      style={[
        {
          position: 'absolute',
          width: size,
          height: isCircle ? size : size * 0.4,
          borderRadius: isCircle ? size / 2 : 2,
          backgroundColor: color,
        },
        animatedStyle,
      ]}
    />
  );
};

// Birthday popper confetti burst
const ConfettiBurst: React.FC<{ isActive: boolean }> = ({ isActive }) => {
  if (!isActive) return null;

  return (
    <View style={confettiStyles.burstContainer}>
      {[...Array(30)].map((_, i) => (
        <ConfettiParticle
          key={`particle-${i}`}
          index={i}
          color={CONFETTI_COLORS[i % CONFETTI_COLORS.length]}
        />
      ))}
    </View>
  );
};

const confettiStyles = StyleSheet.create({
  burstContainer: {
    position: 'absolute',
    top: '45%',
    left: '50%',
    width: 0,
    height: 0,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 100,
    overflow: 'visible',
  },
});

const YouthQuizScreen = ({ navigation }: any) => {
  const [activeTab, setActiveTab] = useState<TabType>('play');
  const [showBadgeUnlock, setShowBadgeUnlock] = useState(false);
  const [unlockedBadge, setUnlockedBadge] = useState<Badge | null>(null);
  const [confettiKey, setConfettiKey] = useState(0);
  
  // Badge rotation animation
  const badgeRotation = useSharedValue(0);
  const badgeScale = useSharedValue(0);

  useEffect(() => {
    if (showBadgeUnlock) {
      // Reset and restart animations
      setConfettiKey(prev => prev + 1);
      badgeRotation.value = 0;
      badgeScale.value = 0;
      
      // Badge scale animation (pop in effect)
      badgeScale.value = withDelay(200, withSpring(1, { damping: 8, stiffness: 200 }));
      
      // Badge rotation animation
      badgeRotation.value = withDelay(300, withRepeat(
        withSequence(
          withTiming(360, { duration: 2000, easing: Easing.linear }),
        ),
        -1,
        false
      ));
    }
  }, [showBadgeUnlock, badgeRotation, badgeScale]);

  const badgeAnimatedStyle = useAnimatedStyle(() => ({
    transform: [
      { rotateY: `${badgeRotation.value}deg` },
      { scale: badgeScale.value },
    ],
  }));

  // Mock user profile data
  const userProfile = {
    name: 'Devotee',
    bonusBooster: '24 h',
    xp: 3000,
    maxXp: 5000,
    gameWins: 27,
    highestScore: 910,
    correctAnswers: 218,
    achievementsCount: 8,
    achievementsTotal: 20,
    inventoryCount: 4,
    inventoryTotal: 10,
    earnedBadges: ['first-quiz', 'streak-7'],
  };

  // Inventory items (power-ups)
  const inventoryItems = [
    { id: 'extra-time', name: 'Extra time', icon: 'clock-plus', color: '#4ECDC4' },
    { id: 'fifty-fifty', name: '50/50', icon: 'circle-half-full', color: '#9B59B6' },
    { id: 'popular-answer', name: 'Most popular answer', icon: 'chart-pie', color: '#E91E63' },
  ];

  // Demo badge unlock
  const handleDemoBadgeUnlock = () => {
    const randomBadge = badges[Math.floor(Math.random() * badges.length)];
    setUnlockedBadge(randomBadge);
    setShowBadgeUnlock(true);
  };

  const handleStartQuiz = () => {
    navigation.navigate('QuizPlay', { randomized: true });
  };

  const renderHeader = () => (
    <View style={styles.header}>
      <Pressable onPress={() => navigation.goBack()} style={styles.backButton}>
        <Icon name="arrow-left" size={24} color="#3A2A1E" />
      </Pressable>
      <Text style={styles.headerTitle}>Youth Quiz</Text>
      <Image source={SodeLogo} style={styles.headerLogo} resizeMode="contain" />
    </View>
  );

  const renderProfileCard = () => (
    <Animated.View entering={FadeInDown.duration(400).delay(100)} style={styles.profileCard}>
      {/* Profile Header */}
      <View style={styles.profileHeader}>
        <View style={styles.avatarContainer}>
          <LinearGradient
            colors={['#D4AF37', '#F4D03F']}
            style={styles.avatarGradient}
          >
            <Icon name="account" size={40} color="#FFF" />
          </LinearGradient>
          <View style={styles.streakBadge}>
            <Icon name="fire" size={12} color="#FFF" />
          </View>
        </View>
        <View style={styles.profileInfo}>
          <Text style={styles.profileName}>{userProfile.name}</Text>
          <Text style={styles.bonusSubtext}>Bonus Booster: {userProfile.bonusBooster}</Text>
        </View>
      </View>

      {/* XP Progress Bar */}
      <View style={styles.xpContainer}>
        <View style={styles.xpLabelRow}>
          <Text style={styles.xpLabel}>Experience</Text>
          <Text style={styles.xpText}>{userProfile.xp} / {userProfile.maxXp} XP</Text>
        </View>
        <View style={styles.xpBarTrack}>
          <LinearGradient
            colors={['#D4AF37', '#B8860B']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={[
              styles.xpProgress, 
              { width: `${(userProfile.xp / userProfile.maxXp) * 100}%` }
            ]} 
          />
        </View>
      </View>

      {/* Stats Row */}
      <View style={styles.statsRow}>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{userProfile.gameWins}</Text>
          <Text style={styles.statLabel}>Game Wins</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{userProfile.highestScore}</Text>
          <Text style={styles.statLabel}>Highest Score</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{userProfile.correctAnswers}</Text>
          <Text style={styles.statLabel}>Correct Answers</Text>
        </View>
      </View>
    </Animated.View>
  );

  const renderQuickActions = () => (
    <Animated.View entering={FadeInDown.duration(400).delay(200)} style={styles.quickActionsContainer}>
      {/* Achievements Row */}
      <Pressable style={styles.quickActionCard} onPress={() => setActiveTab('achievements')}>
        <View style={styles.quickActionHeader}>
          <Text style={styles.quickActionTitle}>Achievements</Text>
          <Text style={styles.quickActionCount}>
            {userProfile.achievementsCount}/{userProfile.achievementsTotal}
          </Text>
        </View>
        <View style={styles.achievementIconsRow}>
          {badges.slice(0, 3).map((badge) => {
            const isEarned = userProfile.earnedBadges.includes(badge.id);
            return (
              <View 
                key={badge.id} 
                style={[
                  styles.achievementIcon, 
                  { backgroundColor: isEarned ? badge.color : '#E0E0E0' }
                ]}
              >
                <Icon name={badge.icon} size={18} color={isEarned ? '#FFF' : '#999'} />
              </View>
            );
          })}
        </View>
        <View style={styles.quickActionSeparator} />
        <Text style={styles.viewAllText}>View all</Text>
      </Pressable>

      {/* Inventory Row */}
      <Pressable style={styles.quickActionCard}>
        <View style={styles.quickActionHeader}>
          <Text style={styles.quickActionTitle}>Inventory</Text>
          <Text style={styles.quickActionCount}>
            {userProfile.inventoryCount}/{userProfile.inventoryTotal}
          </Text>
        </View>
        <View style={styles.inventoryIconsRow}>
          {inventoryItems.map((item) => (
            <View 
              key={item.id} 
              style={[styles.inventoryIcon, { backgroundColor: item.color }]}
            >
              <Icon name={item.icon} size={18} color="#FFF" />
            </View>
          ))}
        </View>
        <View style={styles.quickActionSeparator} />
        <Text style={styles.viewAllText}>View all</Text>
      </Pressable>
    </Animated.View>
  );

  const renderTabs = () => (
    <View style={styles.tabContainer}>
      {[
        { key: 'play', label: 'Play', iconActive: 'play-circle', iconInactive: 'play-circle-outline' },
        { key: 'leaderboard', label: 'Leaderboard', iconActive: 'trophy', iconInactive: 'trophy-outline' },
        { key: 'achievements', label: 'Badges', iconActive: 'medal', iconInactive: 'medal-outline' },
      ].map((tab) => {
        const isActive = activeTab === tab.key;
        return (
          <Pressable
            key={tab.key}
            style={[styles.tab, isActive && styles.tabActive]}
            onPress={() => setActiveTab(tab.key as TabType)}
          >
            <Icon 
              name={isActive ? tab.iconActive : tab.iconInactive} 
              size={20} 
              color={isActive ? '#FFF' : '#8B7355'} 
            />
            <Text style={[styles.tabText, isActive && styles.tabTextActive]}>
              {tab.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );

  const renderPlayTab = () => (
    <ScrollView style={styles.contentScroll} showsVerticalScrollIndicator={false}>
      {renderProfileCard()}
      {renderQuickActions()}
      
      {/* Play Button */}
      <Animated.View entering={FadeInUp.duration(400).delay(300)}>
        <Pressable style={styles.playButton} onPress={handleStartQuiz}>
          <LinearGradient
            colors={['#D4AF37', '#B8860B']}
            style={styles.playButtonGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <Icon name="play" size={32} color="#FFF" />
            <Text style={styles.playButtonText}>Start Quiz</Text>
            <Text style={styles.playButtonSubtext}>
              {sampleQuestions.length} randomized questions
            </Text>
          </LinearGradient>
        </Pressable>
      </Animated.View>

      {/* Demo Badge Button */}
      <Pressable style={styles.demoBadgeButton} onPress={handleDemoBadgeUnlock}>
        <Icon name="gift" size={18} color="#D4AF37" />
        <Text style={styles.demoBadgeText}>Demo: Unlock a Badge</Text>
      </Pressable>

      <View style={styles.bottomSpacer} />
    </ScrollView>
  );

  const renderLeaderboardItem = ({ item, index }: { item: LeaderboardEntry; index: number }) => {
    const isTopThree = item.rank <= 3;
    const getRankStyle = () => {
      if (item.rank === 1) return { bg: '#FFD700', icon: 'crown' };
      if (item.rank === 2) return { bg: '#C0C0C0', icon: 'medal' };
      if (item.rank === 3) return { bg: '#CD7F32', icon: 'medal-outline' };
      return { bg: '#E8E0D0', icon: null };
    };
    const rankStyle = getRankStyle();

    return (
      <Animated.View 
        entering={FadeInDown.duration(300).delay(index * 50)}
        style={[styles.leaderboardItem, isTopThree && styles.leaderboardItemTop]}
      >
        {/* Rank */}
        <View style={[styles.rankBadge, { backgroundColor: rankStyle.bg }]}>
          {rankStyle.icon ? (
            <Icon name={rankStyle.icon} size={16} color={item.rank === 1 ? '#3A2A1E' : '#FFF'} />
          ) : (
            <Text style={styles.rankText}>{item.rank}</Text>
          )}
        </View>

        {/* Avatar */}
        <View style={[styles.leaderAvatar, isTopThree && { borderColor: rankStyle.bg }]}>
          <Icon name="account" size={20} color="#FFF" />
        </View>

        {/* Info */}
        <View style={styles.leaderInfo}>
          <Text style={styles.leaderName}>{item.name}</Text>
          <View style={styles.leaderMeta}>
            <Text style={styles.leaderQuizzes}>{item.quizzesCompleted} quizzes</Text>
            <View style={styles.badgesRow}>
              {item.badges.slice(0, 3).map((badgeId, idx) => {
                const badge = badges.find(b => b.id === badgeId);
                return badge ? (
                  <View key={idx} style={[styles.miniBadge, { backgroundColor: badge.color }]}>
                    <Icon name={badge.icon} size={8} color="#FFF" />
                  </View>
                ) : null;
              })}
            </View>
          </View>
        </View>

        {/* Score */}
        <View style={styles.scoreContainer}>
          <Icon name="star" size={14} color="#D4AF37" />
          <Text style={styles.scoreValue}>{item.score}</Text>
        </View>
      </Animated.View>
    );
  };

  const renderLeaderboard = () => (
    <FlatList
      data={sampleLeaderboard}
      renderItem={renderLeaderboardItem}
      keyExtractor={item => item.id}
      contentContainerStyle={styles.leaderboardList}
      showsVerticalScrollIndicator={false}
      ListHeaderComponent={
        <Animated.View entering={FadeIn.duration(400)} style={styles.leaderboardHeader}>
          <View style={styles.leaderboardTrophy}>
            <Icon name="trophy-variant" size={48} color="#D4AF37" />
          </View>
          <Text style={styles.leaderboardTitle}>Weekly Leaderboard</Text>
          <Text style={styles.leaderboardSubtitle}>Top performers this week</Text>
        </Animated.View>
      }
    />
  );

  const renderBadgeCard = ({ item, index }: { item: Badge; index: number }) => {
    const isEarned = userProfile.earnedBadges.includes(item.id);
    
    return (
      <Animated.View 
        entering={FadeInDown.duration(300).delay(index * 50)}
        style={[styles.badgeCard, !isEarned && styles.badgeCardLocked]}
      >
        <Pressable 
          style={styles.badgeCardPressable}
          onPress={() => {
            if (!isEarned) {
              setUnlockedBadge(item);
              setShowBadgeUnlock(true);
            }
          }}
        >
          <View style={[styles.badgeIconLarge, { backgroundColor: isEarned ? item.color : '#CCC' }]}>
            <Icon name={item.icon} size={28} color="#FFF" />
            {!isEarned && (
              <View style={styles.lockIcon}>
                <Icon name="lock" size={12} color="#FFF" />
              </View>
            )}
          </View>
          <Text style={[styles.badgeName, !isEarned && styles.badgeNameLocked]}>
            {item.name}
          </Text>
          <Text style={styles.badgeDescription} numberOfLines={2}>
            {item.description}
          </Text>
          <View style={styles.requirementChip}>
            <Text style={styles.requirementText}>{item.requirement}</Text>
          </View>
        </Pressable>
      </Animated.View>
    );
  };

  const renderAchievements = () => (
    <FlatList
      data={badges}
      renderItem={renderBadgeCard}
      keyExtractor={item => item.id}
      numColumns={2}
      contentContainerStyle={styles.badgesList}
      showsVerticalScrollIndicator={false}
      columnWrapperStyle={styles.badgesColumnWrapper}
      ListHeaderComponent={
        <Animated.View entering={FadeIn.duration(400)} style={styles.achievementsHeader}>
          <Text style={styles.achievementsTitle}>Achievements</Text>
          <Text style={styles.achievementsSubtitle}>
            {userProfile.achievementsCount} of {badges.length} badges earned
          </Text>
        </Animated.View>
      }
    />
  );

  const renderBadgeUnlockModal = () => (
    <Modal
      visible={showBadgeUnlock}
      transparent
      animationType="fade"
      onRequestClose={() => setShowBadgeUnlock(false)}
    >
      <Pressable 
        style={styles.modalOverlay}
        onPress={() => setShowBadgeUnlock(false)}
      >
        <Animated.View 
          entering={ZoomIn.duration(400).springify()}
          style={styles.badgeUnlockModal}
        >
          {/* Birthday Popper Confetti Burst Animation */}
          <ConfettiBurst key={confettiKey} isActive={showBadgeUnlock} />

          {/* Badge with rotation and scale animation */}
          <Text style={styles.unlockTitle}>Badge Unlocked!</Text>
          
          <Animated.View style={[styles.unlockedBadgeContainer, badgeAnimatedStyle]}>
            <LinearGradient
              colors={[unlockedBadge?.color || '#D4AF37', '#FFF9E8']}
              style={styles.unlockedBadgeGradient}
            >
              <View style={[styles.unlockedBadgeIcon, { backgroundColor: unlockedBadge?.color }]}>
                <Icon name={unlockedBadge?.icon || 'star'} size={48} color="#FFF" />
              </View>
            </LinearGradient>
          </Animated.View>

          <Text style={styles.unlockedBadgeName}>{unlockedBadge?.name}</Text>
          <Text style={styles.unlockedBadgeDesc}>{unlockedBadge?.description}</Text>

          <Pressable 
            style={styles.claimButton}
            onPress={() => setShowBadgeUnlock(false)}
          >
            <Text style={styles.claimButtonText}>Claim Reward</Text>
          </Pressable>
        </Animated.View>
      </Pressable>
    </Modal>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {renderHeader()}
      {renderTabs()}
      
      {activeTab === 'play' && renderPlayTab()}
      {activeTab === 'leaderboard' && renderLeaderboard()}
      {activeTab === 'achievements' && renderAchievements()}

      {renderBadgeUnlockModal()}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFEF7',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E8E0D0',
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '600',
    color: '#3A2A1E',
    letterSpacing: -0.3,
  },
  headerLogo: {
    width: 36,
    height: 36,
    borderRadius: 8,
  },
  tabContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 8,
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderRadius: 12,
    backgroundColor: '#FFF9E8',
    gap: 6,
  },
  tabActive: {
    backgroundColor: '#D4AF37',
  },
  tabText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#8B7355',
  },
  tabTextActive: {
    color: '#FFF',
  },
  contentScroll: {
    flex: 1,
  },
  profileCard: {
    margin: 16,
    backgroundColor: '#FFF',
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: '#E8E0D0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarContainer: {
    position: 'relative',
  },
  avatarGradient: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
  streakBadge: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    backgroundColor: '#E74C3C',
    width: 22,
    height: 22,
    borderRadius: 11,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#FFF',
  },
  profileInfo: {
    marginLeft: 16,
    flex: 1,
  },
  profileName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#3A2A1E',
  },
  bonusSubtext: {
    fontSize: 12,
    color: '#A0927D',
    marginTop: 4,
  },
  xpContainer: {
    marginTop: 20,
  },
  xpLabelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  xpLabel: {
    fontSize: 12,
    fontWeight: '500',
    color: '#8B7355',
  },
  xpBarTrack: {
    height: 10,
    backgroundColor: '#F5EFE0',
    borderRadius: 5,
    overflow: 'hidden',
  },
  xpProgress: {
    height: '100%',
    borderRadius: 5,
  },
  xpText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#3A2A1E',
  },
  statsRow: {
    flexDirection: 'row',
    marginTop: 24,
    alignItems: 'center',
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: '#F0EBE0',
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 22,
    fontWeight: '700',
    color: '#3A2A1E',
  },
  statLabel: {
    fontSize: 11,
    fontWeight: '500',
    color: '#A0927D',
    marginTop: 4,
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: '#E8E0D0',
  },
  quickActionsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    gap: 12,
    marginTop: 8,
  },
  quickActionCard: {
    flex: 1,
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E8E0D0',
  },
  quickActionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  quickActionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#3A2A1E',
  },
  quickActionCount: {
    fontSize: 13,
    fontWeight: '600',
    color: '#8B7355',
  },
  achievementIconsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  achievementIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  inventoryIconsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  inventoryIcon: {
    width: 36,
    height: 36,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  quickActionSeparator: {
    height: 1,
    backgroundColor: '#F0EBE0',
    marginTop: 14,
    marginBottom: 4,
  },
  viewAllText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#D4AF37',
    marginTop: 8,
  },
  playButton: {
    marginHorizontal: 16,
    marginTop: 28,
    borderRadius: 20,
    overflow: 'hidden',
    shadowColor: '#B8860B',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 16,
    elevation: 8,
  },
  playButtonGradient: {
    paddingVertical: 28,
    alignItems: 'center',
    flexDirection: 'column',
  },
  playButtonText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFF',
    marginTop: 8,
  },
  playButtonSubtext: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.7)',
    marginTop: 4,
  },
  demoBadgeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 16,
    gap: 6,
  },
  demoBadgeText: {
    fontSize: 13,
    color: '#D4AF37',
    fontWeight: '500',
  },
  bottomSpacer: {
    height: 40,
  },
  // Leaderboard styles
  leaderboardList: {
    padding: 16,
    paddingBottom: 40,
  },
  leaderboardHeader: {
    alignItems: 'center',
    marginBottom: 20,
  },
  leaderboardTrophy: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#FFF9E8',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  leaderboardTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#3A2A1E',
  },
  leaderboardSubtitle: {
    fontSize: 14,
    color: '#8B7355',
    marginTop: 4,
  },
  leaderboardItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#E8E0D0',
  },
  leaderboardItemTop: {
    borderWidth: 2,
    borderColor: '#D4AF37',
  },
  rankBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  rankText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#3A2A1E',
  },
  leaderAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#D4AF37',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 12,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  leaderInfo: {
    flex: 1,
    marginLeft: 12,
  },
  leaderName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#3A2A1E',
  },
  leaderMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
    gap: 8,
  },
  leaderQuizzes: {
    fontSize: 12,
    color: '#8B7355',
  },
  badgesRow: {
    flexDirection: 'row',
    gap: 4,
  },
  miniBadge: {
    width: 16,
    height: 16,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scoreContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  scoreValue: {
    fontSize: 16,
    fontWeight: '700',
    color: '#3A2A1E',
  },
  // Badges styles
  badgesList: {
    padding: 16,
    paddingBottom: 40,
  },
  badgesColumnWrapper: {
    justifyContent: 'space-between',
  },
  achievementsHeader: {
    marginBottom: 16,
  },
  achievementsTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#3A2A1E',
  },
  achievementsSubtitle: {
    fontSize: 14,
    color: '#8B7355',
    marginTop: 4,
  },
  badgeCard: {
    width: (SCREEN_WIDTH - 48) / 2,
    backgroundColor: '#FFF',
    borderRadius: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E8E0D0',
    overflow: 'hidden',
  },
  badgeCardLocked: {
    opacity: 0.7,
  },
  badgeCardPressable: {
    padding: 16,
    alignItems: 'center',
  },
  badgeIconLarge: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  lockIcon: {
    position: 'absolute',
    bottom: -4,
    right: -4,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#8B7355',
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#3A2A1E',
    marginTop: 12,
    textAlign: 'center',
  },
  badgeNameLocked: {
    color: '#8B7355',
  },
  badgeDescription: {
    fontSize: 11,
    color: '#8B7355',
    textAlign: 'center',
    marginTop: 6,
    lineHeight: 14,
  },
  requirementChip: {
    marginTop: 10,
    backgroundColor: '#FFF9E8',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  requirementText: {
    fontSize: 10,
    color: '#8B7355',
    fontWeight: '500',
  },
  // Modal styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeUnlockModal: {
    width: SCREEN_WIDTH * 0.85,
    backgroundColor: '#FFF',
    borderRadius: 24,
    padding: 32,
    alignItems: 'center',
    overflow: 'visible',
  },
  unlockTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#3A2A1E',
    marginBottom: 24,
    zIndex: 10,
  },
  unlockedBadgeContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    zIndex: 10,
  },
  unlockedBadgeGradient: {
    width: 120,
    height: 120,
    borderRadius: 60,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 8,
  },
  unlockedBadgeIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  unlockedBadgeName: {
    fontSize: 20,
    fontWeight: '700',
    color: '#3A2A1E',
    textAlign: 'center',
  },
  unlockedBadgeDesc: {
    fontSize: 14,
    color: '#8B7355',
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 20,
  },
  claimButton: {
    marginTop: 24,
    backgroundColor: '#D4AF37',
    paddingHorizontal: 40,
    paddingVertical: 14,
    borderRadius: 25,
  },
  claimButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFF',
  },
});

export default YouthQuizScreen;
