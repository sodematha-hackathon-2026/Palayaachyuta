import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  StatusBar,
  Pressable,
  TextInput,
  Modal,
  Dimensions,
  ActivityIndicator,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Animated, { FadeInDown, FadeIn } from 'react-native-reanimated';
import Pdf from 'react-native-pdf';

import { AppHeader } from '@/components/molecules/AppHeader';
import { 
  scholarlyTexts, 
  ScholarlyText,
} from '@/data/vidwatData';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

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

// PDF source - using bundled android asset
const getPdfSource = () => {
  if (Platform.OS === 'android') {
    return { uri: 'bundle-assets://Vaibhavotsava_Hackathon_Requirements.pdf', cache: true };
  }
  return { uri: 'Vaibhavotsava_Hackathon_Requirements.pdf', cache: true };
};

interface TextCardProps {
  text: ScholarlyText;
  index: number;
  onPress: () => void;
}

const TextCard: React.FC<TextCardProps> = ({ text, index, onPress }) => {
  return (
    <Animated.View entering={FadeInDown.duration(300).delay(index * 60)}>
      <Pressable style={styles.textCard} onPress={onPress}>
        {/* Book Icon */}
        <View style={styles.bookIconContainer}>
          <View style={styles.bookIcon}>
            <Icon name="book-open-page-variant" size={24} color={COLORS.gold} />
          </View>
        </View>

        {/* Content */}
        <View style={styles.cardContent}>
          <Text style={styles.textTitle}>{text.title}</Text>
          <Text style={styles.authorText}>by {text.author}</Text>
          <Text style={styles.textDesc} numberOfLines={2}>{text.description}</Text>
          
          <View style={styles.cardFooter}>
            {text.chapterCount && (
              <View style={styles.chapterPill}>
                <Icon name="layers-outline" size={12} color={COLORS.brownLight} />
                <Text style={styles.chapterText}>{text.chapterCount} chapters</Text>
              </View>
            )}
            <View style={styles.readBtn}>
              <Text style={styles.readBtnText}>Read</Text>
              <Icon name="arrow-right" size={14} color={COLORS.gold} />
            </View>
          </View>
        </View>
      </Pressable>
    </Animated.View>
  );
};

interface PDFReaderModalProps {
  visible: boolean;
  text: ScholarlyText | null;
  onClose: () => void;
}

const PDFReaderModal: React.FC<PDFReaderModalProps> = ({ visible, text, onClose }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(true);

  if (!text) return null;

  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
      <SafeAreaView style={styles.pdfContainer}>
        {/* Header */}
        <View style={styles.pdfHeader}>
          <Pressable onPress={onClose} style={styles.pdfBackBtn}>
            <Icon name="arrow-left" size={24} color={COLORS.brown} />
          </Pressable>
          <View style={styles.pdfTitleContainer}>
            <Text style={styles.pdfTitle} numberOfLines={1}>{text.title}</Text>
            <Text style={styles.pdfSubtitle}>{text.author}</Text>
          </View>
          {totalPages > 0 && (
            <View style={styles.pageIndicator}>
              <Text style={styles.pageIndicatorText}>{currentPage} / {totalPages}</Text>
            </View>
          )}
        </View>

        {/* PDF Viewer */}
        <View style={styles.pdfWrapper}>
          {loading && (
            <View style={styles.loadingOverlay}>
              <ActivityIndicator size="large" color={COLORS.gold} />
              <Text style={styles.loadingText}>Loading PDF...</Text>
            </View>
          )}
          <Pdf
            source={getPdfSource()}
            style={styles.pdf}
            onLoadComplete={(numberOfPages) => {
              setTotalPages(numberOfPages);
              setLoading(false);
            }}
            onPageChanged={(page) => setCurrentPage(page)}
            onError={(error) => {
              console.log('PDF Error:', error);
              setLoading(false);
            }}
            enablePaging={true}
            horizontal={false}
            fitPolicy={0}
            spacing={10}
          />
        </View>
      </SafeAreaView>
    </Modal>
  );
};

