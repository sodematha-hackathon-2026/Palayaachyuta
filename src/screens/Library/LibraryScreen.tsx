import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  StatusBar,
  Dimensions,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';

import { AppHeader } from '@/components/molecules/AppHeader';
import { stotrasData } from '@/data/stotras';
import { pravachanaData, publicationsData, referenceData } from '@/data/libraryData';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 48) / 2;

// App color palette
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
  border: '#F0EBE0',
  cardShadow: '#4A3728',
};

interface CategoryCardProps {
  title: string;
  titleKannada: string;
  icon: string;
  count: number;
  gradientColors: string[];
  onPress: () => void;
}

const CategoryCard: React.FC<CategoryCardProps> = ({
  title,
  titleKannada,
  icon,
  count,
  gradientColors,
  onPress,
}) => (
  <Pressable
    style={({ pressed }) => [
      styles.categoryCard,
      pressed && styles.categoryCardPressed,
    ]}
    onPress={onPress}
  >
    <LinearGradient
      colors={gradientColors}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.categoryGradient}
    >
      <View style={styles.categoryIconContainer}>
        <Icon name={icon} size={32} color={COLORS.white} />
      </View>
      <View style={styles.categoryContent}>
        <Text style={styles.categoryTitle}>{title}</Text>
        <Text style={styles.categoryTitleKannada}>{titleKannada}</Text>
        <Text style={styles.categoryCount}>{count} items</Text>
      </View>
      <View style={styles.categoryArrow}>
        <Icon name="chevron-right" size={24} color="rgba(255,255,255,0.8)" />
      </View>
    </LinearGradient>
  </Pressable>
);

interface FeaturedItemProps {
  title: string;
  subtitle: string;
  icon: string;
  onPress: () => void;
}

const FeaturedItem: React.FC<FeaturedItemProps> = ({
  title,
  subtitle,
  icon,
  onPress,
}) => (
  <Pressable
    style={({ pressed }) => [
      styles.featuredItem,
      pressed && styles.featuredItemPressed,
    ]}
    onPress={onPress}
  >
    <View style={styles.featuredIcon}>
      <Icon name={icon} size={24} color={COLORS.gold} />
    </View>
    <View style={styles.featuredContent}>
      <Text style={styles.featuredTitle} numberOfLines={1}>{title}</Text>
      <Text style={styles.featuredSubtitle} numberOfLines={1}>{subtitle}</Text>
    </View>
    <Icon name="play-circle" size={28} color={COLORS.gold} />
  </Pressable>
);

