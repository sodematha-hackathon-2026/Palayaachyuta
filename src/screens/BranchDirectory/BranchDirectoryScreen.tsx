import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Linking,
  TextInput,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { mathaBranches, publicRelationsOfficers, MathaBranch, PublicRelationsOfficer } from '@/data/branchData';

type TabType = 'branches' | 'pro';

const BranchDictionaryScreen = ({ navigation }: any) => {
  const [activeTab, setActiveTab] = useState<TabType>('branches');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredBranches = mathaBranches.filter(branch =>
    branch.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    branch.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
    branch.nameKannada.includes(searchQuery)
  );

  const filteredPROs = publicRelationsOfficers.filter(pro =>
    pro.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    pro.region.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (pro.regionKannada && pro.regionKannada.includes(searchQuery))
  );

  const openInMaps = (branch: MathaBranch) => {
    const url = Platform.select({
      ios: `maps:0,0?q=${branch.latitude},${branch.longitude}`,
      android: `geo:${branch.latitude},${branch.longitude}?q=${branch.latitude},${branch.longitude}(${encodeURIComponent(branch.name)})`,
    });
    if (url) {
      Linking.openURL(url);
    }
  };

  const callPhone = (phone: string) => {
    Linking.openURL(`tel:${phone.replace(/\s/g, '')}`);
  };

  const sendEmail = (email: string) => {
    Linking.openURL(`mailto:${email}`);
  };

  const renderHeader = () => (
    <View style={styles.header}>
      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
        <Icon name="arrow-left" size={24} color="#4A3728" />
      </TouchableOpacity>
      <Text style={styles.headerTitle}>Branch Directory</Text>
      <View style={styles.headerRight} />
    </View>
  );

  const renderSearchBar = () => (
    <View style={styles.searchContainer}>
      <View style={styles.searchBar}>
        <Icon name="magnify" size={22} color="#8B7355" />
        <TextInput
          style={styles.searchInput}
          placeholder="Search branches or PROs..."
          placeholderTextColor="#8B7355"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={() => setSearchQuery('')}>
            <Icon name="close-circle" size={20} color="#8B7355" />
          </TouchableOpacity>
        )}
      </View>
      <TouchableOpacity style={styles.voiceButton}>
        <Icon name="microphone" size={22} color="#FFF" />
      </TouchableOpacity>
    </View>
  );

  const renderTabs = () => (
    <View style={styles.tabContainer}>
      <TouchableOpacity
        style={[styles.tab, activeTab === 'branches' && styles.tabActive]}
        onPress={() => setActiveTab('branches')}
      >
        <Icon 
          name="map-marker-multiple" 
          size={20} 
          color={activeTab === 'branches' ? '#FFF' : '#4A3728'} 
        />
        <Text style={[styles.tabText, activeTab === 'branches' && styles.tabTextActive]}>
          Matha Branches
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={[styles.tab, activeTab === 'pro' && styles.tabActive]}
        onPress={() => setActiveTab('pro')}
      >
        <Icon 
          name="account-group" 
          size={20} 
          color={activeTab === 'pro' ? '#FFF' : '#4A3728'} 
        />
        <Text style={[styles.tabText, activeTab === 'pro' && styles.tabTextActive]}>
          PRO Contacts
        </Text>
      </TouchableOpacity>
    </View>
  );

  const renderBranchCard = ({ item }: { item: MathaBranch }) => (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <View style={[styles.typeBadge, item.type === 'main' && styles.mainBadge]}>
          <Icon name={item.type === 'main' ? 'star' : 'map-marker'} size={12} color="#FFF" />
          <Text style={styles.typeBadgeText}>
            {item.type === 'main' ? 'Main Matha' : 'Branch'}
          </Text>
        </View>
      </View>
      
      <Text style={styles.cardTitle}>{item.name}</Text>
      <Text style={styles.cardTitleKannada}>{item.nameKannada}</Text>
      
      <View style={styles.divider} />
      
      <View style={styles.infoRow}>
        <View style={styles.infoIcon}>
          <Icon name="map-marker-outline" size={16} color="#D4AF37" />
        </View>
        <Text style={styles.infoText}>{item.address}</Text>
      </View>
      
      <View style={styles.infoRow}>
        <View style={styles.infoIcon}>
          <Icon name="city-variant-outline" size={16} color="#D4AF37" />
        </View>
        <Text style={styles.infoText}>{item.city}, {item.state} - {item.pincode}</Text>
      </View>
      
      <View style={styles.actionRow}>
        {item.phone.map((phone, index) => (
          <TouchableOpacity 
            key={index}
            style={styles.actionButton}
            onPress={() => callPhone(phone)}
          >
            <Icon name="phone" size={16} color="#FFF" />
            <Text style={styles.actionButtonText}>{phone}</Text>
          </TouchableOpacity>
        ))}
      </View>
      
      {item.email && (
        <TouchableOpacity 
          style={styles.emailButton}
          onPress={() => sendEmail(item.email!)}
        >
          <Icon name="email-outline" size={16} color="#D4AF37" />
          <Text style={styles.emailButtonText}>{item.email}</Text>
        </TouchableOpacity>
      )}
      
      <TouchableOpacity 
        style={styles.mapButton}
        onPress={() => openInMaps(item)}
      >
        <Icon name="google-maps" size={18} color="#FFF" />
        <Text style={styles.mapButtonText}>View on Maps</Text>
      </TouchableOpacity>
    </View>
  );

  const renderPROCard = ({ item }: { item: PublicRelationsOfficer }) => (
    <View style={styles.proCard}>
      <View style={styles.proHeader}>
        <View style={styles.proAvatar}>
          <Icon name="account" size={28} color="#FFF" />
        </View>
        <View style={styles.proInfo}>
          <Text style={styles.proName}>{item.name}</Text>
          <Text style={styles.proRegion}>{item.region}</Text>
          {item.regionKannada && (
            <Text style={styles.proRegionKannada}>{item.regionKannada}</Text>
          )}
        </View>
      </View>
      
      {item.address && (
        <View style={styles.proAddressRow}>
          <Icon name="map-marker" size={16} color="#8B7355" />
          <Text style={styles.proAddress}>{item.address}</Text>
        </View>
      )}
      
      <View style={styles.proPhoneRow}>
        {item.phone.map((phone, index) => (
          <TouchableOpacity 
            key={index}
            style={styles.proPhoneButton}
            onPress={() => callPhone(phone)}
          >
            <Icon name="phone" size={16} color="#D4AF37" />
            <Text style={styles.proPhoneText}>{phone}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {renderHeader()}
      {renderSearchBar()}
      {renderTabs()}
      
      {activeTab === 'branches' ? (
        <FlatList
          data={filteredBranches}
          renderItem={renderBranchCard}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Icon name="map-marker-off" size={48} color="#D4AF37" />
              <Text style={styles.emptyText}>No branches found</Text>
            </View>
          }
        />
      ) : (
        <FlatList
          data={filteredPROs}
          renderItem={renderPROCard}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Icon name="account-off" size={48} color="#D4AF37" />
              <Text style={styles.emptyText}>No PROs found</Text>
            </View>
          }
        />
      )}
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
    paddingVertical: 16,
    backgroundColor: '#FFFEF7',
    borderBottomWidth: 1,
    borderBottomColor: '#F0E6D3',
  },
  backButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#4A3728',
    letterSpacing: 0.3,
  },
  headerRight: {
    width: 40,
  },
  searchContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12,
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF9E8',
    borderRadius: 12,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: '#F0E6D3',
  },
  searchInput: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 8,
    fontSize: 15,
    color: '#4A3728',
  },
  voiceButton: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#D4AF37',
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingBottom: 12,
    gap: 12,
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: '#FFF9E8',
    borderWidth: 1,
    borderColor: '#D4AF37',
    gap: 8,
  },
  tabActive: {
    backgroundColor: '#D4AF37',
    borderColor: '#D4AF37',
  },
  tabText: {
    fontSize: 14,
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
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#4A3728',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  cardHeader: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  typeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: '#8B7355',
    gap: 4,
  },
  mainBadge: {
    backgroundColor: '#D4AF37',
  },
  typeBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#FFF',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#4A3728',
    marginBottom: 4,
  },
  cardTitleKannada: {
    fontSize: 14,
    color: '#8B7355',
    marginBottom: 12,
  },
  divider: {
    height: 1,
    backgroundColor: '#F0E6D3',
    marginBottom: 12,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 10,
    gap: 12,
  },
  infoIcon: {
    width: 28,
    height: 28,
    borderRadius: 8,
    backgroundColor: '#FFF9E8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoText: {
    flex: 1,
    fontSize: 14,
    color: '#4A3728',
    lineHeight: 20,
    paddingTop: 4,
  },
  actionRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 16,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#D4AF37',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
    gap: 6,
  },
  actionButtonText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#FFF',
  },
  emailButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: '#FFF9E8',
    borderRadius: 10,
    gap: 8,
  },
  emailButtonText: {
    fontSize: 13,
    color: '#D4AF37',
    fontWeight: '500',
  },
  mapButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#4A3728',
    paddingVertical: 14,
    borderRadius: 12,
    marginTop: 16,
    gap: 8,
  },
  mapButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFF',
  },
  proCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    marginBottom: 12,
    shadowColor: '#4A3728',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 3,
  },
  proHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  proAvatar: {
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: '#D4AF37',
    alignItems: 'center',
    justifyContent: 'center',
  },
  proInfo: {
    flex: 1,
    marginLeft: 14,
  },
  proName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#4A3728',
  },
  proRegion: {
    fontSize: 14,
    color: '#8B7355',
    marginTop: 3,
  },
  proRegionKannada: {
    fontSize: 12,
    color: '#A89880',
    marginTop: 1,
  },
  proAddressRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 14,
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: '#FFF9E8',
    borderRadius: 10,
    gap: 10,
  },
  proAddress: {
    flex: 1,
    fontSize: 13,
    color: '#6B5C4A',
    lineHeight: 18,
  },
  proPhoneRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  proPhoneButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#D4AF37',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
    gap: 6,
  },
  proPhoneText: {
    fontSize: 13,
    color: '#FFF',
    fontWeight: '600',
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 60,
  },
  emptyText: {
    fontSize: 16,
    color: '#8B7355',
    marginTop: 12,
  },
});

export default BranchDictionaryScreen;
