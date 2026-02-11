import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Dimensions,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';

import { Publication } from '@/data/libraryData';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const COLORS = {
  background: '#FFFEF7',
  gold: '#D4AF37',
  brown: '#4A3728',
  brownLight: '#8B7355',
  cream: '#FFF9E8',
  white: '#FFFFFF',
  text: '#3A2A1E',
  textLight: '#6B5344',
  border: '#E8D48A',
};

type RouteParams = {
  PublicationDetail: {
    publication: Publication;
  };
};

const PublicationDetailScreen: React.FC = () => {
  const navigation = useNavigation();
  const route = useRoute<RouteProp<RouteParams, 'PublicationDetail'>>();
  const { publication } = route.params;

  const handleDownload = () => {
    // TODO: Implement download functionality
    console.log('Download:', publication.fileUrl);
  };

  const handleShare = () => {
    // TODO: Implement share functionality
    console.log('Share:', publication.title);
  };

  const getTypeIcon = (type: Publication['type']) => {
    switch (type) {
      case 'pdf': return 'file-pdf-box';
      case 'text': return 'file-document';
      default: return 'file';
    }
  };

  const getTypeColor = (type: Publication['type']) => {
    switch (type) {
      case 'pdf': return '#C0392B';
      case 'text': return '#3498DB';
      default: return COLORS.brownLight;
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
      
      {/* Header */}
      <View style={styles.header}>
        <Pressable style={styles.backButton} onPress={() => navigation.goBack()}>
          <Icon name="arrow-left" size={24} color={COLORS.brown} />
        </Pressable>
        <View style={styles.headerActions}>
          <Pressable style={styles.actionButton} onPress={handleShare}>
            <Icon name="share-variant" size={22} color={COLORS.brown} />
          </Pressable>
          <Pressable style={styles.actionButton} onPress={handleDownload}>
            <Icon name="download" size={22} color={COLORS.brown} />
          </Pressable>
        </View>
      </View>

      <ScrollView 
        style={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Icon */}
        <View style={styles.iconContainer}>
          <View style={[styles.iconBg, { backgroundColor: getTypeColor(publication.type) + '20' }]}>
            <Icon name={getTypeIcon(publication.type)} size={48} color={getTypeColor(publication.type)} />
          </View>
        </View>

        {/* Title */}
        <Text style={styles.title}>{publication.title}</Text>
        {publication.titleKannada && (
          <Text style={styles.titleKannada}>{publication.titleKannada}</Text>
        )}

        {/* Author */}
        {publication.author && (
          <View style={styles.authorRow}>
            <Icon name="account" size={18} color={COLORS.brownLight} />
            <Text style={styles.authorText}>{publication.author}</Text>
          </View>
        )}

        {/* Meta Info */}
        <View style={styles.metaContainer}>
          <View style={styles.metaItem}>
            <Icon name="file-document-outline" size={18} color={COLORS.gold} />
            <Text style={styles.metaLabel}>Type</Text>
            <Text style={styles.metaValue}>{publication.type.toUpperCase()}</Text>
          </View>
          {publication.pages && (
            <View style={styles.metaItem}>
              <Icon name="book-open-page-variant" size={18} color={COLORS.gold} />
              <Text style={styles.metaLabel}>Pages</Text>
              <Text style={styles.metaValue}>{publication.pages}</Text>
            </View>
          )}
          <View style={styles.metaItem}>
            <Icon name="translate" size={18} color={COLORS.gold} />
            <Text style={styles.metaLabel}>Language</Text>
            <Text style={styles.metaValue}>{publication.language}</Text>
          </View>
        </View>

        {/* Description */}
        {publication.description && (
          <View style={styles.descriptionContainer}>
            <Text style={styles.sectionTitle}>Description</Text>
            <Text style={styles.description}>{publication.description}</Text>
          </View>
        )}

        {/* Tags */}
        {publication.tags.length > 0 && (
          <View style={styles.tagsContainer}>
            <Text style={styles.sectionTitle}>Tags</Text>
            <View style={styles.tagsList}>
              {publication.tags.map((tag, index) => (
                <View key={index} style={styles.tag}>
                  <Text style={styles.tagText}>{tag}</Text>
                </View>
              ))}
            </View>
          </View>
        )}

        {/* Publication Info */}
        <View style={styles.infoContainer}>
          {publication.publishedDate && (
            <View style={styles.infoRow}>
              <Icon name="calendar" size={18} color={COLORS.brownLight} />
              <Text style={styles.infoText}>Published: {publication.publishedDate}</Text>
            </View>
          )}
          {publication.downloadCount !== undefined && (
            <View style={styles.infoRow}>
              <Icon name="download" size={18} color={COLORS.brownLight} />
              <Text style={styles.infoText}>{publication.downloadCount.toLocaleString()} downloads</Text>
            </View>
          )}
        </View>

        <View style={styles.bottomPadding} />
      </ScrollView>

      {/* Open/Read Button */}
      <View style={styles.footer}>
        <Pressable style={styles.openButton} onPress={handleDownload}>
          <Icon name="book-open-variant" size={22} color={COLORS.white} />
          <Text style={styles.openButtonText}>
            {publication.type === 'pdf' ? 'Open PDF' : 'Read'}
          </Text>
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
    borderRadius: 12,
    backgroundColor: COLORS.cream,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerActions: {
    flexDirection: 'row',
    gap: 8,
  },
  actionButton: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: COLORS.cream,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  iconContainer: {
    alignItems: 'center',
    marginVertical: 24,
  },
  iconBg: {
    width: 100,
    height: 100,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.brown,
    textAlign: 'center',
    marginBottom: 8,
  },
  titleKannada: {
    fontSize: 18,
    color: COLORS.brownLight,
    textAlign: 'center',
    marginBottom: 16,
  },
  authorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginBottom: 20,
  },
  authorText: {
    fontSize: 15,
    color: COLORS.brownLight,
  },
  metaContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: COLORS.cream,
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  metaItem: {
    alignItems: 'center',
    gap: 4,
  },
  metaLabel: {
    fontSize: 11,
    color: COLORS.brownLight,
    marginTop: 4,
  },
  metaValue: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.brown,
    marginBottom: 10,
  },
  descriptionContainer: {
    marginBottom: 20,
  },
  description: {
    fontSize: 15,
    color: COLORS.text,
    lineHeight: 22,
  },
  tagsContainer: {
    marginBottom: 20,
  },
  tagsList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  tag: {
    backgroundColor: COLORS.cream,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  tagText: {
    fontSize: 13,
    color: COLORS.brownLight,
  },
  infoContainer: {
    marginBottom: 20,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 8,
  },
  infoText: {
    fontSize: 14,
    color: COLORS.textLight,
  },
  bottomPadding: {
    height: 100,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
    backgroundColor: COLORS.background,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  openButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.gold,
    paddingVertical: 16,
    borderRadius: 14,
    gap: 10,
  },
  openButtonText: {
    fontSize: 17,
    fontWeight: '600',
    color: COLORS.white,
  },
});

export default PublicationDetailScreen;
