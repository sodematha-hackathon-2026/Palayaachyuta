import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  StatusBar,
  Pressable,
  FlatList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Animated, { FadeInDown, FadeIn } from 'react-native-reanimated';

import { AppHeader } from '@/components/molecules/AppHeader';
import { 
  chapters, 
  shlokas, 
  pravachanas, 
  akhyanaInfo,
  Chapter,
  Shloka,
  PravachanaItem,
} from '@/data/akhyanaData';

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
  saffron: '#FF6B35',
};

type TabType = 'about' | 'chapters' | 'pravachanas';

interface ChapterCardProps {
  chapter: Chapter;
  index: number;
  onPress: () => void;
}

const ChapterCard: React.FC<ChapterCardProps> = ({ chapter, index, onPress }) => (
  <Animated.View entering={FadeInDown.duration(300).delay(index * 80)}>
    <Pressable style={styles.chapterCard} onPress={onPress}>
      <View style={styles.chapterNumber}>
        <Text style={styles.chapterNumberText}>{chapter.number}</Text>
      </View>
      <View style={styles.chapterContent}>
        <Text style={styles.chapterTitle}>{chapter.titleKannada}</Text>
        <Text style={styles.chapterTitleEn}>{chapter.title}</Text>
        <Text style={styles.chapterDesc}>{chapter.description}</Text>
        <View style={styles.chapterMeta}>
          <Icon name="script-text" size={14} color={COLORS.brownLight} />
          <Text style={styles.chapterMetaText}>{chapter.shlokaCount} Shlokas</Text>
        </View>
      </View>
      <Icon name="chevron-right" size={24} color={COLORS.brownLight} />
    </Pressable>
  </Animated.View>
);

interface ShlokaViewProps {
  shloka: Shloka;
  index: number;
}

const ShlokaView: React.FC<ShlokaViewProps> = ({ shloka, index }) => (
  <Animated.View 
    entering={FadeInDown.duration(300).delay(index * 60)}
    style={styles.shlokaCard}
  >
    <View style={styles.shlokaHeader}>
      <View style={styles.shlokaNum}>
        <Text style={styles.shlokaNumText}>{shloka.verseNumber}</Text>
      </View>
      <Pressable style={styles.audioBtn}>
        <Icon name="play-circle" size={28} color={COLORS.gold} />
      </Pressable>
    </View>
    
    <Text style={styles.shlokaKannada}>{shloka.kannada}</Text>
    <Text style={styles.shlokaSanskrit}>{shloka.sanskrit}</Text>
    
    <View style={styles.meaningBox}>
      <Text style={styles.meaningLabel}>Meaning:</Text>
      <Text style={styles.meaningText}>{shloka.meaning}</Text>
    </View>
  </Animated.View>
);

interface PravachanaCardProps {
  pravachana: PravachanaItem;
  index: number;
}

const PravachanaCard: React.FC<PravachanaCardProps> = ({ pravachana, index }) => (
  <Animated.View 
    entering={FadeInDown.duration(300).delay(index * 80)}
    style={styles.pravachanaCard}
  >
    <View style={styles.pravachanaIcon}>
      <Icon name="microphone" size={24} color={COLORS.gold} />
    </View>
    <View style={styles.pravachanaContent}>
      <Text style={styles.pravachanaTitle}>{pravachana.titleKannada}</Text>
      <Text style={styles.pravchanaTitleEn}>{pravachana.title}</Text>
      <Text style={styles.pravchanaSpeaker}>{pravachana.speakerKannada}</Text>
      <View style={styles.pravachanaMeta}>
        <Icon name="clock-outline" size={14} color={COLORS.brownLight} />
        <Text style={styles.pravachanaMetaText}>{pravachana.duration}</Text>
        {pravachana.chapterRef && (
          <>
            <Icon name="book-open-variant" size={14} color={COLORS.brownLight} style={{ marginLeft: 12 }} />
            <Text style={styles.pravachanaMetaText}>Chapter {pravachana.chapterRef}</Text>
          </>
        )}
      </View>
    </View>
    <Pressable style={styles.playBtn}>
      <Icon name="play" size={20} color={COLORS.white} />
    </Pressable>
  </Animated.View>
);

