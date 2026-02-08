import React from 'react';
import { Dimensions, ImageBackground, ScrollView, StyleSheet, Text, View } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import LinearGradient from 'react-native-linear-gradient';
import Animated, { FadeInDown, FadeIn } from 'react-native-reanimated';

import { madhwacharyaInfo } from '@/data/paramparaData';

// Import the actual Madhwacharya image
const MadhwacharyaImage = require('../../../../assets/photos/madhwacharyaru.jpeg');

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const HERO_HEIGHT = SCREEN_WIDTH * 1.2;

interface MadhwacharyaSectionProps {
  language?: 'en' | 'kn';
  onReadMore?: () => void;
}

// Kannada translation content
const kannadaContent = {
  incarnationLabel: 'ಮುಖ್ಯ ಪ್ರಾಣ ಅವತಾರ',
  founderLabel: 'ತತ್ವವಾದ (ದ್ವೈತ ವೇದಾಂತ) ದ ಸ್ಥಾಪಕರು',
  birthplaceLabel: 'ಜನ್ಮಸ್ಥಳ',
  birthplaceValue: 'ಪಾಜಕ, ಉಡುಪಿ ಜಿಲ್ಲೆ, ಕರ್ನಾಟಕ',
  philosophyLabel: 'ತತ್ವಶಾಸ್ತ್ರ',
  philosophyValue: 'ತತ್ವವಾದ (ದ್ವೈತ)',
  asramaGuruLabel: 'ಆಶ್ರಮ ಗುರು',
  incarnationValue: 'ಮುಖ್ಯ ಪ್ರಾಣ',
  tatvavadaTitle: 'ತತ್ವವಾದ ತತ್ವಶಾಸ್ತ್ರ',
  tatvavadaDesc: 'ಶ್ರೀ ಮಧ್ವಾಚಾರ್ಯರು ತತ್ವವಾದ (ದ್ವೈತ) ತತ್ವಶಾಸ್ತ್ರವನ್ನು ಸ್ಥಾಪಿಸಿದರು, ಇದು ಜೀವಾತ್ಮ, ಪರಮಾತ್ಮ (ವಿಷ್ಣು), ಮತ್ತು ಪ್ರಕೃತಿಯ ನಡುವಿನ ಶಾಶ್ವತ ಭೇದವನ್ನು ಒತ್ತಿಹೇಳುತ್ತದೆ. ಈ ಯಥಾರ್ಥವಾದಿ ಬಹುತ್ವವು ವೇದಾಂತ ತತ್ವಶಾಸ್ತ್ರದ ಮೂರು ಪ್ರಮುಖ ಶಾಖೆಗಳಲ್ಲಿ ಒಂದಾಗಿದೆ.',
  panchaBhedaTitle: 'ಪಂಚ ಭೇದ',
  panchaBhedaDesc: 'ಜೀವ-ಈಶ್ವರ, ಜೀವ-ಜೀವ, ಜೀವ-ಜಡ, ಈಶ್ವರ-ಜಡ, ಮತ್ತು ಜಡ-ಜಡ ನಡುವಿನ ಶಾಶ್ವತ ಭೇದ',
  vishnuSarvottamaTitle: 'ವಿಷ್ಣು ಸರ್ವೋತ್ತಮತ್ವ',
  vishnuSarvottamaDesc: 'ಶ್ರೀ ವಿಷ್ಣು (ನಾರಾಯಣ) ಅನಂತ ಕಲ್ಯಾಣ ಗುಣಗಳೊಂದಿಗೆ ಸರ್ವೋಚ್ಚ, ಸ್ವತಂತ್ರ ಪರಮಾತ್ಮ',
  keyWorksTitle: 'ಪ್ರಮುಖ ಗ್ರಂಥಗಳು (ಸರ್ವಮೂಲ ಗ್ರಂಥ)',
  biographyTitle: 'ಜೀವನಚರಿತ್ರೆ',
  biographyText: `ಆಸ್ತಿಕ ಸಂಪ್ರದಾಯಗಳಲ್ಲಿ, ಶ್ರೀ ಮಧ್ವಾಚಾರ್ಯರು ಗೌರವದ ಪ್ರಮುಖ ಸ್ಥಾನವನ್ನು ಹೊಂದಿದ್ದಾರೆ. ಶ್ರೀ ಮಧ್ವಾಚಾರ್ಯರ ಮಹಿಮೆಯನ್ನು ನಾರಾಯಣ ಪಂಡಿತರ ಸುಮಧ್ವವಿಜಯದಲ್ಲಿ ಚೆನ್ನಾಗಿ ಕೊಂಡಾಡಲಾಗಿದೆ.

ಶ್ರೀ ಮಧ್ವಾಚಾರ್ಯರು ವಾಯು ದೇವರ ಮೂರನೇ ಅವತಾರವೆಂದು ಪರಿಗಣಿಸಲಾಗಿದೆ. ಕರ್ನಾಟಕದ ಉಡುಪಿ ಜಿಲ್ಲೆಯ ಪವಿತ್ರ ಪಾಜಕದಲ್ಲಿ ಮಧ್ಯಗೇಹಭಟ್ಟ ಮತ್ತು ವೇದಾವತಿ ದಂಪತಿಗಳಿಗೆ ಜನಿಸಿದರು. ಶ್ರೀ ಮಧ್ವಾಚಾರ್ಯರು ಶ್ರೀ ಅಚ್ಯುತಪ್ರೇಕ್ಷತೀರ್ಥರಿಂದ ಸನ್ಯಾಸಾಶ್ರಮವನ್ನು ಸ್ವೀಕರಿಸಿದರು.

ಅವರು ಬಾಲ್ಯ ಮತ್ತು ಯೌವನದಲ್ಲಿ ಅನೇಕ ಪವಾಡಗಳನ್ನು ಮಾಡಿದರು. ಊರ್ಧ್ವಬದರಿಗೆ ಹೋಗಿ ಶ್ರೀ ವೇದವ್ಯಾಸ ಮತ್ತು ನಾರಾಯಣರ ಪವಿತ್ರ ದರ್ಶನವನ್ನು ಪಡೆದ ಮೊದಲಿಗರು. 'ಸರ್ವಮೂಲ' ಎಂದು ಪ್ರಸಿದ್ಧವಾದ 37 ಗ್ರಂಥಗಳನ್ನು ಬರೆದರು.

ಶ್ರೀ ಮಧ್ವಾಚಾರ್ಯರು ಉಡುಪಿಯಲ್ಲಿ ಪ್ರತ್ಯೇಕ ಮಠವನ್ನು ಸ್ಥಾಪಿಸಿ ಶ್ರೀ ಕೃಷ್ಣನ ಸಾಲಿಗ್ರಾಮ ಮೂರ್ತಿಯನ್ನು ಪ್ರತಿಷ್ಠಾಪಿಸಿದರು. ಎಂಟು ಪ್ರಸಿದ್ಧ ಸನ್ಯಾಸಿಗಳನ್ನು ನಾಮಕರಣ ಮಾಡಿ ಶ್ರೀ ಕೃಷ್ಣನ ಪೂಜೆ ಮತ್ತು ಸಿದ್ಧಾಂತ ಪ್ರಚಾರವನ್ನು ಅವರಿಗೆ ವಹಿಸಿದರು. ಹೀಗೆ ಅಷ್ಟಮಠಗಳು ಸ್ಥಾಪನೆಯಾದವು.`,
  legacyTitle: 'ಪರಂಪರೆ ಮತ್ತು ಪ್ರಭಾವ',
  legacyText: 'ಶ್ರೀ ಮಧ್ವಾಚಾರ್ಯರು ದ್ವೈತ ತತ್ವಶಾಸ್ತ್ರವನ್ನು ಸಂರಕ್ಷಿಸಲು ಮತ್ತು ಪ್ರಚಾರ ಮಾಡಲು ಉಡುಪಿಯಲ್ಲಿ ಎಂಟು ಮಠಗಳನ್ನು ಸ್ಥಾಪಿಸಿದರು. ಅವರ ನೇರ ಶಿಷ್ಯರು ಕರ್ನಾಟಕದಾದ್ಯಂತ ಹಲವಾರು ಮಠಗಳನ್ನು ಸ್ಥಾಪಿಸಿ ಅವರ ಬೋಧನೆಗಳನ್ನು ಮುಂದುವರಿಸಿದರು. ಸೋದೆ ವಾದಿರಾಜ ಮಠವು ಈ ಪವಿತ್ರ ಪರಂಪರೆಯ ಮೂಲಕ ತನ್ನ ವಂಶವನ್ನು ಹೊಂದಿದೆ, ಶ್ರೀ ವಾದಿರಾಜತೀರ್ಥರು ಈ ಸಂಪ್ರದಾಯದ ಅತ್ಯಂತ ವಿಖ್ಯಾತ ಸಂತರಲ್ಲಿ ಒಬ್ಬರು.',
  granthasLabel: 'ಗ್ರಂಥಗಳು',
  udupiMathasLabel: 'ಉಡುಪಿ ಮಠಗಳು',
  yearsLegacyLabel: 'ವರ್ಷಗಳ ಪರಂಪರೆ',
};