const VidwatScreen: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedText, setSelectedText] = useState<ScholarlyText | null>(null);
  const [showPDF, setShowPDF] = useState(false);

  const filteredTexts = scholarlyTexts.filter(text => {
    if (searchQuery === '') return true;
    return (
      text.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      text.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
      text.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()))
    );
  });

  const handleTextPress = (text: ScholarlyText) => {
    setSelectedText(text);
    setShowPDF(true);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
      <AppHeader title="Scholarly Works" showBackButton />

      <ScrollView 
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Hero Section */}
        <Animated.View entering={FadeIn.duration(500)} style={styles.heroSection}>
          <View style={styles.heroIcon}>
            <Icon name="school" size={32} color={COLORS.gold} />
          </View>
          <Text style={styles.heroTitle}>Vidwat Vibhaga</Text>
          <Text style={styles.heroSubtitle}>
            Sacred texts and scholarly works of the Madhwa tradition
          </Text>
        </Animated.View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <View style={styles.searchBar}>
            <Icon name="magnify" size={20} color={COLORS.brownLight} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search by title, author or topic..."
              placeholderTextColor={COLORS.brownLight}
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
            {searchQuery.length > 0 && (
              <Pressable onPress={() => setSearchQuery('')}>
                <Icon name="close-circle" size={18} color={COLORS.brownLight} />
              </Pressable>
            )}
          </View>
        </View>

        {/* Results */}
        <Text style={styles.resultsText}>
          {filteredTexts.length} {filteredTexts.length === 1 ? 'text' : 'texts'} available
        </Text>

        {/* Text Cards */}
        {filteredTexts.map((text, index) => (
          <TextCard 
            key={text.id} 
            text={text} 
            index={index} 
            onPress={() => handleTextPress(text)}
          />
        ))}

        <View style={styles.bottomPadding} />
      </ScrollView>

      {/* PDF Reader Modal */}
      <PDFReaderModal 
        visible={showPDF}
        text={selectedText}
        onClose={() => setShowPDF(false)}
      />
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
    padding: 20,
  },
  // Hero Section
  heroSection: {
    alignItems: 'center',
    paddingVertical: 24,
    marginBottom: 8,
  },
  heroIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: `${COLORS.gold}15`,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  heroTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.brown,
    marginBottom: 8,
  },
  heroSubtitle: {
    fontSize: 14,
    color: COLORS.textLight,
    textAlign: 'center',
    lineHeight: 20,
    paddingHorizontal: 20,
  },
  // Search
  searchContainer: {
    marginBottom: 16,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: 10,
    shadowColor: COLORS.brown,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: COLORS.text,
    padding: 0,
  },
  resultsText: {
    fontSize: 13,
    color: COLORS.brownLight,
    marginBottom: 16,
  },
  // Text Card
  textCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    borderRadius: 20,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: COLORS.brown,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 3,
  },
  bookIconContainer: {
    width: 56,
    marginRight: 14,
  },
  bookIcon: {
    width: 52,
    height: 68,
    borderRadius: 8,
    backgroundColor: `${COLORS.gold}12`,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: `${COLORS.gold}30`,
  },
  cardContent: {
    flex: 1,
  },
  textTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.brown,
    marginBottom: 4,
  },
  authorText: {
    fontSize: 12,
    color: COLORS.gold,
    fontWeight: '500',
    marginBottom: 8,
  },
  textDesc: {
    fontSize: 13,
    color: COLORS.textLight,
    lineHeight: 18,
    marginBottom: 12,
  },
  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  chapterPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.cream,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
    gap: 4,
  },
  chapterText: {
    fontSize: 11,
    color: COLORS.brownLight,
  },
  readBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  readBtnText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.gold,
  },
  // PDF Reader Modal
  pdfContainer: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  pdfHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: COLORS.cream,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  pdfBackBtn: {
    padding: 8,
    marginRight: 8,
  },
  pdfTitleContainer: {
    flex: 1,
  },
  pdfTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.brown,
  },
  pdfSubtitle: {
    fontSize: 12,
    color: COLORS.brownLight,
  },
  pageIndicator: {
    backgroundColor: COLORS.gold,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  pageIndicatorText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.white,
  },
  pdfWrapper: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  pdf: {
    flex: 1,
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT,
    backgroundColor: '#f5f5f5',
  },
  loadingOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    zIndex: 10,
  },
  loadingText: {
    marginTop: 12,
    fontSize: 14,
    color: COLORS.brownLight,
  },
  bottomPadding: {
    height: 80,
  },
});

export { VidwatScreen };
export default VidwatScreen;
