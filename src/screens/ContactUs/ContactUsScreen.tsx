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
      <View style={styles.headerCenter}>
        <Text style={styles.headerTitle}>Contact Us</Text>
        <Text style={styles.headerSubtitle}>ಸಂಪರ್ಕಿಸಿ</Text>
      </View>
      <View style={styles.headerRight} />
    </View>
  );

  const renderQuickActions = () => (
    <View style={styles.quickActionsContainer}>
      <TouchableOpacity 
        style={styles.quickAction}
        onPress={() => openPhone(contactInfo.mainPhone)}
      >
        <View style={[styles.quickActionIcon, { backgroundColor: '#27AE60' }]}>
          <Icon name="phone" size={24} color="#FFF" />
        </View>
        <Text style={styles.quickActionText}>Call</Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={styles.quickAction}
        onPress={() => openEmail(contactInfo.email)}
      >
        <View style={[styles.quickActionIcon, { backgroundColor: '#E74C3C' }]}>
          <Icon name="email" size={24} color="#FFF" />
        </View>
        <Text style={styles.quickActionText}>Email</Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={styles.quickAction}
        onPress={() => openWebsite(`https://wa.me/${contactInfo.whatsapp.replace(/[^0-9]/g, '')}`)}
      >
        <View style={[styles.quickActionIcon, { backgroundColor: '#25D366' }]}>
          <Icon name="whatsapp" size={24} color="#FFF" />
        </View>
        <Text style={styles.quickActionText}>WhatsApp</Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={styles.quickAction}
        onPress={() => mainMatha && openMaps(mainMatha.latitude, mainMatha.longitude, mainMatha.name)}
      >
        <View style={[styles.quickActionIcon, { backgroundColor: '#4285F4' }]}>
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
            <Icon name="map-marker" size={20} color="#922B3E" />
            <View style={styles.contactInfo}>
              <Text style={styles.contactLabel}>Address</Text>
              <Text style={styles.contactText}>{mainMatha.address}</Text>
              <Text style={styles.contactText}>{mainMatha.city}, {mainMatha.state} - {mainMatha.pincode}</Text>
            </View>
          </View>

          <View style={styles.contactRow}>
            <Icon name="phone" size={20} color="#922B3E" />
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
        <Icon name="email" size={20} color="#922B3E" />
        <View style={styles.contactInfo}>
          <Text style={styles.contactLabel}>Email</Text>
          <TouchableOpacity onPress={() => openEmail(contactInfo.email)}>
            <Text style={styles.contactLink}>{contactInfo.email}</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.contactRow}>
        <Icon name="web" size={20} color="#922B3E" />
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
        <View style={[styles.sectionIconContainer, { backgroundColor: '#3498DB' }]}>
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
          <Icon name="facebook" size={28} color="#1877F2" />
          <Text style={styles.socialLabel}>Facebook</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.socialButton}
          onPress={() => openWebsite(contactInfo.socialMedia.youtube)}
        >
          <Icon name="youtube" size={28} color="#FF0000" />
          <Text style={styles.socialLabel}>YouTube</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.socialButton}
          onPress={() => openWebsite(contactInfo.socialMedia.instagram)}
        >
          <Icon name="instagram" size={28} color="#E4405F" />
          <Text style={styles.socialLabel}>Instagram</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.socialButton}
          onPress={() => openWebsite(contactInfo.socialMedia.twitter)}
        >
          <Icon name="twitter" size={28} color="#1DA1F2" />
          <Text style={styles.socialLabel}>Twitter</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderOtherContacts = () => (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <View style={[styles.sectionIconContainer, { backgroundColor: '#8E44AD' }]}>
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
        <Icon name="arrow-right-circle" size={22} color="#922B3E" />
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
            <Icon name="phone" size={22} color="#27AE60" />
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
          <Icon name="om" size={32} color="#D4AF37" />
          <Text style={styles.footerText}>
            Sri Vishwapriya Tirtha Swamiji's Blessings
          </Text>
          <Text style={styles.footerSubtext}>
            ಶ್ರೀ ವಿಶ್ವಪ್ರಿಯ ತೀರ್ಥ ಶ್ರೀಪಾದರ ಆಶೀರ್ವಾದ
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
    marginBottom: 20,
  },
  quickAction: {
    alignItems: 'center',
    flex: 1,
  },
  quickActionIcon: {
    width: 52,
    height: 52,
    borderRadius: 26,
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
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#F0E6D3',
    shadowColor: '#4A3728',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    gap: 12,
  },
  sectionIconContainer: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#922B3E',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#4A3728',
  },
  sectionSubtitle: {
    fontSize: 13,
    color: '#8B7355',
    marginTop: 2,
  },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
    gap: 12,
  },
  contactInfo: {
    flex: 1,
  },
  contactLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#8B7355',
    marginBottom: 4,
    textTransform: 'uppercase',
  },
  contactText: {
    fontSize: 14,
    color: '#4A3728',
    lineHeight: 20,
  },
  contactLink: {
    fontSize: 14,
    color: '#922B3E',
    textDecorationLine: 'underline',
    marginBottom: 2,
  },
  mapButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#4285F4',
    paddingVertical: 12,
    borderRadius: 10,
    marginTop: 8,
    gap: 8,
  },
  mapButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#FFF',
  },
  socialGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  socialButton: {
    width: (width - 80) / 4,
    alignItems: 'center',
    paddingVertical: 12,
    backgroundColor: '#FFF9E8',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#F0E6D3',
  },
  socialLabel: {
    fontSize: 10,
    color: '#8B7355',
    marginTop: 4,
    fontWeight: '500',
  },
  viewAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFF9E8',
    paddingVertical: 12,
    borderRadius: 10,
    marginBottom: 16,
    gap: 8,
    borderWidth: 1,
    borderColor: '#D4AF37',
  },
  viewAllText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#922B3E',
  },
  proPreview: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#F0E6D3',
  },
  proAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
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
