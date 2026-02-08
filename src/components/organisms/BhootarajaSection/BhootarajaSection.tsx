import React from 'react';
import { Dimensions, ImageBackground, Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import LinearGradient from 'react-native-linear-gradient';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';

import { bhootarajaInfo } from '@/data/paramparaData';

// Import the actual Bhootaraja image
const BhootarajaImage = require('../../../../assets/photos/bhootaraja.jpeg');

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const HERO_HEIGHT = SCREEN_WIDTH * 1.15;

interface BhootarajaSectionProps {
  language?: 'en' | 'kn';
  onLearnMore?: () => void;
}

// Kannada translation content
const kannadaContent = {
  divineProtector: 'ದೈವಿಕ ರಕ್ಷಕ',
  guardianSubtitle: 'ಶ್ರೀ ಸೋದೆ ವಾದಿರಾಜ ಮಠದ ರಕ್ಷಕ',
  blessedBy: 'ಶ್ರೀ ವಾದಿರಾಜತೀರ್ಥರಿಂದ ಆಶೀರ್ವಾದಿತ',
  divineOrigin: 'ದೈವಿಕ ಮೂಲ',
  divineOriginDesc: 'ಶ್ರೀ ವಾದಿರಾಜತೀರ್ಥರಿಂದ ರಕ್ಷಕನಾಗಿ ಆಶೀರ್ವಾದಿತ',
  sacredRole: 'ಪವಿತ್ರ ಪಾತ್ರ',
  sacredRoleDesc: 'ಮಠ ಮತ್ತು ಅದರ ಭಕ್ತರ ರಕ್ಷಕ ದೇವತೆ',
  divineStory: 'ದೈವಿಕ ಕಥೆ',
  description: `ಶ್ರೀ ಭೂತರಾಜರು ಶ್ರೀ ವಾದಿರಾಜತೀರ್ಥರ ದೈವಿಕ ಸೇವಕ (ಮುಖ್ಯಕಿಂಕರ), ಮಹಾನ್ ಸಂತರ ಸೇವೆಯಲ್ಲಿ ಅತ್ಯಂತ ಭಕ್ತಿಯಿಂದ ತೊಡಗಿಸಿಕೊಂಡಿದ್ದಾರೆ.

ಪವಿತ್ರ ಸಂಪ್ರದಾಯದ ಪ್ರಕಾರ, ಶ್ರೀ ವಾದಿರಾಜರು ಶ್ರೀ ಭೂತರಾಜರ ಮೇಲಿನ ಶಾಪದ ಪ್ರತಿಕೂಲ ಪರಿಣಾಮವನ್ನು ನಿವಾರಿಸಿ ಅತೀಂದ್ರಿಯ ಶಕ್ತಿಗಳಿಂದ ಅವರನ್ನು ಆಶೀರ್ವದಿಸಿದರು. ಅಂದಿನಿಂದ, ಭೂತರಾಜರು ಗುರುಗಳ ಪ್ರಧಾನ ಸೇವಕರಾಗಿ, ಅವರ ಭಕ್ತಿಪೂರ್ವಕ ಸೇವೆಯಲ್ಲಿ ತೊಡಗಿದ್ದಾರೆ.

ಶ್ರೀ ವಾದಿರಾಜರು ಊರ್ಧ್ವಬದರಿಯಲ್ಲಿ ಶ್ರೀ ವೇದವ್ಯಾಸರಿಂದ ತ್ರಿವಿಕ್ರಮ ವಿಗ್ರಹವನ್ನು ಸ್ವೀಕರಿಸಿದಾಗ, ಪ್ರತಿಷ್ಠಾಪನೆಗಾಗಿ ಪವಿತ್ರ ವಿಗ್ರಹವನ್ನು ಸೊಂಡಕ್ಕೆ ಸಾಗಿಸಿದ ಶ್ರೀ ಭೂತರಾಜರು.

ಸೋದೆಯ ಪಂಚ ವೃಂದಾವನದ ಬಳಿಯ ಕಾರಿಡಾರ್‌ನಲ್ಲಿ ಶ್ರೀ ಭೂತರಾಜರಿಗೆ ಸಮರ್ಪಿತ ದೇವಾಲಯ ಇದೆ. ಭಕ್ತರು ಮುಖ್ಯ ವೃಂದಾವನಕ್ಕೆ ಹೋಗುವ ಮೊದಲು ಶ್ರೀ ಭೂತರಾಜರಿಗೆ ಗೌರವ ಸಲ್ಲಿಸುತ್ತಾರೆ.`,
  quote: '"ಶ್ರೀ ಭೂತರಾಜರು ಶ್ರೀ ವಾದಿರಾಜತೀರ್ಥರ ದೈವಿಕ ಕೃಪೆಯ ಸಾಕ್ಷಿಯಾಗಿ ನಿಂತಿದ್ದಾರೆ, ಶುದ್ಧ ಹೃದಯದಿಂದ ಅವರ ಆಶ್ರಯ ಪಡೆಯುವ ಭಕ್ತರನ್ನು ಆಶೀರ್ವದಿಸುತ್ತಾ ರಕ್ಷಿಸುತ್ತಿದ್ದಾರೆ."',
  significance: 'ಮಹತ್ವ',
  significanceDesc: 'ಶ್ರೀ ಭೂತರಾಜರು ಸೋದೆ ಮಠದ ದೈವಿಕ ರಕ್ಷಕ ಮತ್ತು ದ್ವಾರಪಾಲಕರಾಗಿ ಸೇವೆ ಸಲ್ಲಿಸುತ್ತಾರೆ. ಶ್ರೀ ವಾದಿರಾಜತೀರ್ಥರ ವೃಂದಾವನವನ್ನು ಸಮೀಪಿಸುವ ಮೊದಲು ಅವರ ಆಶೀರ್ವಾದವನ್ನು ಪಡೆಯುವುದು ವಿಶೇಷ ಕೃಪೆ ಮತ್ತು ಇಷ್ಟಾರ್ಥಗಳ ನೆರವೇರಿಕೆಯನ್ನು ತರುತ್ತದೆ ಎಂದು ಭಕ್ತರು ನಂಬುತ್ತಾರೆ.',
  highlights: [
    'ಮುಖ್ಯ ದೇವತೆಯೊಂದಿಗೆ ದೈನಂದಿನ ಪೂಜೆ ನಡೆಸಲಾಗುತ್ತದೆ',
    'ವಾದಿರಾಜರ ಆರಾಧನೆಯ ಸಮಯದಲ್ಲಿ ವಿಶೇಷ ಆಚರಣೆಗಳು',
    'ಭಕ್ತರು ರಕ್ಷಣೆ ಮತ್ತು ಕ್ಷೇಮಕ್ಕಾಗಿ ಆಶೀರ್ವಾದ ಪಡೆಯುತ್ತಾರೆ',
  ],
  divineMiracles: 'ದೈವಿಕ ಪವಾಡಗಳು',
  miracles: [
    'ಭಕ್ತರನ್ನು ದುಷ್ಟ ಶಕ್ತಿಗಳು ಮತ್ತು ನಕಾರಾತ್ಮಕ ಶಕ್ತಿಗಳಿಂದ ರಕ್ಷಿಸುತ್ತಾರೆ',
    'ಕಳೆದುಹೋದ ಪ್ರಯಾಣಿಕರನ್ನು ಮಠದ ಆವರಣಕ್ಕೆ ಮಾರ್ಗದರ್ಶನ ಮಾಡುತ್ತಾರೆ',
    'ಪ್ರಾಮಾಣಿಕ ಭಕ್ತರ ಆಸೆಗಳನ್ನು ಈಡೇರಿಸುತ್ತಾರೆ',
    'ರಾತ್ರಿ ಹಗಲು ಮಠದ ಆವರಣವನ್ನು ಕಾಯುತ್ತಾರೆ',
  ],
  templeTitle: 'ಶ್ರೀ ಭೂತರಾಜ ಸನ್ನಿಧಿ',
  viewOnMaps: 'ಗೂಗಲ್ ಮ್ಯಾಪ್ಸ್‌ನಲ್ಲಿ ನೋಡಿ',
  prayerTitle: 'ಭೂತರಾಜ ಪ್ರಾರ್ಥನೆ',
};

export const BhootarajaSection: React.FC<BhootarajaSectionProps> = ({ language = 'en', onLearnMore }) => {
  const isKannada = language === 'kn';
  const openTempleMap = () => {
    if (bhootarajaInfo.templeLocation?.latitude && bhootarajaInfo.templeLocation?.longitude) {
      const url = `https://www.google.com/maps/search/?api=1&query=${bhootarajaInfo.templeLocation.latitude},${bhootarajaInfo.templeLocation.longitude}`;
      Linking.openURL(url);
    }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Full-Tile Hero Section */}
      <Animated.View entering={FadeIn.duration(600)} style={styles.heroContainer}>
        <ImageBackground 
          source={BhootarajaImage} 
          style={styles.heroImage}
          resizeMode="cover"
        >
          <LinearGradient
            colors={['transparent', 'rgba(0,0,0,0.4)', 'rgba(58, 42, 30, 0.95)']}
            locations={[0, 0.5, 1]}
            style={styles.heroGradient}
          >
            <View style={styles.heroContent}>
              <View style={styles.divineBadge}>
                <Icon name="shield-star" size={14} color="#D4AF37" />
                <Text style={styles.divineText}>
                  {isKannada ? kannadaContent.divineProtector : 'Divine Protector'}
                </Text>
              </View>
              
              <Text style={styles.heroTitle}>
                {isKannada ? bhootarajaInfo.nameKannada : bhootarajaInfo.name}
              </Text>
              {!isKannada && Boolean(bhootarajaInfo.nameKannada) && (
                <Text style={styles.heroTitleKannada}>{bhootarajaInfo.nameKannada}</Text>
              )}
              
              <Text style={styles.heroSubtitle}>
                {isKannada ? kannadaContent.guardianSubtitle : 'Guardian of Sri Sode Vadiraja Matha'}
              </Text>
              
              <View style={styles.blessingRow}>
                <Icon name="star-four-points" size={12} color="rgba(212, 175, 55, 0.8)" />
                <Text style={styles.blessingText}>
                  {isKannada ? kannadaContent.blessedBy : 'Blessed by Sri Vadirajatirtha'}
                </Text>
                <Icon name="star-four-points" size={12} color="rgba(212, 175, 55, 0.8)" />
              </View>
            </View>
          </LinearGradient>
        </ImageBackground>
      </Animated.View>

      {/* Divine Connection */}
      <Animated.View entering={FadeInDown.duration(400).delay(100)} style={styles.connectionSection}>
        <View style={styles.connectionCard}>
          <Icon name="star-four-points" size={24} color="#D4AF37" />
          <Text style={styles.connectionTitle}>
            {isKannada ? kannadaContent.divineOrigin : 'Divine Origin'}
          </Text>
          <Text style={styles.connectionText}>
            {isKannada ? kannadaContent.divineOriginDesc : 'Blessed as protector by Sri Vadirajatirtha himself'}
          </Text>
        </View>
        
        <View style={styles.connectionCard}>
          <Icon name="shield-cross" size={24} color="#D4AF37" />
          <Text style={styles.connectionTitle}>
            {isKannada ? kannadaContent.sacredRole : 'Sacred Role'}
          </Text>
          <Text style={styles.connectionText}>
            {isKannada ? kannadaContent.sacredRoleDesc : 'Guardian deity of the Matha and its devotees'}
          </Text>
        </View>
      </Animated.View>

      {/* Story Section */}
      <Animated.View entering={FadeInDown.duration(400).delay(200)} style={styles.storySection}>
        <View style={styles.sectionHeader}>
          <Icon name="book-open-variant" size={20} color="#922B3E" />
          <Text style={styles.sectionTitle}>
            {isKannada ? kannadaContent.divineStory : 'The Divine Story'}
          </Text>
        </View>
        
        <Text style={styles.storyText}>
          {isKannada ? kannadaContent.description : bhootarajaInfo.description}
        </Text>
        
        <View style={styles.quoteBox}>
          <Text style={styles.quoteText}>
            {isKannada ? kannadaContent.quote : `"Sri Bhootaraja stands as a testament to Sri Vadirajatirtha's divine grace, 
            continuing to bless and protect devotees who seek his shelter."`}
          </Text>
        </View>
      </Animated.View>

      {/* Significance */}
      <Animated.View entering={FadeInDown.duration(400).delay(300)} style={styles.section}>
        <View style={styles.sectionHeader}>
          <Icon name="om" size={20} color="#922B3E" />
          <Text style={styles.sectionTitle}>
            {isKannada ? kannadaContent.significance : 'Significance'}
          </Text>
        </View>
        
        <Text style={styles.sectionText}>
          {isKannada ? kannadaContent.significanceDesc : bhootarajaInfo.significance}
        </Text>
        
        <View style={styles.highlightsList}>
          <View style={styles.highlightItem}>
            <Text style={styles.highlightBullet}>•</Text>
            <Text style={styles.highlightText}>
              {isKannada ? kannadaContent.highlights[0] : 'Daily worship performed alongside the main deity'}
            </Text>
          </View>
          <View style={styles.highlightItem}>
            <Text style={styles.highlightBullet}>•</Text>
            <Text style={styles.highlightText}>
              {isKannada ? kannadaContent.highlights[1] : 'Special rituals during Vadirajara Aradhana'}
            </Text>
          </View>
          <View style={styles.highlightItem}>
            <Text style={styles.highlightBullet}>•</Text>
            <Text style={styles.highlightText}>
              {isKannada ? kannadaContent.highlights[2] : 'Devotees seek blessings for protection and well-being'}
            </Text>
          </View>
        </View>
      </Animated.View>

      {/* Miracles */}
      {bhootarajaInfo.miracles && bhootarajaInfo.miracles.length > 0 && (
        <Animated.View entering={FadeInDown.duration(400).delay(400)} style={styles.section}>
          <View style={styles.sectionHeader}>
            <Icon name="star" size={20} color="#922B3E" />
            <Text style={styles.sectionTitle}>
              {isKannada ? kannadaContent.divineMiracles : 'Divine Miracles'}
            </Text>
          </View>
          
          {(isKannada ? kannadaContent.miracles : bhootarajaInfo.miracles).map((miracle, index) => (
            <View key={`miracle-${index}`} style={styles.miracleCard}>
              <View style={styles.miracleNumber}>
                <Text style={styles.miracleNumberText}>•</Text>
              </View>
              <Text style={styles.miracleText}>{miracle}</Text>
            </View>
          ))}
        </Animated.View>
      )}

      {/* Temple Location */}
      {bhootarajaInfo.templeLocation && (
        <Animated.View entering={FadeInDown.duration(400).delay(500)} style={styles.locationSection}>
          <View style={styles.sectionHeader}>
            <Icon name="map-marker" size={20} color="#922B3E" />
            <Text style={styles.sectionTitle}>
              {isKannada ? kannadaContent.templeTitle : 'Sri Bhootaraja Sannidhi'}
            </Text>
          </View>
          
          <View style={styles.locationCard}>
            <Text style={styles.locationName}>{bhootarajaInfo.templeLocation.name}</Text>
            <Text style={styles.locationAddress}>{bhootarajaInfo.templeLocation.address}</Text>
            
            {bhootarajaInfo.templeLocation.latitude && (
              <Pressable style={styles.mapButton} onPress={openTempleMap}>
                <Icon name="google-maps" size={18} color="#FFF" />
                <Text style={styles.mapButtonText}>
                  {isKannada ? kannadaContent.viewOnMaps : 'View on Google Maps'}
                </Text>
              </Pressable>
            )}
          </View>
        </Animated.View>
      )}

      {/* Prayer Section */}
      <Animated.View entering={FadeInDown.duration(400).delay(600)} style={styles.prayerSection}>
        <View style={styles.prayerTitleRow}>
          <Icon name="hands-pray" size={18} color="#D4AF37" />
          <Text style={styles.prayerTitle}>
            {isKannada ? kannadaContent.prayerTitle : 'Bhootaraja Prarthane'}
          </Text>
          <Icon name="hands-pray" size={18} color="#D4AF37" />
        </View>
        <View style={styles.prayerCard}>
          <Text style={styles.prayerText}>
            ಶ್ರೀ ಭೂತರಾಜ ದೇವರಿಗೆ ನಮಃ{'\n'}
            Sri Bhootaraja Devara namaha
          </Text>
        </View>
      </Animated.View>

      <View style={styles.bottomPadding} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFEF7',
  },
  heroContainer: {
    width: '100%',
    height: HERO_HEIGHT,
    overflow: 'hidden',
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  heroGradient: {
    flex: 1,
    justifyContent: 'flex-end',
    padding: 20,
    paddingBottom: 28,
  },
  heroContent: {
    alignItems: 'flex-start',
  },
  divineBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(212, 175, 55, 0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.5)',
    marginBottom: 12,
    gap: 6,
  },
  divineText: {
    color: '#D4AF37',
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.3,
  },
  heroTitle: {
    fontSize: 32,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: -0.5,
  },
  heroTitleKannada: {
    fontSize: 20,
    color: 'rgba(255,255,255,0.85)',
    marginTop: 4,
    fontWeight: '400',
  },
  heroSubtitle: {
    color: 'rgba(255,255,255,0.75)',
    fontSize: 14,
    marginTop: 10,
  },
  blessingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    gap: 8,
  },
  blessingText: {
    color: '#D4AF37',
    fontSize: 13,
    fontWeight: '500',
    fontStyle: 'italic',
  },
  photoPlaceholder: {
    width: '100%',
    height: '100%',
    backgroundColor: '#FFFEF7',
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderEmoji: {
    fontSize: 56,
  },
  connectionSection: {
    flexDirection: 'row',
    padding: 16,
    gap: 12,
  },
  connectionCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E8E0D0',
  },
  connectionIcon: {
    fontSize: 28,
    marginBottom: 8,
  },
  connectionTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#3A2A1E',
  },
  connectionText: {
    fontSize: 11,
    color: '#6B5344',
    textAlign: 'center',
    marginTop: 4,
    lineHeight: 16,
  },
  storySection: {
    marginHorizontal: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E8E0D0',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionIcon: {
    fontSize: 20,
    marginRight: 8,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#4A3728',
  },
  storyText: {
    fontSize: 14,
    color: '#4A3728',
    lineHeight: 24,
  },
  quoteBox: {
    marginTop: 16,
    backgroundColor: '#FFF9E8',
    padding: 14,
    borderRadius: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#D4AF37',
  },
  quoteText: {
    fontSize: 13,
    color: '#6B5344',
    fontStyle: 'italic',
    lineHeight: 20,
  },
  section: {
    marginHorizontal: 16,
    marginTop: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E8E0D0',
  },
  sectionText: {
    fontSize: 14,
    color: '#4A3728',
    lineHeight: 22,
  },
  highlightsList: {
    marginTop: 12,
    gap: 8,
  },
  highlightItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  highlightBullet: {
    color: '#D4AF37',
    fontSize: 16,
    marginRight: 8,
    fontWeight: '700',
  },
  highlightText: {
    flex: 1,
    fontSize: 13,
    color: '#4A3728',
    lineHeight: 18,
  },
  miracleCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#FFF9E8',
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
  },
  miracleNumber: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#922B3E',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  miracleNumberText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  miracleText: {
    flex: 1,
    fontSize: 13,
    color: '#4A3728',
    lineHeight: 20,
  },
  locationSection: {
    margin: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E8E0D0',
  },
  locationCard: {
    backgroundColor: '#FFF9E8',
    padding: 14,
    borderRadius: 12,
  },
  locationName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#3A2A1E',
  },
  locationAddress: {
    fontSize: 13,
    color: '#6B5344',
    marginTop: 4,
    lineHeight: 18,
  },
  mapButton: {
    marginTop: 12,
    backgroundColor: '#D4AF37',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  mapButtonIcon: {
    fontSize: 16,
  },
  mapButtonText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
  },
  prayerSection: {
    margin: 16,
    alignItems: 'center',
  },
  prayerTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  prayerTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#922B3E',
  },
  prayerCard: {
    backgroundColor: '#FFF9E8',
    padding: 20,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#D4AF37',
    width: '100%',
  },
  prayerText: {
    fontSize: 15,
    color: '#3A2A1E',
    textAlign: 'center',
    lineHeight: 24,
    fontWeight: '500',
  },
  bottomPadding: {
    height: 40,
  },
});

export default BhootarajaSection;
