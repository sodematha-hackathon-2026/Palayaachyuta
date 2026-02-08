import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

import { mathaHistory } from '@/data/paramparaData';

interface MathaHistorySectionProps {
  language?: 'en' | 'kn';
}

// Kannada translation content
const kannadaContent = {
  title: 'ಶ್ರೀ ಸೋದೆ ವಾದಿರಾಜ ಮಠ',
  subTitle: 'ಶ್ರೀ ಮಧ್ವಾಚಾರ್ಯರಿಂದ ಸ್ಥಾಪಿತ ಅಷ್ಟಮಠಗಳಲ್ಲಿ ಒಂದು',
  established: 'ಸ್ಥಾಪಿತ',
  headquartersLabel: 'ಮುಖ್ಯಕಾರ್ಯಾಲಯ',
  headquartersValue: 'ಸೋದೆ (ಸೊಂದ)',
  founderLabel: 'ಸ್ಥಾಪಕರು',
  founderValue: 'ಶ್ರೀ ಮಧ್ವಾಚಾರ್ಯ',
  historyTitle: 'ಇತಿಹಾಸ ಮತ್ತು ಮೂಲ',
  description: `ಸೋದೆ ಮಠವು ಶ್ರೀ ಮಧ್ವಾಚಾರ್ಯರಿಂದ ಸ್ಥಾಪಿಸಲಾದ ಅಷ್ಟಮಠಗಳಲ್ಲಿ ಒಂದಾಗಿದೆ. ಮಂಗಳೂರಿನಿಂದ 281 ಕಿ.ಮೀ ಉತ್ತರಕ್ಕೆ ಸೋದೆ ಎಂಬ ಸಣ್ಣ ಗ್ರಾಮವಿದೆ. ಇದನ್ನು ಸೋಧ, ಸೊಂದ ಮತ್ತು ಸ್ವಾದಿ ಎಂದೂ ಕರೆಯುತ್ತಾರೆ. ಈ ಗ್ರಾಮವು ಸೋದೆ ಮಠದ ಪ್ರಧಾನ ಕಛೇರಿಯಾಗಿರುವುದರಿಂದ ವಿಶೇಷವಾಗಿದೆ.

ಮಠದ ಹೊರಗೆ ಹಯಗ್ರೀವ ಸಮುದ್ರ ಎಂಬ ಕೆರೆಯಿದೆ. ಕೆರೆಯ ಪಶ್ಚಿಮಕ್ಕೆ ರಾಮ ತ್ರಿವಿಕ್ರಮ ದೇವಾಲಯದ ಮುಂದೆ ಹಂಸ ಮತ್ತು ಗರುಡನ ಚಿತ್ರಣಗಳೊಂದಿಗೆ ಧ್ವಜಸ್ತಂಭವನ್ನು ನೋಡಬಹುದು.`,
  milestonesTitle: 'ಪ್ರಮುಖ ಮೈಲುಗಲ್ಲುಗಳು',
  milestones: [
    { year: '13ನೇ ಶತಮಾನ', event: 'ಶ್ರೀ ಮಧ್ವಾಚಾರ್ಯರಿಂದ ಅಷ್ಟಮಠಗಳಲ್ಲಿ ಒಂದಾಗಿ ಸೋದೆ ಮಠದ ಸ್ಥಾಪನೆ' },
    { year: '1480 ಕ್ರಿ.ಶ.', event: 'ಶ್ರೀ ವಾದಿರಾಜತೀರ್ಥರ ಜನನ' },
    { year: '1575 ಕ್ರಿ.ಶ.', event: 'ಶ್ರೀ ವಾದಿರಾಜತೀರ್ಥರು ಬೃಂದಾವನ ಪ್ರವೇಶ (ಮಹಾಸಮಾಧಿ)' },
    { year: '16ನೇ ಶತಮಾನ', event: 'ಪಂಚ ವೃಂದಾವನ ಸಂಕೀರ್ಣದ ನಿರ್ಮಾಣ' },
    { year: 'ಪ್ರಸ್ತುತ', event: 'ಶ್ರೀ ವಿಶ್ವವಲ್ಲಭತೀರ್ಥರು 36ನೇ ಪೀಠಾಧಿಪತಿಯಾಗಿ ಸೇವೆ ಸಲ್ಲಿಸುತ್ತಿದ್ದಾರೆ' },
  ],
  significanceTitle: 'ಮಹತ್ವ',
  significanceDesc: `ಮಧ್ವ ಸಂಪ್ರದಾಯದ ಅತ್ಯಂತ ಪೂಜ್ಯ ಸಂತರಲ್ಲಿ ಒಬ್ಬರಾದ ಶ್ರೀ ವಾದಿರಾಜತೀರ್ಥರ ವಿಶ್ರಾಂತಿ ಸ್ಥಳವಾಗಿರುವುದರಿಂದ ಅಷ್ಟಮಠಗಳಲ್ಲಿ ಸೋದೆ ಮಠವು ಅನನ್ಯ ಸ್ಥಾನವನ್ನು ಹೊಂದಿದೆ. ಶ್ರೀ ವಾದಿರಾಜತೀರ್ಥರ ಭೌತಿಕ ಶರೀರವು ವಿಶ್ರಮಿಸುವ ಪಂಚ ವೃಂದಾವನವು ಸಾವಿರಾರು ಭಕ್ತರಿಗೆ ಮುಖ್ಯ ಆಕರ್ಷಣೆಯಾಗಿದೆ.

ಮಠವು ದ್ವೈತ ತತ್ವಶಾಸ್ತ್ರವನ್ನು ಸಂರಕ್ಷಿಸುವ ಮತ್ತು ಪ್ರಚಾರಿಸುವ ಕೇಂದ್ರವಾಗಿ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ ಮತ್ತು ಶ್ರೀ ಮಧ್ವಾಚಾರ್ಯರಿಂದ ಸ್ಥಾಪಿತವಾದ ವೈದಿಕ ಕಲಿಕೆ ಮತ್ತು ಭಕ್ತಿ ಆಚರಣೆಗಳ ಅಖಂಡ ಸಂಪ್ರದಾಯವನ್ನು ಮುಂದುವರಿಸುತ್ತದೆ.`,
  sacredHighlights: 'ಪವಿತ್ರ ವಿಶೇಷತೆಗಳು',
  features: {
    bhooVaraha: 'ಶ್ರೀ ಭೂ ವರಾಹ',
    bhooVarahaDesc: 'ಶ್ರೀ ವಾದಿರಾಜತೀರ್ಥರಿಂದ ಪ್ರತಿಷ್ಠಾಪಿಸಲಾದ ಮುಖ್ಯ ದೇವತೆ',
    vrindavana: 'ವೃಂದಾವನ',
    vrindavanaDesc: 'ಶ್ರೀ ವಾದಿರಾಜತೀರ್ಥರ ಪವಿತ್ರ ಬೃಂದಾವನ',
    ashwathaKatte: 'ಅಶ್ವತ್ಥ ಕಟ್ಟೆ',
    ashwathaKatteDesc: 'ಪವಿತ್ರ ಹಯಗ್ರೀವ ಪೂಜಾ ಸ್ಥಳ',
    bhootaraja: 'ಶ್ರೀ ಭೂತರಾಜ',
    bhootarajaDesc: 'ಮಠದ ದೈವಿಕ ರಕ್ಷಕ',
  },
  branchesTitle: 'ಮಠದ ಶಾಖೆಗಳು',
  branches: [
    'ಉಡುಪಿ ಶಾಖೆ',
    'ಬೆಂಗಳೂರು ಶಾಖೆ',
    'ಮುಂಬೈ ಶಾಖೆ',
    'ಹುಬ್ಬಳ್ಳಿ ಶಾಖೆ',
  ],
  currentPeethaLabel: 'ಪ್ರಸ್ತುತ ಪೀಠಾಧಿಪತಿ',
  peethaName: 'ಶ್ರೀ ವಿಶ್ವವಲ್ಲಭ ತೀರ್ಥ',
  peethaNumber: '36ನೇ ಪೀಠಾಧಿಪತಿ',
};