export const MadhwacharyaSection: React.FC<MadhwacharyaSectionProps> = ({ language = 'en', onReadMore }) => {
  const isKannada = language === 'kn';
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Full-Tile Hero Section */}
      <Animated.View entering={FadeIn.duration(600)} style={styles.heroContainer}>
        <ImageBackground 
          source={MadhwacharyaImage} 
          style={styles.heroImage}
          resizeMode="cover"
        >
          <LinearGradient
            colors={['transparent', 'rgba(0,0,0,0.3)', 'rgba(58, 42, 30, 0.95)']}
            locations={[0, 0.5, 1]}
            style={styles.heroGradient}
          >
            <View style={styles.heroContent}>
              <View style={styles.incarnationBadge}>
                <Icon name="om" size={14} color="#D4AF37" />
                <Text style={styles.incarnationText}>
                  {isKannada ? kannadaContent.incarnationLabel : 'Mukhya Prana Avatara'}
                </Text>
              </View>
              
              <Text style={styles.heroTitle}>
                {isKannada ? madhwacharyaInfo.nameKannada : madhwacharyaInfo.name}
              </Text>
              {!isKannada && Boolean(madhwacharyaInfo.nameKannada) && (
                <Text style={styles.heroTitleKannada}>{madhwacharyaInfo.nameKannada}</Text>
              )}
              
              <View style={styles.lifespanRow}>
                <Icon name="calendar-star" size={16} color="#D4AF37" />
                <Text style={styles.lifespanText}>
                  {madhwacharyaInfo.birthYear} - {madhwacharyaInfo.mahasamadhi}
                </Text>
              </View>
              
              <Text style={styles.heroPhilosophy}>
                {isKannada ? kannadaContent.founderLabel : 'Founder of Tatvavada (Dvaita Vedanta)'}
              </Text>
            </View>
          </LinearGradient>
        </ImageBackground>
      </Animated.View>

      {/* Quick Facts */}
      <Animated.View entering={FadeInDown.duration(400).delay(100)} style={styles.factsGrid}>
        <View style={styles.factCard}>
          <Icon name="map-marker" size={20} color="#D4AF37" />
          <Text style={styles.factLabel}>
            {isKannada ? kannadaContent.birthplaceLabel : 'Birthplace'}
          </Text>
          <Text style={styles.factValue}>
            {isKannada ? kannadaContent.birthplaceValue : madhwacharyaInfo.birthPlace}
          </Text>
        </View>
        <View style={styles.factCard}>
          <Icon name="book-open-page-variant" size={20} color="#D4AF37" />
          <Text style={styles.factLabel}>
            {isKannada ? kannadaContent.philosophyLabel : 'Philosophy'}
          </Text>
          <Text style={styles.factValue}>
            {isKannada ? kannadaContent.philosophyValue : madhwacharyaInfo.philosophy}
          </Text>
        </View>
        <View style={styles.factCard}>
          <Icon name="hands-pray" size={20} color="#D4AF37" />
          <Text style={styles.factLabel}>
            {isKannada ? kannadaContent.asramaGuruLabel : 'Ashrama Guru'}
          </Text>
          <Text style={styles.factValue}>{madhwacharyaInfo.asramaGuru}</Text>
        </View>
        <View style={styles.factCard}>
          <Icon name="om" size={20} color="#D4AF37" />
          <Text style={styles.factLabel}>
            {isKannada ? 'ಅವತಾರ' : 'Incarnation'}
          </Text>
          <Text style={styles.factValue}>
            {isKannada ? kannadaContent.incarnationValue : 'Mukhya Prana'}
          </Text>
        </View>
      </Animated.View>

      {/* Tatvavada Philosophy Section */}
      <Animated.View entering={FadeInDown.duration(400).delay(200)} style={styles.section}>
        <View style={styles.sectionHeader}>
          <Icon name="om" size={20} color="#922B3E" />
          <Text style={styles.sectionTitle}>
            {isKannada ? kannadaContent.tatvavadaTitle : 'Tatvavada Philosophy'}
          </Text>
        </View>
        <Text style={styles.sectionText}>
          {isKannada ? kannadaContent.tatvavadaDesc : `Sri Madhwacharya established the Tatvavada (Dvaita) school of philosophy, 
          which emphasizes the eternal distinction between the individual soul (Jiva), 
          the Supreme Being (Vishnu), and the material world (Prakriti). This realistic 
          pluralism stands as one of the three major schools of Vedanta philosophy.`}
        </Text>
        
        <View style={styles.philosophyHighlights}>
          <View style={styles.highlightItem}>
            <Text style={styles.highlightTitle}>
              {isKannada ? kannadaContent.panchaBhedaTitle : 'Five-fold Difference (Pancha Bheda)'}
            </Text>
            <Text style={styles.highlightText}>
              {isKannada ? kannadaContent.panchaBhedaDesc : 'Eternal distinction between Jiva-Ishwara, Jiva-Jiva, Jiva-Jada, Ishwara-Jada, and Jada-Jada'}
            </Text>
          </View>
          <View style={styles.highlightItem}>
            <Text style={styles.highlightTitle}>
              {isKannada ? kannadaContent.vishnuSarvottamaTitle : 'Vishnu Sarvottamatva'}
            </Text>
            <Text style={styles.highlightText}>
              {isKannada ? kannadaContent.vishnuSarvottamaDesc : 'Lord Vishnu (Narayana) is the supreme, independent being with infinite auspicious qualities'}
            </Text>
          </View>
        </View>
      </Animated.View>

      {/* Key Works */}
      {madhwacharyaInfo.keyWorks && madhwacharyaInfo.keyWorks.length > 0 && (
        <Animated.View entering={FadeInDown.duration(400).delay(300)} style={styles.section}>
          <View style={styles.sectionHeader}>
            <Icon name="script-text" size={20} color="#922B3E" />
            <Text style={styles.sectionTitle}>
              {isKannada ? kannadaContent.keyWorksTitle : 'Key Works (Sarva Moola Grantha)'}
            </Text>
          </View>
          
          <View style={styles.worksGrid}>
            {madhwacharyaInfo.keyWorks.map((work) => (
              <View key={work} style={styles.workChip}>
                <Text style={styles.workChipText}>{work}</Text>
              </View>
            ))}
          </View>
        </Animated.View>
      )}

      {/* Biography */}
      <Animated.View entering={FadeInDown.duration(400).delay(400)} style={styles.section}>
        <View style={styles.sectionHeader}>
          <Icon name="book-open-variant" size={20} color="#922B3E" />
          <Text style={styles.sectionTitle}>
            {isKannada ? kannadaContent.biographyTitle : 'Biography'}
          </Text>
        </View>
        <Text style={styles.biographyText}>
          {isKannada ? kannadaContent.biographyText : madhwacharyaInfo.description}
        </Text>
      </Animated.View>

      {/* Influence */}
      <Animated.View entering={FadeInDown.duration(400).delay(500)} style={styles.section}>
        <View style={styles.sectionHeader}>
          <Icon name="star-four-points" size={20} color="#922B3E" />
          <Text style={styles.sectionTitle}>
            {isKannada ? kannadaContent.legacyTitle : 'Legacy & Influence'}
          </Text>
        </View>
        <Text style={styles.sectionText}>
          {isKannada ? kannadaContent.legacyText : `Sri Madhwacharya established eight mathas in Udupi to preserve and propagate 
          Dvaita philosophy. His direct disciples carried forward his teachings, establishing 
          numerous mathas across Karnataka. The Sode Vadiraja Matha traces its lineage through 
          this sacred parampara, with Sri Vadirajatirtha being one of the most celebrated saints 
          in this tradition.`}
        </Text>
        
        <View style={styles.statsBanner}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>37+</Text>
            <Text style={styles.statLabel}>
              {isKannada ? kannadaContent.granthasLabel : 'Granthas'}
            </Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>8</Text>
            <Text style={styles.statLabel}>
              {isKannada ? kannadaContent.udupiMathasLabel : 'Udupi Mathas'}
            </Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>800+</Text>
            <Text style={styles.statLabel}>
              {isKannada ? kannadaContent.yearsLegacyLabel : 'Years of Legacy'}
            </Text>
          </View>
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
  incarnationBadge: {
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
  incarnationText: {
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
  lifespanRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    gap: 8,
  },
  lifespanText: {
    color: '#D4AF37',
    fontSize: 14,
    fontWeight: '600',
  },
  heroPhilosophy: {
    color: 'rgba(255,255,255,0.75)',
    fontSize: 14,
    marginTop: 10,
    fontStyle: 'italic',
  },
  placeholderEmoji: {
    fontSize: 48,
  },
  placeholderText: {
    fontSize: 10,
    color: '#6B5344',
    marginTop: 4,
    textAlign: 'center',
  },
  factsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 12,
    gap: 8,
  },
  factCard: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: '#FFFFFF',
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E8E0D0',
  },
  factIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  factLabel: {
    fontSize: 10,
    color: '#9E9E9E',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  factValue: {
    fontSize: 13,
    fontWeight: '600',
    color: '#3A2A1E',
    textAlign: 'center',
    marginTop: 4,
  },
  section: {
    marginHorizontal: 16,
    marginTop: 20,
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
  sectionText: {
    fontSize: 14,
    color: '#4A3728',
    lineHeight: 22,
  },
  philosophyHighlights: {
    marginTop: 16,
    gap: 12,
  },
  highlightItem: {
    backgroundColor: '#FFF9E8',
    padding: 12,
    borderRadius: 10,
    borderLeftWidth: 3,
    borderLeftColor: '#D4AF37',
  },
  highlightTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#3A2A1E',
  },
  highlightText: {
    fontSize: 12,
    color: '#6B5344',
    marginTop: 4,
    lineHeight: 18,
  },
  worksGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  workChip: {
    backgroundColor: '#FFF9E8',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#D4AF37',
  },
  workChipText: {
    fontSize: 12,
    color: '#6B5344',
    fontWeight: '500',
  },
  biographyText: {
    fontSize: 14,
    color: '#4A3728',
    lineHeight: 24,
  },
  statsBanner: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    marginTop: 16,
    backgroundColor: '#FFF9E8',
    padding: 16,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#D4AF37',
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 22,
    fontWeight: '800',
    color: '#D4AF37',
  },
  statLabel: {
    fontSize: 10,
    color: '#8B7355',
    textTransform: 'uppercase',
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    height: 30,
    backgroundColor: '#E8E0D0',
  },
  bottomPadding: {
    height: 40,
  },
});

export default MadhwacharyaSection;