const LibraryScreen: React.FC = () => {
  const navigation = useNavigation<any>();

  const categories = [
    {
      id: 'stotras',
      title: 'Stotras',
      titleKannada: 'ಸ್ತೋತ್ರಗಳು',
      icon: 'script-text',
      count: stotrasData.length,
      gradientColors: ['#D4AF37', '#B8962F'],
      onPress: () => navigation.navigate('StotraList'),
    },
    {
      id: 'pravachana',
      title: 'Pravachana',
      titleKannada: 'ಪ್ರವಚನ',
      icon: 'microphone',
      count: pravachanaData.length,
      gradientColors: ['#6B5344', '#4A3728'],
      onPress: () => navigation.navigate('PravachanaList'),
    },
    {
      id: 'publications',
      title: 'Publications',
      titleKannada: 'ಪ್ರಕಟಣೆಗಳು',
      icon: 'book-open-variant',
      count: publicationsData.length,
      gradientColors: ['#A08060', '#8B7355'],
      onPress: () => navigation.navigate('PublicationsList'),
    },
    {
      id: 'reference',
      title: 'Reference',
      titleKannada: 'ಉಲ್ಲೇಖ',
      icon: 'file-document-multiple',
      count: referenceData.length,
      gradientColors: ['#D4B36A', '#C4A35A'],
      onPress: () => navigation.navigate('ReferenceList'),
    },
  ];

  // Get featured stotras
  const featuredStotras = stotrasData.filter(s => s.featured).slice(0, 3);

  const handleStotraPress = (stotra: any) => {
    navigation.navigate('StotraDetail', { stotra });
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
      
      {/* Header */}
      <AppHeader title="ಗ್ರಂಥಾಲಯ" showLanguageToggle={false} />

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Hero Section */}
        <View style={styles.heroSection}>
          <View style={styles.heroIconWrapper}>
            <Icon name="library" size={36} color={COLORS.gold} />
          </View>
          <Text style={styles.heroTitle}>Matha Library</Text>
          <Text style={styles.heroSubtitle}>
            Explore stotras, pravachanas, and sacred texts
          </Text>
        </View>

        {/* Categories Grid */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Browse Categories</Text>
          </View>
          <View style={styles.categoriesGrid}>
            {categories.map((category) => (
              <CategoryCard
                key={category.id}
                title={category.title}
                titleKannada={category.titleKannada}
                icon={category.icon}
                count={category.count}
                gradientColors={category.gradientColors}
                onPress={category.onPress}
              />
            ))}
          </View>
        </View>

        {/* Featured Stotras */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Featured Stotras</Text>
            <Pressable 
              style={styles.seeAllButton}
              onPress={() => navigation.navigate('StotraList')}
            >
              <Text style={styles.seeAllText}>See All</Text>
              <Icon name="chevron-right" size={18} color={COLORS.gold} />
            </Pressable>
          </View>
          <View style={styles.featuredList}>
            {featuredStotras.map((stotra) => (
              <FeaturedItem
                key={stotra.id}
                title={stotra.title}
                subtitle={stotra.author || stotra.duration || ''}
                icon="music"
                onPress={() => handleStotraPress(stotra)}
              />
            ))}
          </View>
        </View>

        {/* Quick Stats */}
        <View style={styles.statsSection}>
          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              <Icon name="music-box-multiple" size={24} color={COLORS.gold} />
              <Text style={styles.statNumber}>{stotrasData.length}</Text>
              <Text style={styles.statLabel}>Stotras</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Icon name="microphone" size={24} color={COLORS.brown} />
              <Text style={styles.statNumber}>{pravachanaData.length}</Text>
              <Text style={styles.statLabel}>Pravachanas</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Icon name="book-open-page-variant" size={24} color={COLORS.brownLight} />
              <Text style={styles.statNumber}>{publicationsData.length + referenceData.length}</Text>
              <Text style={styles.statLabel}>Books</Text>
            </View>
          </View>
        </View>

        <View style={styles.bottomPadding} />
      </ScrollView>
    </View>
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
    paddingBottom: 20,
  },
  heroSection: {
    alignItems: 'center',
    paddingVertical: 24,
    paddingHorizontal: 20,
    backgroundColor: COLORS.cream,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  heroIconWrapper: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: `${COLORS.gold}15`,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  heroTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.brown,
    marginBottom: 6,
  },
  heroSubtitle: {
    fontSize: 14,
    color: COLORS.textLight,
    textAlign: 'center',
  },
  section: {
    marginTop: 24,
    paddingHorizontal: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.brown,
  },
  seeAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  seeAllText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.gold,
    marginRight: 2,
  },
  categoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  categoryCard: {
    width: CARD_WIDTH,
    marginBottom: 12,
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: COLORS.cardShadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
  categoryCardPressed: {
    opacity: 0.9,
    transform: [{ scale: 0.98 }],
  },
  categoryGradient: {
    padding: 16,
    minHeight: 120,
  },
  categoryIconContainer: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  categoryContent: {
    flex: 1,
  },
  categoryTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.white,
    marginBottom: 2,
  },
  categoryTitleKannada: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.85)',
    marginBottom: 4,
  },
  categoryCount: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.7)',
  },
  categoryArrow: {
    position: 'absolute',
    right: 12,
    top: 16,
  },
  featuredList: {
    gap: 10,
  },
  featuredItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: COLORS.cardShadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  featuredItemPressed: {
    backgroundColor: COLORS.cream,
  },
  featuredIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: `${COLORS.gold}18`,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  featuredContent: {
    flex: 1,
  },
  featuredTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 3,
  },
  featuredSubtitle: {
    fontSize: 13,
    color: COLORS.textLight,
  },
  statsSection: {
    marginTop: 28,
    paddingHorizontal: 16,
  },
  statsContainer: {
    flexDirection: 'row',
    backgroundColor: COLORS.cream,
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 22,
    fontWeight: '700',
    color: COLORS.brown,
    marginTop: 8,
    marginBottom: 2,
  },
  statLabel: {
    fontSize: 12,
    color: COLORS.textLight,
  },
  statDivider: {
    width: 1,
    backgroundColor: COLORS.border,
    marginHorizontal: 8,
  },
  bottomPadding: {
    height: 100,
  },
});

export default LibraryScreen;
