import React from 'react';
import { FlatList, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';

import { useLanguage } from '@/context/LanguageContext';

interface NewsItem {
  id: string;
  title: string;
  titleKannada?: string;
  description: string;
  descriptionKannada?: string;
  image?: string;
  date: Date;
  category: 'announcement' | 'event' | 'spiritual' | 'general';
}

// Mock news data
const newsData: NewsItem[] = [
  {
    id: '1',
    title: 'Paryaya Mahotsava Celebrations',
    titleKannada: 'ಪರ್ಯಾಯ ಮಹೋತ್ಸವ ಆಚರಣೆ',
    description: 'Grand celebrations marking the Paryaya Mahotsava at Sri Krishna Matha, Udupi. Devotees from across the country are expected to attend.',
    descriptionKannada: 'ಉಡುಪಿ ಶ್ರೀ ಕೃಷ್ಣ ಮಠದಲ್ಲಿ ಪರ್ಯಾಯ ಮಹೋತ್ಸವದ ಭವ್ಯ ಆಚರಣೆ. ದೇಶದಾದ್ಯಂತ ಭಕ್ತರು ಭಾಗವಹಿಸುವ ನಿರೀಕ್ಷೆ.',
    image: 'https://picsum.photos/400/200?random=1',
    date: new Date('2025-02-10'),
    category: 'event',
  },
  {
    id: '2',
    title: 'Sri Vishwavallabha Tirtha Swamiji Pravachana Series',
    titleKannada: 'ಶ್ರೀ ವಿಶ್ವವಲ್ಲಭ ತೀರ್ಥ ಸ್ವಾಮೀಜಿ ಪ್ರವಚನ ಸರಣಿ',
    description: 'A special series of pravachanas on Bhagavad Gita by His Holiness Sri Vishwavallabha Tirtha Swamiji will be held at Sode Matha.',
    descriptionKannada: 'ಸೋದೆ ಮಠದಲ್ಲಿ ಪರಮಪೂಜ್ಯ ಶ್ರೀ ವಿಶ್ವವಲ್ಲಭ ತೀರ್ಥ ಸ್ವಾಮೀಜಿಯವರಿಂದ ಭಗವದ್ಗೀತೆ ಬಗ್ಗೆ ವಿಶೇಷ ಪ್ರವಚನ ಸರಣಿ.',
    image: 'https://picsum.photos/400/200?random=2',
    date: new Date('2025-02-08'),
    category: 'spiritual',
  },
  {
    id: '3',
    title: 'Maha Shivaratri Celebrations',
    titleKannada: 'ಮಹಾ ಶಿವರಾತ್ರಿ ಆಚರಣೆ',
    description: 'Special prayers and abhishekam will be performed throughout the night on the auspicious occasion of Maha Shivaratri.',
    descriptionKannada: 'ಮಹಾ ಶಿವರಾತ್ರಿಯ ಶುಭ ಸಂದರ್ಭದಲ್ಲಿ ರಾತ್ರಿಯುದ್ದಕ್ಕೂ ವಿಶೇಷ ಪೂಜೆ ಮತ್ತು ಅಭಿಷೇಕ.',
    image: 'https://picsum.photos/400/200?random=3',
    date: new Date('2025-02-26'),
    category: 'event',
  },
  {
    id: '4',
    title: 'New Branch Inauguration in Bengaluru',
    titleKannada: 'ಬೆಂಗಳೂರಿನಲ್ಲಿ ಹೊಸ ಶಾಖೆ ಉದ್ಘಾಟನೆ',
    description: 'A new branch of Sri Sode Vadiraja Matha will be inaugurated in Bengaluru, expanding the reach of spiritual services.',
    descriptionKannada: 'ಆಧ್ಯಾತ್ಮಿಕ ಸೇವೆಗಳ ವ್ಯಾಪ್ತಿಯನ್ನು ವಿಸ್ತರಿಸಲು ಬೆಂಗಳೂರಿನಲ್ಲಿ ಶ್ರೀ ಸೋದೆ ವಾದಿರಾಜ ಮಠದ ಹೊಸ ಶಾಖೆ ಉದ್ಘಾಟನೆ.',
    image: 'https://picsum.photos/400/200?random=4',
    date: new Date('2025-03-01'),
    category: 'announcement',
  },
  {
    id: '5',
    title: 'Vasanthotsava at Sode Matha',
    titleKannada: 'ಸೋದೆ ಮಠದಲ್ಲಿ ವಸಂತೋತ್ಸವ',
    description: 'The annual Vasanthotsava celebrations will be held from Feb 20th to 25th with special sevas and cultural programs.',
    descriptionKannada: 'ವಾರ್ಷಿಕ ವಸಂತೋತ್ಸವ ಆಚರಣೆ ಫೆಬ್ರವರಿ 20 ರಿಂದ 25 ರವರೆಗೆ ವಿಶೇಷ ಸೇವೆಗಳು ಮತ್ತು ಸಾಂಸ್ಕೃತಿಕ ಕಾರ್ಯಕ್ರಮಗಳೊಂದಿಗೆ.',
    image: 'https://picsum.photos/400/200?random=5',
    date: new Date('2025-02-20'),
    category: 'event',
  },
  {
    id: '6',
    title: 'Online Seva Booking Now Available',
    titleKannada: 'ಆನ್‌ಲೈನ್ ಸೇವಾ ಬುಕಿಂಗ್ ಈಗ ಲಭ್ಯ',
    description: 'Devotees can now book sevas online through the official website and mobile app for greater convenience.',
    descriptionKannada: 'ಭಕ್ತರು ಈಗ ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್ ಮತ್ತು ಮೊಬೈಲ್ ಅಪ್ಲಿಕೇಶನ್ ಮೂಲಕ ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಸೇವೆಗಳನ್ನು ಬುಕ್ ಮಾಡಬಹುದು.',
    image: 'https://picsum.photos/400/200?random=6',
    date: new Date('2025-02-05'),
    category: 'announcement',
  },
];

const getCategoryColor = (category: NewsItem['category']): string => {
  switch (category) {
    case 'event':
      return '#922B3E';
    case 'spiritual':
      return '#6B001A';
    case 'announcement':
      return '#D4AF37';
    default:
      return '#6B5344';
  }
};

const getCategoryIcon = (category: NewsItem['category']): string => {
  switch (category) {
    case 'event':
      return 'calendar-star';
    case 'spiritual':
      return 'om';
    case 'announcement':
      return 'bullhorn';
    default:
      return 'newspaper';
  }
};

const formatDate = (date: Date): string => {
  const options: Intl.DateTimeFormatOptions = { 
    day: 'numeric', 
    month: 'short', 
    year: 'numeric' 
  };
  return date.toLocaleDateString('en-IN', options);
};

export const NewsListScreen: React.FC = () => {
  const navigation = useNavigation();
  const { isKannada, t } = useLanguage();

  const renderNewsItem = ({ item }: { item: NewsItem }) => (
    <Pressable 
      style={styles.newsCard}
      onPress={() => console.log('Navigate to news detail:', item.id)}
    >
      {item.image && (
        <Image source={{ uri: item.image }} style={styles.newsImage} resizeMode="cover" />
      )}
      <View style={styles.newsContent}>
        <View style={styles.categoryRow}>
          <View style={[styles.categoryBadge, { backgroundColor: getCategoryColor(item.category) }]}>
            <Icon name={getCategoryIcon(item.category)} size={12} color="#FFF" />
            <Text style={styles.categoryText}>{item.category.toUpperCase()}</Text>
          </View>
          <Text style={styles.dateText}>{formatDate(item.date)}</Text>
        </View>
        
        <Text style={styles.newsTitle}>
          {isKannada && item.titleKannada ? item.titleKannada : item.title}
        </Text>
        <Text style={styles.newsDescription} numberOfLines={3}>
          {isKannada && item.descriptionKannada ? item.descriptionKannada : item.description}
        </Text>
        
        <View style={styles.readMoreRow}>
          <Text style={styles.readMoreText}>{t('readMore')}</Text>
          <Icon name="chevron-right" size={18} color="#922B3E" />
        </View>
      </View>
    </Pressable>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable style={styles.backButton} onPress={() => navigation.goBack()}>
          <Icon name="arrow-left" size={24} color="#FFF" />
        </Pressable>
        <Text style={styles.headerTitle}>{isKannada ? 'ಸುದ್ದಿಗಳು' : 'News & Updates'}</Text>
        <View style={styles.headerSpacer} />
      </View>

      {/* News List */}
      <FlatList
        data={newsData}
        renderItem={renderNewsItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />
    </View>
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
    backgroundColor: '#1A1918',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#2D2A27',
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    color: '#FFF',
    fontSize: 20,
    fontWeight: '700',
  },
  headerSpacer: {
    width: 32,
  },
  listContent: {
    padding: 16,
  },
  separator: {
    height: 16,
  },
  newsCard: {
    backgroundColor: '#FFF',
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  newsImage: {
    width: '100%',
    height: 180,
  },
  newsContent: {
    padding: 16,
  },
  categoryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  categoryBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
  },
  categoryText: {
    color: '#FFF',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  dateText: {
    fontSize: 12,
    color: '#6B5344',
  },
  newsTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#3A2A1E',
    lineHeight: 24,
    marginBottom: 8,
  },
  newsDescription: {
    fontSize: 14,
    color: '#6B5344',
    lineHeight: 20,
  },
  readMoreRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
  },
  readMoreText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#922B3E',
  },
});
