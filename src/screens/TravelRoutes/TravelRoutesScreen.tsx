import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  StatusBar,
  Pressable,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { AppHeader } from '@/components/molecules/AppHeader';

const COLORS = {
  background: '#FFFEF7',
  gold: '#D4AF37',
  goldLight: '#E8D48A',
  brown: '#4A3728',
  brownLight: '#8B7355',
  cream: '#FFF9E8',
  white: '#FFFFFF',
  text: '#3A2A1E',
  textLight: '#6B5344',
  border: '#F0EBE0',
};

interface RouteStep {
  mode: 'bus' | 'train' | 'car' | 'auto';
  from: string;
  to: string;
  details: string;
  duration?: string;
}

interface TravelRoute {
  id: string;
  title: string;
  from: string;
  steps: RouteStep[];
  totalDuration: string;
  tips?: string;
}

const travelRoutes: TravelRoute[] = [
  {
    id: '1',
    title: 'From Bangalore',
    from: 'Bangalore',
    totalDuration: '~8-9 hours',
    steps: [
      {
        mode: 'bus',
        from: 'Bangalore (Majestic)',
        to: 'Haveri',
        details: 'KSRTC Airavata or Private sleeper buses',
        duration: '~6 hours',
      },
      {
        mode: 'auto',
        from: 'Haveri',
        to: 'Savanur',
        details: 'Bus or shared auto available',
        duration: '~45 mins',
      },
      {
        mode: 'auto',
        from: 'Savanur',
        to: 'Sonde',
        details: 'Auto or local bus to Sonde Matha',
        duration: '~20 mins',
      },
    ],
    tips: 'Night buses from Bangalore reach Haveri by morning. First bus to Savanur starts at 6 AM.',
  },
  {
    id: '2',
    title: 'From Hubli-Dharwad',
    from: 'Hubli',
    totalDuration: '~2.5 hours',
    steps: [
      {
        mode: 'bus',
        from: 'Hubli Bus Stand',
        to: 'Savanur',
        details: 'Direct buses available every 30 mins',
        duration: '~1.5 hours',
      },
      {
        mode: 'auto',
        from: 'Savanur',
        to: 'Sonde',
        details: 'Auto or local bus',
        duration: '~20 mins',
      },
    ],
    tips: 'Frequent bus services available. Can also get direct autos from Hubli.',
  },
  {
    id: '3',
    title: 'From Sirsi',
    from: 'Sirsi',
    totalDuration: '~1.5 hours',
    steps: [
      {
        mode: 'bus',
        from: 'Sirsi',
        to: 'Savanur',
        details: 'Local buses via Mundgod',
        duration: '~1 hour',
      },
      {
        mode: 'auto',
        from: 'Savanur',
        to: 'Sonde',
        details: 'Auto rickshaw',
        duration: '~20 mins',
      },
    ],
  },
  {
    id: '4',
    title: 'From Mumbai',
    from: 'Mumbai',
    totalDuration: '~10-12 hours',
    steps: [
      {
        mode: 'train',
        from: 'Mumbai (CSMT/LTT)',
        to: 'Haveri',
        details: 'Train to Hubli, then bus to Haveri. Or direct train to Haveri if available.',
        duration: '~8-10 hours',
      },
      {
        mode: 'bus',
        from: 'Haveri',
        to: 'Savanur',
        details: 'Bus or shared auto',
        duration: '~45 mins',
      },
      {
        mode: 'auto',
        from: 'Savanur',
        to: 'Sonde',
        details: 'Auto to Sonde Matha',
        duration: '~20 mins',
      },
    ],
    tips: 'Overnight trains available. Book in advance during peak seasons.',
  },
  {
    id: '5',
    title: 'By Own Vehicle',
    from: 'Self Drive',
    totalDuration: 'Varies',
    steps: [
      {
        mode: 'car',
        from: 'NH48 (Bangalore-Pune)',
        to: 'Haveri Exit',
        details: 'Take NH48, exit at Haveri',
        duration: '~5-6 hours from Bangalore',
      },
      {
        mode: 'car',
        from: 'Haveri',
        to: 'Savanur',
        details: 'Follow signs to Savanur (State Highway)',
        duration: '~40 mins',
      },
      {
        mode: 'car',
        from: 'Savanur',
        to: 'Sonde',
        details: 'Ask locals for Sode Matha road. Well marked.',
        duration: '~15 mins',
      },
    ],
    tips: 'Parking available at Matha premises. Roads are good condition.',
  },
];