export const MathaHistorySection: React.FC<MathaHistorySectionProps> = ({ language = 'en' }) => {
  const isKannada = language === 'kn';
  const milestones = isKannada ? kannadaContent.milestones : mathaHistory.keyMilestones;
  const branches = isKannada ? kannadaContent.branches : mathaHistory.branches;

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Hero Banner */}
      <View style={styles.heroBanner}>
        <View style={styles.heroOverlay}>
          <Text style={styles.heroTitle}>
            {isKannada ? kannadaContent.title : 'Sri Sode Vadiraja Matha'}
          </Text>
          <Text style={styles.heroSubtitle}>
            {isKannada ? kannadaContent.subTitle : mathaHistory.subTitle}
          </Text>
          <View style={styles.establishedBadge}>
            <Text style={styles.establishedText}>
              {isKannada ? `${kannadaContent.established} ${mathaHistory.established}` : `Est. ${mathaHistory.established}`}
            </Text>
          </View>
        </View>
      </View>

      {/* Quick Facts */}
      <View style={styles.factsRow}>
        <View style={styles.factItem}>
          <Icon name="bank" size={24} color="#D4AF37" />
          <Text style={styles.factLabel}>
            {isKannada ? kannadaContent.headquartersLabel : 'Headquarters'}
          </Text>
          <Text style={styles.factValue}>
            {isKannada ? kannadaContent.headquartersValue : mathaHistory.location.name}
          </Text>
        </View>
        <View style={styles.factDivider} />
        <View style={styles.factItem}>
          <Icon name="hands-pray" size={24} color="#D4AF37" />
          <Text style={styles.factLabel}>
            {isKannada ? kannadaContent.founderLabel : 'Founder'}
          </Text>
          <Text style={styles.factValue}>
            {isKannada ? kannadaContent.founderValue : mathaHistory.founder}
          </Text>
        </View>
      </View>

      {/* Origin Story */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <View style={styles.sectionIconBg}>
            <Icon name="script-text" size={18} color="#922B3E" />
          </View>
          <Text style={styles.sectionTitle}>
            {isKannada ? kannadaContent.historyTitle : 'History & Origin'}
          </Text>
        </View>
        <Text style={styles.descriptionText}>
          {isKannada ? kannadaContent.description : mathaHistory.description}
        </Text>
      </View>

      {/* Key Milestones */}
      {milestones && milestones.length > 0 && (
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionIconBg}>
              <Icon name="timer-sand" size={18} color="#922B3E" />
            </View>
            <Text style={styles.sectionTitle}>
              {isKannada ? kannadaContent.milestonesTitle : 'Key Milestones'}
            </Text>
          </View>
          
          <View style={styles.timeline}>
            {milestones.map((milestone, index) => (
              <View key={`milestone-${index}`} style={styles.milestoneItem}>
                <View style={styles.timelineDot}>
                  <View style={styles.dotInner} />
                </View>
                <View style={styles.milestoneContent}>
                  <Text style={styles.milestoneYear}>{milestone.year}</Text>
                  <Text style={styles.milestoneText}>{milestone.event}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>
      )}

      {/* Significance */}
      {(mathaHistory.significance || isKannada) && (
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionIconBg}>
              <Icon name="star-four-points" size={18} color="#922B3E" />
            </View>
            <Text style={styles.sectionTitle}>
              {isKannada ? kannadaContent.significanceTitle : 'Significance'}
            </Text>
          </View>
          <Text style={styles.descriptionText}>
            {isKannada ? kannadaContent.significanceDesc : mathaHistory.significance}
          </Text>
        </View>
      )}

      {/* Notable Features */}
      <View style={styles.featuresSection}>
        <Text style={styles.featuresSectionTitle}>
          {isKannada ? kannadaContent.sacredHighlights : 'Sacred Highlights'}
        </Text>
        
        <View style={styles.featuresGrid}>
          <View style={styles.featureCard}>
            <Icon name="om" size={28} color="#D4AF37" />
            <Text style={styles.featureTitle}>
              {isKannada ? kannadaContent.features.bhooVaraha : 'Sri Bhoo Varaha'}
            </Text>
            <Text style={styles.featureDesc}>
              {isKannada ? kannadaContent.features.bhooVarahaDesc : 'Main deity installed by Sri Vadirajatirtha'}
            </Text>
          </View>
          
          <View style={styles.featureCard}>
            <Icon name="temple-hindu" size={28} color="#D4AF37" />
            <Text style={styles.featureTitle}>
              {isKannada ? kannadaContent.features.vrindavana : 'Vrindavana'}
            </Text>
            <Text style={styles.featureDesc}>
              {isKannada ? kannadaContent.features.vrindavanaDesc : 'Sacred brindavana of Sri Vadirajatirtha'}
            </Text>
          </View>
          
          <View style={styles.featureCard}>
            <Icon name="horse" size={28} color="#D4AF37" />
            <Text style={styles.featureTitle}>
              {isKannada ? kannadaContent.features.ashwathaKatte : 'Ashwatha Katte'}
            </Text>
            <Text style={styles.featureDesc}>
              {isKannada ? kannadaContent.features.ashwathaKatteDesc : 'Sacred Hayagriva worship spot'}
            </Text>
          </View>
          
          <View style={styles.featureCard}>
            <Icon name="shield-cross" size={28} color="#D4AF37" />
            <Text style={styles.featureTitle}>
              {isKannada ? kannadaContent.features.bhootaraja : 'Sri Bhootaraja'}
            </Text>
            <Text style={styles.featureDesc}>
              {isKannada ? kannadaContent.features.bhootarajaDesc : 'Divine protector of the Matha'}
            </Text>
          </View>
        </View>
      </View>

      {/* Branches */}
      {branches && branches.length > 0 && (
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionIconBg}>
              <Icon name="tree" size={18} color="#922B3E" />
            </View>
            <Text style={styles.sectionTitle}>
              {isKannada ? kannadaContent.branchesTitle : 'Matha Branches'}
            </Text>
          </View>
          
          <View style={styles.branchesList}>
            {branches.map((branch, index) => (
              <View key={`branch-${index}`} style={styles.branchItem}>
                <Text style={styles.branchNumber}>•</Text>
                <Text style={styles.branchName}>{branch}</Text>
              </View>
            ))}
          </View>
        </View>
      )}

      {/* Current Peethadhipathi */}
      <View style={styles.currentPeethaSection}>
        <Text style={styles.currentPeethaLabel}>
          {isKannada ? kannadaContent.currentPeethaLabel : 'Current Peethadhipathi'}
        </Text>
        <View style={styles.currentPeethaCard}>
          <View style={styles.peethaPhotoPlaceholder}>
            <Icon name="hands-pray" size={32} color="#D4AF37" />
          </View>
          <View style={styles.peethaInfo}>
            <Text style={styles.peethaName}>
              {isKannada ? kannadaContent.peethaName : 'Sri Vishwavallabha Tirtha'}
            </Text>
            <Text style={styles.peethaNameKannada}>
              {isKannada ? '' : 'ಶ್ರೀ ವಿಶ್ವವಲ್ಲಭ ತೀರ್ಥ'}
            </Text>
            <Text style={styles.peethaTimeline}>
              {isKannada ? kannadaContent.peethaNumber : '36th Peethadhipathi'}
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.bottomPadding} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFEF7',
  },
  heroBanner: {
    height: 180,
    backgroundColor: '#FFF9E8',
    justifyContent: 'flex-end',
    borderBottomWidth: 2,
    borderBottomColor: '#D4AF37',
  },
  heroOverlay: {
    padding: 20,
    paddingBottom: 24,
  },
  heroTitle: {
    fontSize: 28,
    fontWeight: '300',
    color: '#3A2A1E',
    letterSpacing: -0.5,
  },
  heroSubtitle: {
    fontSize: 13,
    color: '#8B7355',
    marginTop: 4,
    letterSpacing: 0.3,
  },
  establishedBadge: {
    alignSelf: 'flex-start',
    marginTop: 12,
    backgroundColor: '#D4AF37',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
  },
  establishedText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  factsRow: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    marginTop: -20,
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  factItem: {
    flex: 1,
    alignItems: 'center',
  },
  factIcon: {
    fontSize: 28,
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
  factDivider: {
    width: 1,
    backgroundColor: '#E8E0D0',
    marginVertical: 8,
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
    marginBottom: 14,
  },
  sectionIconBg: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#FFF9E8',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  sectionIcon: {
    fontSize: 18,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#4A3728',
  },
  descriptionText: {
    fontSize: 14,
    color: '#4A3728',
    lineHeight: 24,
  },
  timeline: {
    paddingLeft: 8,
  },
  milestoneItem: {
    flexDirection: 'row',
    marginBottom: 20,
    position: 'relative',
  },
  timelineDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#FFF9E8',
    borderWidth: 2,
    borderColor: '#D4AF37',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  dotInner: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#D4AF37',
  },
  timelineLine: {
    position: 'absolute',
    left: 7,
    top: 16,
    bottom: -20,
    width: 2,
    backgroundColor: '#E8E0D0',
  },
  milestoneContent: {
    flex: 1,
    marginLeft: 12,
  },
  milestoneYear: {
    fontSize: 13,
    fontWeight: '700',
    color: '#922B3E',
  },
  milestoneText: {
    fontSize: 13,
    color: '#4A3728',
    marginTop: 2,
    lineHeight: 18,
  },
  featuresSection: {
    marginHorizontal: 16,
    marginTop: 20,
  },
  featuresSectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#4A3728',
    marginBottom: 12,
  },
  featuresGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  featureCard: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E8E0D0',
  },
  featureEmoji: {
    fontSize: 28,
    marginBottom: 8,
  },
  featureTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#3A2A1E',
  },
  featureDesc: {
    fontSize: 11,
    color: '#6B5344',
    marginTop: 2,
    lineHeight: 16,
  },
  branchesList: {
    gap: 8,
  },
  branchItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF9E8',
    padding: 12,
    borderRadius: 10,
  },
  branchNumber: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#D4AF37',
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
    textAlign: 'center',
    lineHeight: 24,
    marginRight: 12,
  },
  branchName: {
    flex: 1,
    fontSize: 13,
    color: '#3A2A1E',
    fontWeight: '500',
  },
  currentPeethaSection: {
    margin: 16,
    alignItems: 'center',
  },
  currentPeethaLabel: {
    fontSize: 12,
    color: '#9E9E9E',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 12,
  },
  currentPeethaCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 16,
    width: '100%',
    borderWidth: 2,
    borderColor: '#D4AF37',
    shadowColor: '#D4AF37',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 4,
  },
  peethaPhotoPlaceholder: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: '#FFF9E8',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
    borderWidth: 2,
    borderColor: '#D4AF37',
  },
  peethaPhotoEmoji: {
    fontSize: 32,
  },
  peethaInfo: {
    flex: 1,
  },
  peethaName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#3A2A1E',
  },
  peethaNameKannada: {
    fontSize: 13,
    color: '#8B7355',
    marginTop: 2,
  },
  peethaTimeline: {
    fontSize: 11,
    color: '#D4AF37',
    marginTop: 4,
    fontWeight: '600',
  },
  bottomPadding: {
    height: 40,
  },
});

export default MathaHistorySection;
