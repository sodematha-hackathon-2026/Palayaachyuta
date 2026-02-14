import React, { useState, useCallback, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions,
  useColorScheme,
  Linking,
  RefreshControl,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import type { Seva } from '@/types/seva';
import { sevasList } from '@/data/sevaData';
import { sevaService } from '@/services';

const SodeLogo = require('../../../assets/logo.png');
const { width: SCREEN_WIDTH } = Dimensions.get('window');

interface SevasScreenProps {
  route?: {
    params?: {
      isParyaya?: boolean;
    };
  };
  navigation: any;
}

const SevasScreen = ({ route, navigation }: SevasScreenProps) => {
  const colorScheme = useColorScheme();
  const isDarkMode = colorScheme === 'dark';
  const isParyaya = route?.params?.isParyaya ?? false;
  
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [sevas, setSevas] = useState<Seva[]>([]);
  const [selectedSevas, setSelectedSevas] = useState<string[]>([]);

  // Fetch sevas from Firestore
  const fetchSevas = useCallback(async () => {
    try {
      setLoading(true);
      const firestoreSevas = await sevaService.getSevaTypes();
      
      if (firestoreSevas && firestoreSevas.length > 0) {
        // Convert Firestore data to Seva type format
        const convertedSevas: Seva[] = firestoreSevas.map(seva => ({
          id: seva.id,
          name: seva.name,
          nameKannada: seva.nameKannada || seva.name,
          description: seva.description || '',
          price: seva.amount || seva.price || 0,
          category: seva.category as 'daily' | 'special' | 'festival',
          duration: seva.duration,
          imageUrl: seva.imageUrl,
          isActive: seva.isActive !== false,
          isParyayaOnly: seva.isParyayaOnly || false,
          sortOrder: seva.order || 0,
        }));
        setSevas(convertedSevas);
      } else {
        // Fall back to mock data
        setSevas(sevasList);
      }
    } catch (error) {
      console.error('Error fetching sevas:', error);
      // Use mock data on error
      setSevas(sevasList);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchSevas();
  }, [fetchSevas]);

  // Filter sevas based on type (Paryaya or regular)
  const availableSevas = sevas.filter(seva => {
    if (isParyaya) {
      return seva.isParyayaOnly && seva.isActive;
    }
    return !seva.isParyayaOnly && seva.isActive;
  });

  // Group sevas by category
  const dailySevas = availableSevas.filter(s => s.category === 'daily');
  const specialSevas = availableSevas.filter(s => s.category === 'special');
  const festivalSevas = availableSevas.filter(s => s.category === 'festival');

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await fetchSevas();
    setRefreshing(false);
  }, [fetchSevas]);

  const toggleSevaSelection = (sevaId: string) => {
    setSelectedSevas(prev => {
      if (prev.includes(sevaId)) {
        return prev.filter(id => id !== sevaId);
      }
      return [...prev, sevaId];
    });
  };

  const getSelectedTotal = () => {
    return selectedSevas.reduce((total, sevaId) => {
      const seva = availableSevas.find(s => s.id === sevaId);
      return total + (seva?.price || 0);
    }, 0);
  };

  const formatPrice = (price: number) => {
    return `₹${price.toLocaleString('en-IN')}`;
  };

  const handleProceed = () => {
    if (selectedSevas.length === 0) return;
    const selected = availableSevas.filter(seva => selectedSevas.includes(seva.id));
    navigation.navigate('DevoteeForm', { 
      sevas: selected, 
      total: getSelectedTotal(),
      isParyaya 
    });
  };

  const handleClearAll = () => {
    setSelectedSevas([]);
  };

  const openCancellationPolicy = () => {
    Linking.openURL('https://sodematha.in/cancellation-refund-policy.pdf');
  };

  const renderHeader = () => (
    <View style={styles.header}>
      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.closeButton}>
        <Icon name="arrow-left" size={24} color="#4A3728" />
      </TouchableOpacity>
      <Text style={styles.headerTitle}>
        {isParyaya ? 'Paryaya Sevas' : 'Sevas'}
      </Text>
      <Image source={SodeLogo} style={styles.headerLogo} resizeMode="contain" />
    </View>
  );

  const renderSevaItem = (seva: Seva) => {
    const isSelected = selectedSevas.includes(seva.id);
    
    return (
      <TouchableOpacity
        key={seva.id}
        style={[styles.sevaRow, isSelected && styles.sevaRowSelected]}
        onPress={() => toggleSevaSelection(seva.id)}
        activeOpacity={0.7}
      >
        <View style={[styles.checkbox, isSelected && styles.checkboxChecked]}>
          {isSelected && <Icon name="check" size={14} color="#FFF" />}
        </View>
        <View style={styles.sevaInfo}>
          <Text style={styles.sevaNameKannada}>{seva.nameKannada}</Text>
          <Text style={styles.sevaName}>{seva.name}</Text>
        </View>
        <Text style={styles.sevaPrice}>{formatPrice(seva.price)}</Text>
      </TouchableOpacity>
    );
  };

  const renderSevaSection = (title: string, titleKannada: string, sevas: Seva[], icon: string) => {
    if (sevas.length === 0) return null;
    
    return (
      <View style={styles.section}>
        <View style={styles.sectionTitleContainer}>
          <Text style={styles.sectionTitle}>{title}</Text>
          <Text style={styles.sectionSubtitle}>{titleKannada}</Text>
        </View>
        <View style={styles.sevaList}>
          {sevas.map(renderSevaItem)}
        </View>
      </View>
    );
  };

  const renderParyayaNotice = () => {
    if (!isParyaya || availableSevas.length > 0) return null;
    
    return (
      <View style={styles.noticeCard}>
        <Icon name="calendar-clock" size={48} color="#D4AF37" />
        <Text style={styles.noticeTitle}>Paryaya Sevas Not Available</Text>
        <Text style={styles.noticeText}>
          Paryaya sevas are available only during the Paryaya period at Udupi Sri Krishna Matha. Please check back during the next Paryaya.
        </Text>
        <View style={styles.noticeInfo}>
          <Icon name="information" size={18} color="#D4AF37" />
          <Text style={styles.noticeInfoText}>
            Sode Vadiraja Matha Paryaya: 2028-2030
          </Text>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {renderHeader()}
      
      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#D4AF37" />
          <Text style={styles.loadingText}>Loading sevas...</Text>
        </View>
      ) : (
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor="#D4AF37"
            colors={['#D4AF37']}
          />
        }
      >
        {/* Trivikrama Icon */}
        <View style={styles.imageContainer}>
          <Image
            source={isDarkMode 
              ? require('../../../assets/rama_trivikrama_icon_dark.png')
              : require('../../../assets/rama_trivikrama_icon.png')
            }
            style={styles.trivikramaImage}
            resizeMode="contain"
          />
        </View>

        {/* Info Card */}
        <View style={styles.infoCard}>
          <Icon name="hand-heart" size={24} color="#D4AF37" />
          <View style={styles.infoContent}>
            <Text style={styles.infoTitle}>Seva Offerings</Text>
            <Text style={styles.infoText}>
              Offer sevas at the lotus feet of Sri Trivikrama and receive divine blessings. Prasadam will be delivered to your address.
            </Text>
          </View>
        </View>

        {/* Benefits Card */}
        <View style={styles.benefitsCard}>
          <View style={styles.benefitRow}>
            <Text style={styles.benefitBullet}>•</Text>
            <Text style={styles.benefitText}>Secure Online Payment (Coming Soon)</Text>
          </View>
          <View style={styles.benefitRow}>
            <Text style={styles.benefitBullet}>•</Text>
            <Text style={styles.benefitText}>Prasadam Delivery Available</Text>
          </View>
          <View style={styles.benefitRow}>
            <Text style={styles.benefitBullet}>•</Text>
            <Text style={styles.benefitText}>Receipt & Confirmation via Email</Text>
          </View>
        </View>

        {/* Paryaya Notice */}
        {renderParyayaNotice()}

        {/* Seva Sections */}
        {renderSevaSection('Daily Sevas', 'ದೈನಂದಿನ ಸೇವೆಗಳು', dailySevas, 'calendar-today')}
        {renderSevaSection('Special Sevas', 'ವಿಶೇಷ ಸೇವೆಗಳು', specialSevas, 'star-outline')}
        {renderSevaSection('Festival Sevas', 'ಉತ್ಸವ ಸೇವೆಗಳು', festivalSevas, 'party-popper')}

        {/* Cancellation Policy Link */}
        <TouchableOpacity style={styles.policyLink} onPress={openCancellationPolicy}>
          <Icon name="file-document-outline" size={18} color="#D4AF37" />
          <Text style={styles.policyText}>View Cancellation & Refund Policy</Text>
        </TouchableOpacity>

        {/* Contact Info */}
        <View style={styles.contactCard}>
          <Text style={styles.contactTitle}>For Queries</Text>
          <View style={styles.contactItem}>
            <Icon name="email" size={18} color="#D4AF37" />
            <Text style={styles.contactText}>office@sodematha.in</Text>
          </View>
          <View style={styles.contactItem}>
            <Icon name="phone" size={18} color="#D4AF37" />
            <Text style={styles.contactText}>+91 9483357005</Text>
          </View>
        </View>
      </ScrollView>
      )}

      {/* Footer */}
      <View style={styles.footer}>
        {selectedSevas.length > 0 ? (
          <>
            <TouchableOpacity onPress={handleClearAll} style={styles.clearButton}>
              <Text style={styles.clearButtonText}>Clear all</Text>
            </TouchableOpacity>
            <View style={styles.totalSection}>
              <View style={styles.totalInfo}>
                <Text style={styles.totalLabel}>{selectedSevas.length} seva{selectedSevas.length > 1 ? 's' : ''}</Text>
                <Text style={styles.totalAmount}>{formatPrice(getSelectedTotal())}</Text>
              </View>
              <TouchableOpacity style={styles.proceedButton} onPress={handleProceed}>
                <Text style={styles.proceedButtonText}>Proceed</Text>
                <Icon name="arrow-right" size={20} color="#FFF" />
              </TouchableOpacity>
            </View>
          </>
        ) : (
          <View style={styles.emptyFooter}>
            <Icon name="gesture-tap" size={24} color="#8B7355" />
            <Text style={styles.emptyFooterText}>Select sevas to proceed</Text>
          </View>
        )}
      </View>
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
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F0E6D3',
    backgroundColor: '#FFFEF7',
  },
  closeButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#4A3728',
  },
  headerLogo: {
    width: 36,
    height: 36,
    borderRadius: 8,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 140,
  },
  imageContainer: {
    alignItems: 'center',
    paddingVertical: 16,
  },
  trivikramaImage: {
    width: SCREEN_WIDTH * 0.55,
    height: SCREEN_WIDTH * 0.55,
    opacity: 0.9,
  },
  infoCard: {
    flexDirection: 'row',
    backgroundColor: '#FFF9E8',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#D4AF37',
  },
  infoContent: {
    flex: 1,
    marginLeft: 12,
  },
  infoTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#4A3728',
    marginBottom: 4,
  },
  infoText: {
    fontSize: 13,
    color: '#8B7355',
    lineHeight: 18,
  },
  benefitsCard: {
    backgroundColor: '#F8FFF8',
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#27AE60',
    gap: 10,
  },
  benefitRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  benefitBullet: {
    fontSize: 16,
    color: '#27AE60',
    fontWeight: '700',
  },
  benefitText: {
    fontSize: 13,
    color: '#4A3728',
  },
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 10,
  },
  sectionTitleContainer: {
    flex: 1,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#4A3728',
  },
  sectionSubtitle: {
    fontSize: 12,
    color: '#8B7355',
    marginTop: 2,
  },
  sevaList: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#F0E6D3',
    overflow: 'hidden',
  },
  sevaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F0E6D3',
  },
  sevaRowSelected: {
    backgroundColor: '#FFFBF0',
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#D4AF37',
    marginRight: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxChecked: {
    backgroundColor: '#D4AF37',
    borderColor: '#D4AF37',
  },
  sevaInfo: {
    flex: 1,
    marginRight: 8,
  },
  sevaNameKannada: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4A3728',
    lineHeight: 20,
  },
  sevaName: {
    fontSize: 12,
    color: '#8B7355',
    marginTop: 2,
  },
  sevaPrice: {
    fontSize: 14,
    fontWeight: '700',
    color: '#D4AF37',
  },
  noticeCard: {
    backgroundColor: '#FFF9E8',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#D4AF37',
    marginBottom: 24,
  },
  noticeTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#4A3728',
    marginTop: 16,
    textAlign: 'center',
  },
  noticeText: {
    fontSize: 14,
    color: '#8B7355',
    textAlign: 'center',
    marginTop: 12,
    lineHeight: 22,
  },
  noticeInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 16,
    gap: 8,
    backgroundColor: '#FFF',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
  },
  noticeInfoText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#D4AF37',
  },
  policyLink: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12,
    marginBottom: 16,
  },
  policyText: {
    fontSize: 14,
    color: '#D4AF37',
    fontWeight: '600',
  },
  contactCard: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#F0E6D3',
  },
  contactTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#4A3728',
    marginBottom: 12,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 8,
  },
  contactText: {
    fontSize: 14,
    color: '#8B7355',
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#FFFEF7',
    padding: 16,
    paddingBottom: 24,
    borderTopWidth: 1,
    borderTopColor: '#F0E6D3',
  },
  clearButton: {
    marginBottom: 12,
  },
  clearButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4A3728',
    textDecorationLine: 'underline',
  },
  totalSection: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  totalInfo: {
    flex: 1,
  },
  totalLabel: {
    fontSize: 13,
    color: '#8B7355',
  },
  totalAmount: {
    fontSize: 24,
    fontWeight: '700',
    color: '#D4AF37',
  },
  proceedButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#D4AF37',
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 12,
    gap: 8,
  },
  proceedButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFF',
  },
  emptyFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    paddingVertical: 8,
  },
  emptyFooterText: {
    fontSize: 15,
    color: '#8B7355',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 40,
  },
  loadingText: {
    marginTop: 12,
    fontSize: 14,
    color: '#8B7355',
  },
});

export default SevasScreen;