const getModeIcon = (mode: RouteStep['mode']) => {
  switch (mode) {
    case 'bus': return 'bus';
    case 'train': return 'train';
    case 'car': return 'car';
    case 'auto': return 'rickshaw';
    default: return 'map-marker';
  }
};

const getModeColor = (mode: RouteStep['mode']) => {
  switch (mode) {
    case 'bus': return '#27AE60';
    case 'train': return '#3498DB';
    case 'car': return COLORS.brown;
    case 'auto': return COLORS.gold;
    default: return COLORS.brownLight;
  }
};

interface RouteCardProps {
  route: TravelRoute;
  index: number;
}

const RouteCard: React.FC<RouteCardProps> = ({ route, index }) => {
  const [expanded, setExpanded] = React.useState(false);

  return (
    <Animated.View 
      entering={FadeInDown.duration(300).delay(index * 80)}
      style={styles.routeCard}
    >
      <Pressable 
        style={styles.routeHeader}
        onPress={() => setExpanded(!expanded)}
      >
        <View style={styles.routeHeaderLeft}>
          <View style={styles.routeIconBg}>
            <Icon name="map-marker-path" size={22} color={COLORS.gold} />
          </View>
          <View>
            <Text style={styles.routeTitle}>{route.title}</Text>
            <Text style={styles.routeDuration}>
              <Icon name="clock-outline" size={12} color={COLORS.brownLight} /> {route.totalDuration}
            </Text>
          </View>
        </View>
        <Icon 
          name={expanded ? 'chevron-up' : 'chevron-down'} 
          size={24} 
          color={COLORS.brownLight} 
        />
      </Pressable>

      {expanded && (
        <View style={styles.routeDetails}>
          {route.steps.map((step, stepIndex) => (
            <View key={`step-${route.id}-${stepIndex}`} style={styles.stepItem}>
              <View style={styles.stepTimeline}>
                <View style={[styles.stepDot, { backgroundColor: getModeColor(step.mode) }]}>
                  <Icon name={getModeIcon(step.mode)} size={14} color={COLORS.white} />
                </View>
                {stepIndex < route.steps.length - 1 && <View style={styles.stepLine} />}
              </View>
              <View style={styles.stepContent}>
                <View style={styles.stepHeader}>
                  <Text style={styles.stepFrom}>{step.from}</Text>
                  <Icon name="arrow-right" size={14} color={COLORS.brownLight} />
                  <Text style={styles.stepTo}>{step.to}</Text>
                </View>
                <Text style={styles.stepDetails}>{step.details}</Text>
                {step.duration && (
                  <Text style={styles.stepDuration}>{step.duration}</Text>
                )}
              </View>
            </View>
          ))}
          
          {route.tips && (
            <View style={styles.tipsBox}>
              <Icon name="lightbulb-outline" size={16} color={COLORS.gold} />
              <Text style={styles.tipsText}>{route.tips}</Text>
            </View>
          )}
        </View>
      )}
    </Animated.View>
  );
};

