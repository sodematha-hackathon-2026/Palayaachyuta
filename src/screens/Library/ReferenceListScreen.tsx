import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Pressable,
  StatusBar,
  TextInput,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';

import { AppHeader } from '@/components/molecules/AppHeader';
import { referenceData, Publication } from '@/data/libraryData';

const COLORS = {
  background: '#FFFEF7',
  gold: '#D4AF37',
  brown: '#4A3728',
  brownLight: '#8B7355',
  cream: '#FFF9E8',
  white: '#FFFFFF',
  text: '#3A2A1E',
  textLight: '#6B5344',
  border: '#F0EBE0',
};

const ReferenceListScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredData = referenceData.filter(item =>
    item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.titleKannada?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.author?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleItemPress = (item: Publication) => {
    navigation.navigate('PublicationDetail', { publication: item });
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'pdf': return 'file-pdf-box';
      case 'text': return 'file-document';
      default: return 'file-document-multiple';
    }
  };

  const renderItem = ({ item }: { item: Publication }) => (
    <Pressable
      style={({ pressed }) => [
        styles.itemCard,
        pressed && styles.itemCardPressed,
      ]}
      onPress={() => handleItemPress(item)}
    >
      <View style={styles.iconContainer}>
        <Icon name={getTypeIcon(item.type)} size={28} color={COLORS.gold} />
      </View>
      <View style={styles.itemContent}>
        <Text style={styles.itemTitle} numberOfLines={1}>{item.title}</Text>
        {item.titleKannada && (
          <Text style={styles.itemTitleKannada} numberOfLines={1}>{item.titleKannada}</Text>
        )}
        <View style={styles.itemMeta}>
          {item.description && (
            <Text style={styles.itemDescription} numberOfLines={1}>{item.description}</Text>
          )}
        </View>
      </View>
      <Icon name="chevron-right" size={24} color={COLORS.brownLight} />
    </Pressable>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
      <AppHeader title="References" showBackButton />
      
      {/* Search */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Icon name="magnify" size={20} color={COLORS.brownLight} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search reference materials..."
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

      <FlatList
        data={filteredData}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Icon name="file-document-remove" size={48} color={COLORS.brownLight} />
            <Text style={styles.emptyText}>No reference materials found</Text>
          </View>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  searchContainer: {
    padding: 16,
    backgroundColor: COLORS.cream,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: COLORS.text,
    padding: 0,
  },
  listContent: {
    padding: 16,
    paddingBottom: 100,
  },
  itemCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: COLORS.brown,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  itemCardPressed: {
    backgroundColor: COLORS.cream,
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 14,
    backgroundColor: `${COLORS.gold}12`,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  itemContent: {
    flex: 1,
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 3,
  },
  itemTitleKannada: {
    fontSize: 14,
    color: COLORS.brownLight,
    marginBottom: 6,
  },
  itemMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  itemDescription: {
    fontSize: 12,
    color: COLORS.textLight,
    flex: 1,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 16,
    color: COLORS.textLight,
    marginTop: 16,
  },
});

export default ReferenceListScreen;
