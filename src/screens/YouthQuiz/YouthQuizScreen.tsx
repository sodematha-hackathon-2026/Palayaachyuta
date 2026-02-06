import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ScrollView,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { quizCategories, badges, sampleLeaderboard, QuizCategory, Badge, LeaderboardEntry } from '@/data/quizData';

type TabType = 'categories' | 'leaderboard' | 'badges';

const YouthQuizScreen = ({ navigation }: any) => {
  const [activeTab, setActiveTab] = useState<TabType>('categories');

  // Mock user stats
  const userStats = {
    totalScore: 1250,
    quizzesCompleted: 25,
    currentStreak: 5,
    rank: 8,
    badgesEarned: ['first-quiz', 'streak-7'],
  };

  const renderHeader = () => (
    <View style={styles.header}>
      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
        <Icon name="arrow-left" size={24} color="#4A3728" />
      </TouchableOpacity>
      <View style={styles.headerCenter}>
        <Text style={styles.headerTitle}>Youth Quiz</Text>
        <Text style={styles.headerSubtitle}>ಯುವ ಪ್ರಶ್ನೋತ್ತರ</Text>
      </View>
      <View style={styles.headerRight} />
    </View>
  );

  const renderUserStats = () => (
    <View style={styles.statsContainer}>
      <View style={styles.statsRow}>
        <View style={styles.statItem}>
          <Icon name="star" size={24} color="#D4AF37" />
          <Text style={styles.statValue}>{userStats.totalScore}</Text>
          <Text style={styles.statLabel}>Points</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Icon name="check-circle" size={24} color="#27AE60" />
          <Text style={styles.statValue}>{userStats.quizzesCompleted}</Text>
          <Text style={styles.statLabel}>Quizzes</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Icon name="fire" size={24} color="#E74C3C" />
          <Text style={styles.statValue}>{userStats.currentStreak}</Text>
          <Text style={styles.statLabel}>Streak</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Icon name="podium" size={24} color="#922B3E" />
          <Text style={styles.statValue}>#{userStats.rank}</Text>
          <Text style={styles.statLabel}>Rank</Text>
        </View>
      </View>
    </View>
  );

  const renderTabs = () => (
    <View style={styles.tabContainer}>
      {[
        { key: 'categories', label: 'Categories', icon: 'folder-multiple' },
        { key: 'leaderboard', label: 'Leaderboard', icon: 'trophy' },
        { key: 'badges', label: 'Badges', icon: 'medal' },
      ].map((tab) => (
        <TouchableOpacity
          key={tab.key}
          style={[styles.tab, activeTab === tab.key && styles.tabActive]}
          onPress={() => setActiveTab(tab.key as TabType)}
        >
          <Icon 
            name={tab.icon} 
            size={18} 
            color={activeTab === tab.key ? '#FFF' : '#4A3728'} 
          />
          <Text style={[styles.tabText, activeTab === tab.key && styles.tabTextActive]}>
            {tab.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );

  const renderCategoryCard = ({ item }: { item: QuizCategory }) => (
    <TouchableOpacity 
      style={styles.categoryCard}
      onPress={() => navigation.navigate('QuizPlay', { category: item })}
    >
      <View style={[styles.categoryIcon, { backgroundColor: item.color }]}>
        <Icon name={item.icon} size={32} color="#FFF" />
      </View>
      <View style={styles.categoryInfo}>
        <Text style={styles.categoryName}>{item.name}</Text>
        <Text style={styles.categoryNameKannada}>{item.nameKannada}</Text>
        <Text style={styles.categoryDescription} numberOfLines={2}>
          {item.description}
        </Text>
        <View style={styles.categoryMeta}>
          <Icon name="help-circle" size={14} color="#8B7355" />
          <Text style={styles.categoryQuestions}>{item.questionsCount} questions</Text>
        </View>
      </View>
      <Icon name="chevron-right" size={24} color="#D4AF37" />
    </TouchableOpacity>
  );

  const renderLeaderboardItem = ({ item, index }: { item: LeaderboardEntry; index: number }) => {
    const getRankIcon = () => {
      if (item.rank === 1) return <Icon name="trophy" size={24} color="#FFD700" />;
      if (item.rank === 2) return <Icon name="trophy" size={24} color="#C0C0C0" />;
      if (item.rank === 3) return <Icon name="trophy" size={24} color="#CD7F32" />;
      return <Text style={styles.rankNumber}>#{item.rank}</Text>;
    };

    return (
      <View style={[styles.leaderboardItem, item.rank <= 3 && styles.topThreeItem]}>
        <View style={styles.rankContainer}>
          {getRankIcon()}
        </View>
        <View style={styles.leaderAvatar}>
          <Icon name="account" size={24} color="#FFF" />
        </View>
        <View style={styles.leaderInfo}>
          <Text style={styles.leaderName}>{item.name}</Text>
          <View style={styles.leaderMeta}>
            <Text style={styles.leaderQuizzes}>{item.quizzesCompleted} quizzes</Text>
            <View style={styles.badgeRow}>
              {item.badges.slice(0, 3).map((badgeId, idx) => {
                const badge = badges.find(b => b.id === badgeId);
                return badge ? (
                  <View key={idx} style={[styles.miniBadge, { backgroundColor: badge.color }]}>
                    <Icon name={badge.icon} size={10} color="#FFF" />
                  </View>
                ) : null;
              })}
            </View>
          </View>
        </View>
        <View style={styles.scoreContainer}>
          <Icon name="star" size={16} color="#D4AF37" />
          <Text style={styles.scoreText}>{item.score}</Text>
        </View>
      </View>
    );
  };

  const renderBadgeCard = ({ item }: { item: Badge }) => {
    const isEarned = userStats.badgesEarned.includes(item.id);
    
    return (
      <View style={[styles.badgeCard, !isEarned && styles.badgeCardLocked]}>
        <View style={[styles.badgeIcon, { backgroundColor: isEarned ? item.color : '#CCC' }]}>
          <Icon name={item.icon} size={28} color="#FFF" />
          {!isEarned && (
            <View style={styles.lockOverlay}>
              <Icon name="lock" size={14} color="#FFF" />
            </View>
          )}
        </View>
        <Text style={[styles.badgeName, !isEarned && styles.badgeNameLocked]}>
          {item.name}
        </Text>
        <Text style={styles.badgeNameKannada}>{item.nameKannada}</Text>
        <Text style={styles.badgeDescription} numberOfLines={2}>
          {item.description}
        </Text>
        <View style={styles.requirementBadge}>
          <Text style={styles.requirementText}>{item.requirement}</Text>
        </View>
      </View>
    );
  };

  const renderCategories = () => (
    <FlatList
      data={quizCategories}
      renderItem={renderCategoryCard}
      keyExtractor={item => item.id}
      contentContainerStyle={styles.listContent}
      showsVerticalScrollIndicator={false}
    />
  );

  const renderLeaderboard = () => (
    <FlatList
      data={sampleLeaderboard}
      renderItem={renderLeaderboardItem}
      keyExtractor={item => item.id}
      contentContainerStyle={styles.listContent}
      showsVerticalScrollIndicator={false}
      ListHeaderComponent={
        <View style={styles.leaderboardHeader}>
          <Icon name="trophy-variant" size={40} color="#D4AF37" />
          <Text style={styles.leaderboardTitle}>Weekly Leaderboard</Text>
          <Text style={styles.leaderboardSubtitle}>Top performers this week</Text>
        </View>
      }
    />
  );

  const renderBadges = () => (
    <FlatList
      data={badges}
      renderItem={renderBadgeCard}
      keyExtractor={item => item.id}
      numColumns={2}
      contentContainerStyle={styles.badgesListContent}
      showsVerticalScrollIndicator={false}
      columnWrapperStyle={styles.badgesRow}
    />
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {renderHeader()}
      {renderUserStats()}
      {renderTabs()}
      
      {activeTab === 'categories' && renderCategories()}
      {activeTab === 'leaderboard' && renderLeaderboard()}
      {activeTab === 'badges' && renderBadges()}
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
    borderBottomColor: '#F0E6D3',
  },
  backButton: {
    padding: 8,
  },
  headerCenter: {
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#4A3728',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#8B7355',
  },
  headerRight: {
    width: 40,
  },
  statsContainer: {
    backgroundColor: '#FFF',
    margin: 16,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#F0E6D3',
    shadowColor: '#4A3728',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statValue: {
    fontSize: 20,
    fontWeight: '700',
    color: '#4A3728',
    marginTop: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#8B7355',
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: '#F0E6D3',
  },
  tabContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingBottom: 12,
    gap: 8,
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: '#FFF9E8',
    borderWidth: 1,
    borderColor: '#D4AF37',
    gap: 6,
  },
  tabActive: {
    backgroundColor: '#922B3E',
    borderColor: '#922B3E',
  },
  tabText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#4A3728',
  },
  tabTextActive: {
    color: '#FFF',
  },
  listContent: {
    padding: 16,
    paddingBottom: 24,
  },
  categoryCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#F0E6D3',
    shadowColor: '#4A3728',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  categoryIcon: {
    width: 60,
    height: 60,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  categoryInfo: {
    flex: 1,
    marginLeft: 16,
  },
  categoryName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#4A3728',
  },
  categoryNameKannada: {
    fontSize: 13,
    color: '#8B7355',
    marginTop: 2,
  },
  categoryDescription: {
    fontSize: 12,
    color: '#8B7355',
    marginTop: 4,
    lineHeight: 16,
  },
  categoryMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
    gap: 4,
  },
  categoryQuestions: {
    fontSize: 12,
    color: '#8B7355',
  },
  leaderboardHeader: {
    alignItems: 'center',
    paddingVertical: 20,
    marginBottom: 12,
  },
  leaderboardTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#4A3728',
    marginTop: 12,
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
    borderRadius: 12,
    padding: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#F0E6D3',
  },
  topThreeItem: {
    borderColor: '#D4AF37',
    borderWidth: 2,
  },
  rankContainer: {
    width: 40,
    alignItems: 'center',
  },
  rankNumber: {
    fontSize: 16,
    fontWeight: '700',
    color: '#8B7355',
  },
  leaderAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#D4AF37',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  leaderInfo: {
    flex: 1,
    marginLeft: 12,
  },
  leaderName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#4A3728',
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
  badgeRow: {
    flexDirection: 'row',
    gap: 4,
  },
  miniBadge: {
    width: 18,
    height: 18,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scoreContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  scoreText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#4A3728',
  },
  badgesListContent: {
    padding: 16,
    paddingBottom: 24,
  },
  badgesRow: {
    justifyContent: 'space-between',
  },
  badgeCard: {
    width: '48%',
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#F0E6D3',
  },
  badgeCardLocked: {
    opacity: 0.7,
  },
  badgeIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  lockOverlay: {
    position: 'absolute',
    bottom: -4,
    right: -4,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#8B7355',
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#4A3728',
    marginTop: 12,
    textAlign: 'center',
  },
  badgeNameLocked: {
    color: '#8B7355',
  },
  badgeNameKannada: {
    fontSize: 11,
    color: '#8B7355',
    marginTop: 2,
  },
  badgeDescription: {
    fontSize: 11,
    color: '#8B7355',
    textAlign: 'center',
    marginTop: 6,
    lineHeight: 14,
  },
  requirementBadge: {
    marginTop: 8,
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
});

export default YouthQuizScreen;