const TravelRoutesScreen: React.FC = () => {

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
      <AppHeader title="Travel Routes" showBackButton />

      <ScrollView 
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Info Header */}
        <View style={styles.infoCard}>
          <View style={styles.infoIconBg}>
            <Icon name="map-marker-radius" size={28} color={COLORS.gold} />
          </View>
          <View style={styles.infoContent}>
            <Text style={styles.infoTitle}>Sri Sode Vadiraja Matha</Text>
            <Text style={styles.infoAddress}>
              Sonde, Savanur Taluk, Haveri District, Karnataka - 581118
            </Text>
          </View>
        </View>

        {/* Routes */}
        <View style={styles.routesSection}>
          <Text style={styles.sectionTitle}>Travel Routes</Text>
          <Text style={styles.sectionSubtitle}>
            Select your starting point to view route details
          </Text>
          
          {travelRoutes.map((route, index) => (
            <RouteCard key={route.id} route={route} index={index} />
          ))}
        </View>

        {/* Nearby Landmarks */}
        <View style={styles.landmarksSection}>
          <Text style={styles.sectionTitle}>Nearby Landmarks</Text>
          <View style={styles.landmarksList}>
            <View style={styles.landmarkItem}>
              <Icon name="city" size={18} color={COLORS.brownLight} />
              <Text style={styles.landmarkText}>Savanur - 12 km</Text>
            </View>
            <View style={styles.landmarkItem}>
              <Icon name="city" size={18} color={COLORS.brownLight} />
              <Text style={styles.landmarkText}>Haveri - 35 km</Text>
            </View>
            <View style={styles.landmarkItem}>
              <Icon name="train" size={18} color={COLORS.brownLight} />
              <Text style={styles.landmarkText}>Haveri Railway Station - 35 km</Text>
            </View>
            <View style={styles.landmarkItem}>
              <Icon name="airplane" size={18} color={COLORS.brownLight} />
              <Text style={styles.landmarkText}>Hubli Airport - 60 km</Text>
            </View>
          </View>
        </View>

        <View style={styles.bottomPadding} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
  },
  infoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.cream,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: 14,
    marginBottom: 24,
  },
  infoIconBg: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: `${COLORS.gold}18`,
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoContent: {
    flex: 1,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.brown,
    marginBottom: 4,
  },
  infoAddress: {
    fontSize: 13,
    color: COLORS.textLight,
    lineHeight: 18,
  },
  routesSection: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.brown,
    marginBottom: 4,
  },
  sectionSubtitle: {
    fontSize: 13,
    color: COLORS.textLight,
    marginBottom: 16,
  },
  routeCard: {
    backgroundColor: COLORS.white,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 12,
    overflow: 'hidden',
  },
  routeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
  },
  routeHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  routeIconBg: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: `${COLORS.gold}15`,
    alignItems: 'center',
    justifyContent: 'center',
  },
  routeTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 2,
  },
  routeDuration: {
    fontSize: 12,
    color: COLORS.textLight,
  },
  routeDetails: {
    padding: 16,
    paddingTop: 0,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    backgroundColor: COLORS.cream,
  },
  stepItem: {
    flexDirection: 'row',
    paddingTop: 16,
  },
  stepTimeline: {
    width: 32,
    alignItems: 'center',
  },
  stepDot: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepLine: {
    width: 2,
    flex: 1,
    backgroundColor: COLORS.border,
    marginTop: 4,
  },
  stepContent: {
    flex: 1,
    paddingLeft: 12,
    paddingBottom: 16,
  },
  stepHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 4,
    flexWrap: 'wrap',
  },
  stepFrom: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.brown,
  },
  stepTo: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.brown,
  },
  stepDetails: {
    fontSize: 12,
    color: COLORS.textLight,
    marginBottom: 2,
  },
  stepDuration: {
    fontSize: 11,
    color: COLORS.goldLight,
    fontWeight: '500',
  },
  tipsBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: `${COLORS.gold}12`,
    borderRadius: 10,
    padding: 12,
    marginTop: 8,
    gap: 10,
  },
  tipsText: {
    flex: 1,
    fontSize: 12,
    color: COLORS.brown,
    lineHeight: 18,
  },
  landmarksSection: {
    marginBottom: 24,
  },
  landmarksList: {
    backgroundColor: COLORS.white,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    overflow: 'hidden',
    marginTop: 12,
  },
  landmarkItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    gap: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  landmarkText: {
    fontSize: 14,
    color: COLORS.text,
  },
  bottomPadding: {
    height: 80,
  },
});

export default TravelRoutesScreen;