const AkhyanaMandiraScreen: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('about');
  const [selectedChapter, setSelectedChapter] = useState<number | null>(null);

  const getChapterShlokas = (chapterNum: number) => {
    return shlokas.filter(s => s.chapter === chapterNum);
  };

  const renderAboutTab = () => (
    <ScrollView showsVerticalScrollIndicator={false}>
      <Animated.View entering={FadeIn.duration(400)} style={styles.aboutCard}>
        <View style={styles.aboutHeader}>
          <View style={styles.aboutIconBg}>
            <Icon name="book-open-page-variant" size={32} color={COLORS.saffron} />
          </View>
          <View style={styles.aboutHeaderText}>
            <Text style={styles.aboutTitleKn}>{akhyanaInfo.titleKannada}</Text>
            <Text style={styles.aboutTitle}>{akhyanaInfo.title}</Text>
          </View>
        </View>
        
        <View style={styles.authorBox}>
          <Icon name="account-edit" size={18} color={COLORS.gold} />
          <Text style={styles.authorText}>{akhyanaInfo.authorKannada}</Text>
        </View>
        
        <Text style={styles.aboutDescKn}>{akhyanaInfo.descriptionKannada}</Text>
        <Text style={styles.aboutDesc}>{akhyanaInfo.description}</Text>
        
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Icon name="book-multiple" size={22} color={COLORS.gold} />
            <Text style={styles.statValue}>{akhyanaInfo.chapterCount}</Text>
            <Text style={styles.statLabel}>Chapters</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Icon name="script-text" size={22} color={COLORS.gold} />
            <Text style={styles.statValue}>{akhyanaInfo.totalShlokas}</Text>
            <Text style={styles.statLabel}>Shlokas</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Icon name="microphone" size={22} color={COLORS.gold} />
            <Text style={styles.statValue}>{pravachanas.length}</Text>
            <Text style={styles.statLabel}>Pravachanas</Text>
          </View>
        </View>
      </Animated.View>
      
      <View style={styles.bottomPadding} />
    </ScrollView>
  );

  const renderChaptersTab = () => {
    if (selectedChapter !== null) {
      const chapterInfo = chapters.find(c => c.number === selectedChapter);
      const chapterShlokas = getChapterShlokas(selectedChapter);
      
      return (
        <View style={{ flex: 1 }}>
          <Pressable 
            style={styles.backToChapters}
            onPress={() => setSelectedChapter(null)}
          >
            <Icon name="arrow-left" size={20} color={COLORS.brown} />
            <Text style={styles.backText}>All Chapters</Text>
          </Pressable>
          
          <View style={styles.selectedChapterHeader}>
            <Text style={styles.selectedChapterTitle}>{chapterInfo?.titleKannada}</Text>
            <Text style={styles.selectedChapterSubtitle}>{chapterInfo?.title}</Text>
          </View>
          
          <FlatList
            data={chapterShlokas}
            keyExtractor={(item) => item.id}
            renderItem={({ item, index }) => (
              <ShlokaView shloka={item} index={index} />
            )}
            contentContainerStyle={styles.shlokasList}
            showsVerticalScrollIndicator={false}
          />
        </View>
      );
    }
    
    return (
      <FlatList
        data={chapters}
        keyExtractor={(item) => `ch-${item.number}`}
        renderItem={({ item, index }) => (
          <ChapterCard 
            chapter={item} 
            index={index}
            onPress={() => setSelectedChapter(item.number)}
          />
        )}
        contentContainerStyle={styles.chaptersList}
        showsVerticalScrollIndicator={false}
      />
    );
  };

  const renderPravachanasTab = () => (
    <FlatList
      data={pravachanas}
      keyExtractor={(item) => item.id}
      renderItem={({ item, index }) => (
        <PravachanaCard pravachana={item} index={index} />
      )}
      contentContainerStyle={styles.pravachanasList}
      showsVerticalScrollIndicator={false}
    />
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
      <AppHeader title="Akhyana Mandira" showBackButton />

      {/* Tabs */}
      <View style={styles.tabsContainer}>
        <Pressable 
          style={[styles.tab, activeTab === 'about' && styles.tabActive]}
          onPress={() => setActiveTab('about')}
        >
          <Icon 
            name="information" 
            size={18} 
            color={activeTab === 'about' ? COLORS.white : COLORS.brown} 
          />
          <Text style={[styles.tabText, activeTab === 'about' && styles.tabTextActive]}>
            About
          </Text>
        </Pressable>
        
        <Pressable 
          style={[styles.tab, activeTab === 'chapters' && styles.tabActive]}
          onPress={() => { setActiveTab('chapters'); setSelectedChapter(null); }}
        >
          <Icon 
            name="book-open-variant" 
            size={18} 
            color={activeTab === 'chapters' ? COLORS.white : COLORS.brown} 
          />
          <Text style={[styles.tabText, activeTab === 'chapters' && styles.tabTextActive]}>
            Shlokas
          </Text>
        </Pressable>
        
        <Pressable 
          style={[styles.tab, activeTab === 'pravachanas' && styles.tabActive]}
          onPress={() => setActiveTab('pravachanas')}
        >
          <Icon 
            name="microphone" 
            size={18} 
            color={activeTab === 'pravachanas' ? COLORS.white : COLORS.brown} 
          />
          <Text style={[styles.tabText, activeTab === 'pravachanas' && styles.tabTextActive]}>
            Discourses
          </Text>
        </Pressable>
      </View>

      {/* Content */}
      <View style={styles.content}>
        {activeTab === 'about' && renderAboutTab()}
        {activeTab === 'chapters' && renderChaptersTab()}
        {activeTab === 'pravachanas' && renderPravachanasTab()}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  tabsContainer: {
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
    paddingHorizontal: 8,
    borderRadius: 10,
    backgroundColor: COLORS.cream,
    gap: 6,
  },
  tabActive: {
    backgroundColor: COLORS.gold,
  },
  tabText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.brown,
  },
  tabTextActive: {
    color: COLORS.white,
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
  },
  // About Tab
  aboutCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginTop: 8,
  },
  aboutHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    marginBottom: 16,
  },
  aboutIconBg: {
    width: 60,
    height: 60,
    borderRadius: 16,
    backgroundColor: `${COLORS.saffron}15`,
    alignItems: 'center',
    justifyContent: 'center',
  },
  aboutHeaderText: {
    flex: 1,
  },
  aboutTitleKn: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.brown,
    marginBottom: 2,
  },
  aboutTitle: {
    fontSize: 14,
    color: COLORS.brownLight,
    fontStyle: 'italic',
  },
  authorBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: `${COLORS.gold}12`,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    alignSelf: 'flex-start',
    marginBottom: 16,
  },
  authorText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.brown,
  },
  aboutDescKn: {
    fontSize: 14,
    color: COLORS.text,
    lineHeight: 22,
    marginBottom: 12,
  },
  aboutDesc: {
    fontSize: 13,
    color: COLORS.textLight,
    lineHeight: 20,
    marginBottom: 20,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    backgroundColor: COLORS.cream,
    borderRadius: 12,
    paddingVertical: 16,
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statValue: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.brown,
    marginTop: 6,
  },
  statLabel: {
    fontSize: 11,
    color: COLORS.brownLight,
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: COLORS.border,
  },
  // Chapters Tab
  chaptersList: {
    paddingTop: 8,
    paddingBottom: 100,
  },
  chapterCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  chapterNumber: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: COLORS.gold,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  chapterNumberText: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.white,
  },
  chapterContent: {
    flex: 1,
  },
  chapterTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.brown,
    marginBottom: 2,
  },
  chapterTitleEn: {
    fontSize: 12,
    color: COLORS.brownLight,
    fontStyle: 'italic',
    marginBottom: 4,
  },
  chapterDesc: {
    fontSize: 11,
    color: COLORS.textLight,
    marginBottom: 6,
  },
  chapterMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  chapterMetaText: {
    fontSize: 11,
    color: COLORS.brownLight,
  },
  backToChapters: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 8,
  },
  backText: {
    fontSize: 14,
    color: COLORS.brown,
    fontWeight: '500',
  },
  selectedChapterHeader: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    marginBottom: 8,
  },
  selectedChapterTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.brown,
  },
  selectedChapterSubtitle: {
    fontSize: 13,
    color: COLORS.brownLight,
    fontStyle: 'italic',
  },
  shlokasList: {
    paddingBottom: 100,
  },
  shlokaCard: {
    backgroundColor: COLORS.white,
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  shlokaHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  shlokaNum: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.saffron,
    alignItems: 'center',
    justifyContent: 'center',
  },
  shlokaNumText: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.white,
  },
  audioBtn: {
    padding: 4,
  },
  shlokaKannada: {
    fontSize: 15,
    color: COLORS.brown,
    lineHeight: 26,
    marginBottom: 10,
    fontWeight: '500',
  },
  shlokaSanskrit: {
    fontSize: 14,
    color: COLORS.textLight,
    lineHeight: 24,
    marginBottom: 12,
    fontStyle: 'italic',
  },
  meaningBox: {
    backgroundColor: COLORS.cream,
    borderRadius: 10,
    padding: 12,
    borderLeftWidth: 3,
    borderLeftColor: COLORS.gold,
  },
  meaningLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.brownLight,
    marginBottom: 4,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  meaningText: {
    fontSize: 13,
    color: COLORS.text,
    lineHeight: 20,
  },
  // Pravachanas Tab
  pravachanasList: {
    paddingTop: 8,
    paddingBottom: 100,
  },
  pravachanaCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  pravachanaIcon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: `${COLORS.gold}15`,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  pravachanaContent: {
    flex: 1,
  },
  pravachanaTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.brown,
    marginBottom: 2,
  },
  pravchanaTitleEn: {
    fontSize: 11,
    color: COLORS.brownLight,
    fontStyle: 'italic',
    marginBottom: 4,
  },
  pravchanaSpeaker: {
    fontSize: 12,
    color: COLORS.textLight,
    marginBottom: 6,
  },
  pravachanaMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  pravachanaMetaText: {
    fontSize: 11,
    color: COLORS.brownLight,
  },
  playBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.gold,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  bottomPadding: {
    height: 80,
  },
});

export default AkhyanaMandiraScreen;
