import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Linking,
  Platform,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { contactInfo, mathaBranches, publicRelationsOfficers } from '@/data/branchData';

const { width } = Dimensions.get('window');

const ContactUsScreen = ({ navigation }: any) => {
  
  const openPhone = (phone: string) => {
    Linking.openURL(`tel:${phone.replace(/\s/g, '')}`);
  };

  const openEmail = (email: string) => {
    Linking.openURL(`mailto:${email}`);
  };

  const openMaps = (lat: number, lng: number, name: string) => {
    const url = Platform.select({
      ios: `maps:0,0?q=${lat},${lng}`,
      android: `geo:${lat},${lng}?q=${lat},${lng}(${encodeURIComponent(name)})`,
    });
    if (url) {
      Linking.openURL(url);
    }
  };

  const openWebsite = (url: string) => {
    Linking.openURL(url);
  };

  const mainMatha = mathaBranches.find(b => b.id === 'sode-main');
  const udupiMatha = mathaBranches.find(b => b.id === 'udupi');

  const renderHeader = () => (
    <View style={styles.header}>
      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
        <Icon name="arrow-left" size={24} color="#4A3728" />
      </TouchableOpacity>
      <Text style={styles.headerTitle}>Contact Us</Text>
      <View style={styles.headerRight} />
    </View>
  );

  const renderQuickActions = () => (
    <View style={styles.quickActionsContainer}>
      <TouchableOpacity 
        style={styles.quickAction}
        onPress={() => openPhone(contactInfo.mainPhone)}
      >
        <View style={[styles.quickActionIcon, { backgroundColor: '#D4AF37' }]}>
          <Icon name="phone" size={24} color="#FFF" />
        </View>
        <Text style={styles.quickActionText}>Call</Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={styles.quickAction}
        onPress={() => openEmail(contactInfo.email)}
      >
        <View style={[styles.quickActionIcon, { backgroundColor: '#D4AF37' }]}>
          <Icon name="email" size={24} color="#FFF" />
        </View>
        <Text style={styles.quickActionText}>Email</Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={styles.quickAction}
        onPress={() => openWebsite(`https://wa.me/${contactInfo.whatsapp.replace(/[^0-9]/g, '')}`)}
      >
        <View style={[styles.quickActionIcon, { backgroundColor: '#D4AF37' }]}>
          <Icon name="whatsapp" size={24} color="#FFF" />
        </View>
        <Text style={styles.quickActionText}>WhatsApp</Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={styles.quickAction}
        onPress={() => mainMatha && openMaps(mainMatha.latitude, mainMatha.longitude, mainMatha.name)}
      >
        <View style={[styles.quickActionIcon, { backgroundColor: '#D4AF37' }]}>
          <Icon name="map-marker" size={24} color="#FFF" />
        </View>
        <Text style={styles.quickActionText}>Directions</Text>
      </TouchableOpacity>
    </View>
  );

  const renderMainContact = () => (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <View style={styles.sectionIconContainer}>
          <Icon name="bank" size={24} color="#FFF" />
        </View>
        <View>
          <Text style={styles.sectionTitle}>Sode Vadiraja Matha</Text>
          <Text style={styles.sectionSubtitle}>ಶ್ರೀ ಸೋದೆ ವಾದಿರಾಜ ಮಠ</Text>
        </View>
      </View>

      {mainMatha && (
        <>
          <View style={styles.contactRow}>
            <Icon name="map-marker" size={20} color="#D4AF37" />
            <View style={styles.contactInfo}>
              <Text style={styles.contactLabel}>Address</Text>
              <Text style={styles.contactText}>{mainMatha.address}</Text>
              <Text style={styles.contactText}>{mainMatha.city}, {mainMatha.state} - {mainMatha.pincode}</Text>
            </View>
          </View>

          <View style={styles.contactRow}>
            <Icon name="phone" size={20} color="#D4AF37" />
            <View style={styles.contactInfo}>
              <Text style={styles.contactLabel}>Phone</Text>
              {mainMatha.phone.map((phone, idx) => (
                <TouchableOpacity key={idx} onPress={() => openPhone(phone)}>
                  <Text style={styles.contactLink}>{phone}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </>
      )}

      <View style={styles.contactRow}>
        <Icon name="email" size={20} color="#D4AF37" />
        <View style={styles.contactInfo}>
          <Text style={styles.contactLabel}>Email</Text>
          <TouchableOpacity onPress={() => openEmail(contactInfo.email)}>
            <Text style={styles.contactLink}>{contactInfo.email}</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.contactRow}>
        <Icon name="web" size={20} color="#D4AF37" />
        <View style={styles.contactInfo}>
          <Text style={styles.contactLabel}>Website</Text>
          <TouchableOpacity onPress={() => openWebsite(contactInfo.website)}>
            <Text style={styles.contactLink}>{contactInfo.website}</Text>
          </TouchableOpacity>
        </View>
      </View>

      {mainMatha && (
        <TouchableOpacity 
          style={styles.mapButton}
          onPress={() => openMaps(mainMatha.latitude, mainMatha.longitude, mainMatha.name)}
        >
          <Icon name="google-maps" size={22} color="#FFF" />
          <Text style={styles.mapButtonText}>View on Google Maps</Text>
        </TouchableOpacity>
      )}
    </View>
  );

  const renderUdupiContact = () => (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <View style={[styles.sectionIconContainer, { backgroundColor: '#D4AF37' }]}>
          <Icon name="star-david" size={24} color="#FFF" />
        </View>
        <View>
          <Text style={styles.sectionTitle}>Udupi Sri Krishna Matha</Text>
          <Text style={styles.sectionSubtitle}>ಉಡುಪಿ ಶ್ರೀ ಕೃಷ್ಣ ಮಠ</Text>
        </View>
      </View>

      {udupiMatha && (
        <>
          <View style={styles.contactRow}>
            <Icon name="map-marker" size={20} color="#D4AF37" />
            <View style={styles.contactInfo}>
              <Text style={styles.contactLabel}>Address</Text>
              <Text style={styles.contactText}>{udupiMatha.address}</Text>
              <Text style={styles.contactText}>{udupiMatha.city}, {udupiMatha.state} - {udupiMatha.pincode}</Text>
            </View>
          </View>

          <View style={styles.contactRow}>
            <Icon name="phone" size={20} color="#D4AF37" />
            <View style={styles.contactInfo}>
              <Text style={styles.contactLabel}>Phone</Text>
              {udupiMatha.phone.map((phone, idx) => (
                <TouchableOpacity key={idx} onPress={() => openPhone(phone)}>
                  <Text style={styles.contactLink}>{phone}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <TouchableOpacity 
            style={[styles.mapButton, { backgroundColor: '#D4AF37' }]}
            onPress={() => openMaps(udupiMatha.latitude, udupiMatha.longitude, udupiMatha.name)}
          >
            <Icon name="google-maps" size={22} color="#FFF" />
            <Text style={styles.mapButtonText}>View on Google Maps</Text>
          </TouchableOpacity>
        </>
      )}
    </View>
  );

  const renderSocialMedia = () => (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <View style={[styles.sectionIconContainer, { backgroundColor: '#D4AF37' }]}>
          <Icon name="share-variant" size={24} color="#FFF" />
        </View>
        <View>
          <Text style={styles.sectionTitle}>Follow Us</Text>
          <Text style={styles.sectionSubtitle}>Stay connected</Text>
        </View>
      </View>

      <View style={styles.socialGrid}>
        <TouchableOpacity 
          style={styles.socialButton}
          onPress={() => openWebsite(contactInfo.socialMedia.facebook)}
        >
          <Icon name="facebook" size={28} color="#D4AF37" />
          <Text style={styles.socialLabel}>Facebook</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.socialButton}
          onPress={() => openWebsite(contactInfo.socialMedia.youtube)}
        >
          <Icon name="youtube" size={28} color="#D4AF37" />
          <Text style={styles.socialLabel}>YouTube</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.socialButton}
          onPress={() => openWebsite(contactInfo.socialMedia.instagram)}
        >
          <Icon name="instagram" size={28} color="#D4AF37" />
          <Text style={styles.socialLabel}>Instagram</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.socialButton}
          onPress={() => openWebsite(contactInfo.socialMedia.twitter)}
        >
          <Icon name="twitter" size={28} color="#D4AF37" />
          <Text style={styles.socialLabel}>Twitter</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderOtherContacts = () => (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <View style={[styles.sectionIconContainer, { backgroundColor: '#D4AF37' }]}>
          <Icon name="account-group" size={24} color="#FFF" />
        </View>
        <View>
          <Text style={styles.sectionTitle}>Regional Contacts (PROs)</Text>
          <Text style={styles.sectionSubtitle}>Public Relations Officers</Text>
        </View>
      </View>

      <TouchableOpacity 
        style={styles.viewAllButton}
        onPress={() => navigation.navigate('BranchDirectory')}
      >
        <Icon name="arrow-right-circle" size={22} color="#D4AF37" />
        <Text style={styles.viewAllText}>View All PRO Contacts</Text>
      </TouchableOpacity>

      {/* Show first 3 PROs as preview */}
      {publicRelationsOfficers.slice(0, 3).map((pro) => (
        <View key={pro.id} style={styles.proPreview}>
          <View style={styles.proAvatar}>
            <Icon name="account" size={20} color="#FFF" />
          </View>
          <View style={styles.proInfo}>
            <Text style={styles.proName}>{pro.name}</Text>
            <Text style={styles.proRegion}>{pro.region}</Text>
          </View>
          <TouchableOpacity onPress={() => openPhone(pro.phone[0])}>
            <Icon name="phone" size={22} color="#D4AF37" />
          </TouchableOpacity>
        </View>
      ))}
    </View>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {renderHeader()}
      
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {renderQuickActions()}
        {renderMainContact()}
        {renderUdupiContact()}
        {renderSocialMedia()}
        {renderOtherContacts()}

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Sri Vishwavallabha Tirtha Swamiji's Blessings
          </Text>
          <Text style={styles.footerSubtext}>
            ಶ್ರೀ ವಿಶ್ವವಲ್ಲಭ ತೀರ್ಥ ಶ್ರೀಪಾದರ ಆಶೀರ್ವಾದ
          </Text>
        </View>
      </ScrollView>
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
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 40,
  },
  quickActionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
    gap: 12,
  },
  quickAction: {
    alignItems: 'center',
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingVertical: 16,
    borderRadius: 16,
    shadowColor: '#4A3728',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  quickActionIcon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  quickActionText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#4A3728',
  },
  section: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#4A3728',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 3,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    gap: 14,
  },
  sectionIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: '#D4AF37',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#4A3728',
  },
  sectionSubtitle: {
    fontSize: 12,
    color: '#8B7355',
    marginTop: 2,
  },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
    gap: 14,
  },
  contactInfo: {
    flex: 1,
  },
  contactLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#8B7355',
    marginBottom: 6,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  contactText: {
    fontSize: 14,
    color: '#4A3728',
    lineHeight: 20,
  },
  contactLink: {
    fontSize: 14,
    color: '#D4AF37',
    fontWeight: '500',
    marginBottom: 4,
  },
  mapButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#4A3728',
    paddingVertical: 14,
    borderRadius: 12,
    marginTop: 12,
    gap: 8,
  },
  mapButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFF',
  },
  socialGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  socialButton: {
    width: '23%',
    alignItems: 'center',
    paddingVertical: 14,
    backgroundColor: '#FFF9E8',
    borderRadius: 14,
  },
  socialLabel: {
    fontSize: 10,
    color: '#6B5C4A',
    marginTop: 6,
    fontWeight: '600',
  },
  viewAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#D4AF37',
    paddingVertical: 14,
    borderRadius: 12,
    marginBottom: 16,
    gap: 8,
  },
  viewAllText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFF',
  },
  proPreview: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    borderTopWidth: 1,
    borderTopColor: '#F0E6D3',
  },
  proAvatar: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#D4AF37',
    alignItems: 'center',
    justifyContent: 'center',
  },
  proInfo: {
    flex: 1,
    marginLeft: 12,
  },
  proName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4A3728',
  },
  proRegion: {
    fontSize: 12,
    color: '#8B7355',
    marginTop: 2,
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 24,
    marginTop: 8,
  },
  footerText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4A3728',
    marginTop: 12,
    textAlign: 'center',
  },
  footerSubtext: {
    fontSize: 12,
    color: '#8B7355',
    marginTop: 4,
    textAlign: 'center',
  },
});

export default ContactUsScreen;
