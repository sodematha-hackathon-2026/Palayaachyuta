import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  StatusBar,
  Pressable,
  Linking,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Animated, { FadeInDown, FadeIn } from 'react-native-reanimated';

import { AppHeader } from '@/components/molecules/AppHeader';
import { 
  currentLocation, 
  upcomingLocations, 
  upcomingEvents,
  sancharaInfo,
  SancharaLocation,
  UpcomingEvent,
} from '@/data/sancharaData';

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
  saffron: '#FF6B35',
  success: '#27AE60',
  blue: '#3498DB',
};

type TabType = 'current' | 'upcoming' | 'events';

const getEventTypeColor = (type: UpcomingEvent['eventType']) => {
  switch (type) {
    case 'pooja': return COLORS.gold;
    case 'pravachan': return COLORS.blue;
    case 'aradhana': return COLORS.saffron;
    case 'function': return COLORS.brown;
    case 'visit': return COLORS.success;
    default: return COLORS.brownLight;
  }
};

const getEventTypeIcon = (type: UpcomingEvent['eventType']) => {
  switch (type) {
    case 'pooja': return 'hands-pray';
    case 'pravachan': return 'microphone';
    case 'aradhana': return 'star-circle';
    case 'function': return 'calendar-star';
    case 'visit': return 'map-marker-check';
    default: return 'calendar';
  }
};

const formatDate = (dateStr: string) => {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-IN', { 
    day: 'numeric', 
    month: 'short', 
    year: 'numeric' 
  });
};

const formatDateRange = (start: string, end?: string) => {
  const startDate = formatDate(start);
  if (end) {
    const endDate = formatDate(end);
    return `${startDate} - ${endDate}`;
  }
  return startDate;
};

interface CurrentLocationCardProps {
  location: SancharaLocation;
}

const CurrentLocationCard: React.FC<CurrentLocationCardProps> = ({ location }) => {
  const openInMaps = () => {
    if (location.coordinates) {
      const url = `https://www.google.com/maps/search/?api=1&query=${location.coordinates.latitude},${location.coordinates.longitude}`;
      Linking.openURL(url);
    }
  };

  return (
    <Animated.View entering={FadeIn.duration(400)} style={styles.currentCard}>
      <View style={styles.currentHeader}>
        <View style={styles.locationPulse}>
          <View style={styles.pulseOuter} />
          <View style={styles.pulseMiddle} />
          <View style={styles.pulseInner}>
            <Icon name="map-marker" size={20} color={COLORS.white} />
          </View>
        </View>
        <View style={styles.currentHeaderText}>
          <Text style={styles.currentLabel}>Current Location</Text>
          <Text style={styles.currentTitle}>{location.placeName}</Text>
        </View>
      </View>

      <View style={styles.addressBox}>
        <Icon name="map-marker-outline" size={18} color={COLORS.brownLight} />
        <Text style={styles.addressText}>
          {location.city}, {location.state}
        </Text>
      </View>

      <View style={styles.activitiesBox}>
        <Text style={styles.activitiesLabel}>Current Activities</Text>
        <View style={styles.activitiesList}>
          {location.activities.map((activity) => (
            <View key={activity} style={styles.activityChip}>
              <Icon name="checkbox-marked-circle-outline" size={14} color={COLORS.success} />
              <Text style={styles.activityText}>{activity}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.dateBox}>
        <Icon name="calendar-check" size={16} color={COLORS.gold} />
        <Text style={styles.dateText}>Since {formatDate(location.startDate)}</Text>
      </View>

      {location.coordinates && (
        <Pressable style={styles.mapsBtn} onPress={openInMaps}>
          <Icon name="google-maps" size={18} color={COLORS.white} />
          <Text style={styles.mapsBtnText}>Open in Maps</Text>
        </Pressable>
      )}
    </Animated.View>
  );
};

interface UpcomingLocationCardProps {
  location: SancharaLocation;
  index: number;
}

const UpcomingLocationCard: React.FC<UpcomingLocationCardProps> = ({ location, index }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <Animated.View entering={FadeInDown.duration(300).delay(index * 80)}>
      <Pressable 
        style={styles.upcomingCard}
        onPress={() => setExpanded(!expanded)}
      >
        <View style={styles.upcomingHeader}>
          <View style={styles.upcomingIconBg}>
            <Icon name="map-marker-path" size={22} color={COLORS.gold} />
          </View>
          <View style={styles.upcomingContent}>
            <Text style={styles.upcomingTitle}>{location.placeName}</Text>
            <Text style={styles.upcomingDate}>
              {formatDateRange(location.startDate, location.endDate)}
            </Text>
          </View>
          <Icon 
            name={expanded ? 'chevron-up' : 'chevron-down'} 
            size={22} 
            color={COLORS.brownLight} 
          />
        </View>

        {expanded && (
          <View style={styles.upcomingDetails}>
            <View style={styles.detailRow}>
              <Icon name="map-marker" size={16} color={COLORS.brownLight} />
              <Text style={styles.detailText}>
                {location.city}, {location.state}
              </Text>
            </View>
            
            {location.activities.length > 0 && (
              <View style={styles.detailActivities}>
                {location.activities.map((activity) => (
                  <View key={activity} style={styles.miniActivityChip}>
                    <Text style={styles.miniActivityText}>{activity}</Text>
                  </View>
                ))}
              </View>
            )}
            
            {location.contactPerson && (
              <View style={styles.contactBox}>
                <View style={styles.detailRow}>
                  <Icon name="account" size={16} color={COLORS.brownLight} />
                  <Text style={styles.detailText}>{location.contactPerson}</Text>
                </View>
                {location.contactPhone && (
                  <Pressable 
                    style={styles.callBtn}
                    onPress={() => Linking.openURL(`tel:${location.contactPhone}`)}
                  >
                    <Icon name="phone" size={14} color={COLORS.white} />
                    <Text style={styles.callBtnText}>Call</Text>
                  </Pressable>
                )}
              </View>
            )}
          </View>
        )}
      </Pressable>
    </Animated.View>
  );
};

interface EventCardProps {
  event: UpcomingEvent;
  index: number;
}

const EventCard: React.FC<EventCardProps> = ({ event, index }) => {
  const color = getEventTypeColor(event.eventType);
  const icon = getEventTypeIcon(event.eventType);

  return (
    <Animated.View 
      entering={FadeInDown.duration(300).delay(index * 80)}
      style={styles.eventCard}
    >
      <View style={[styles.eventIconBg, { backgroundColor: `${color}20` }]}>
        <Icon name={icon} size={22} color={color} />
      </View>
      
      <View style={styles.eventContent}>
        <Text style={styles.eventTitleKn}>{event.titleKannada}</Text>
        <Text style={styles.eventTitle}>{event.title}</Text>
        
        <View style={styles.eventMetaRow}>
          <View style={styles.eventMeta}>
            <Icon name="calendar" size={14} color={COLORS.brownLight} />
            <Text style={styles.eventMetaText}>{formatDate(event.date)}</Text>
          </View>
          {event.time && (
            <View style={styles.eventMeta}>
              <Icon name="clock-outline" size={14} color={COLORS.brownLight} />
              <Text style={styles.eventMetaText}>{event.time}</Text>
            </View>
          )}
        </View>
        
        <View style={styles.eventLocation}>
          <Icon name="map-marker-outline" size={14} color={COLORS.gold} />
          <Text style={styles.eventLocationText}>{event.locationKannada}</Text>
        </View>
        
        {event.description && (
          <Text style={styles.eventDesc} numberOfLines={2}>{event.description}</Text>
        )}
      </View>
      
      <View style={[styles.eventTypeBadge, { backgroundColor: color }]}>
        <Text style={styles.eventTypeText}>
          {event.eventType.charAt(0).toUpperCase() + event.eventType.slice(1)}
        </Text>
      </View>
    </Animated.View>
  );
};

const PontiffSancharaScreen: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('current');

  const renderCurrentTab = () => (
    <ScrollView showsVerticalScrollIndicator={false}>
      {/* Pontiff Info */}
      <Animated.View entering={FadeIn.duration(300)} style={styles.pontiffCard}>
        <View style={styles.pontiffAvatar}>
          <Icon name="account-circle" size={48} color={COLORS.gold} />
        </View>
        <View style={styles.pontiffInfo}>
          <Text style={styles.pontiffName}>{sancharaInfo.currentPontiff}</Text>
        </View>
      </Animated.View>

      <CurrentLocationCard location={currentLocation} />
      
      <View style={styles.bottomPadding} />
    </ScrollView>
  );

  const renderUpcomingTab = () => (
    <ScrollView showsVerticalScrollIndicator={false}>
      <Text style={styles.sectionTitle}>Upcoming Visits</Text>
      <Text style={styles.sectionSubtitle}>
        {upcomingLocations.length} scheduled visits
      </Text>
      
      {upcomingLocations.map((location, index) => (
        <UpcomingLocationCard key={location.id} location={location} index={index} />
      ))}
      
      <View style={styles.bottomPadding} />
    </ScrollView>
  );

  const renderEventsTab = () => (
    <ScrollView showsVerticalScrollIndicator={false}>
      <Text style={styles.sectionTitle}>Upcoming Events</Text>
      <Text style={styles.sectionSubtitle}>
        Special programs and celebrations
      </Text>
      
      {upcomingEvents.map((event, index) => (
        <EventCard key={event.id} event={event} index={index} />
      ))}
      
      <View style={styles.bottomPadding} />
    </ScrollView>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
      <AppHeader title="Sanchara" showBackButton />

      {/* Tabs */}
      <View style={styles.tabsContainer}>
        <Pressable 
          style={[styles.tab, activeTab === 'current' && styles.tabActive]}
          onPress={() => setActiveTab('current')}
        >
          <Icon 
            name="map-marker-radius" 
            size={18} 
            color={activeTab === 'current' ? COLORS.white : COLORS.brown} 
          />
          <Text style={[styles.tabText, activeTab === 'current' && styles.tabTextActive]}>
            Current
          </Text>
        </Pressable>
        
        <Pressable 
          style={[styles.tab, activeTab === 'upcoming' && styles.tabActive]}
          onPress={() => setActiveTab('upcoming')}
        >
          <Icon 
            name="map-marker-path" 
            size={18} 
            color={activeTab === 'upcoming' ? COLORS.white : COLORS.brown} 
          />
          <Text style={[styles.tabText, activeTab === 'upcoming' && styles.tabTextActive]}>
            Upcoming
          </Text>
        </Pressable>
        
        <Pressable 
          style={[styles.tab, activeTab === 'events' && styles.tabActive]}
          onPress={() => setActiveTab('events')}
        >
          <Icon 
            name="calendar-star" 
            size={18} 
            color={activeTab === 'events' ? COLORS.white : COLORS.brown} 
          />
          <Text style={[styles.tabText, activeTab === 'events' && styles.tabTextActive]}>
            Events
          </Text>
        </Pressable>
      </View>

      {/* Content */}
      <View style={styles.content}>
        {activeTab === 'current' && renderCurrentTab()}
        {activeTab === 'upcoming' && renderUpcomingTab()}
        {activeTab === 'events' && renderEventsTab()}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  tabsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 8,
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    paddingHorizontal: 8,
    borderRadius: 10,
    backgroundColor: COLORS.cream,
    gap: 6,
  },
  tabActive: {
    backgroundColor: COLORS.gold,
  },
  tabText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.brown,
  },
  tabTextActive: {
    color: COLORS.white,
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
  },
  // Pontiff Card
  pontiffCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.cream,
    borderRadius: 14,
    padding: 14,
    marginBottom: 16,
    gap: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  pontiffAvatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: `${COLORS.gold}20`,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pontiffInfo: {
    flex: 1,
  },
  pontiffNameKn: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.brown,
    marginBottom: 2,
  },
  pontiffName: {
    fontSize: 12,
    color: COLORS.brownLight,
  },
  // Current Location Card
  currentCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 18,
    borderWidth: 2,
    borderColor: COLORS.success,
  },
  currentHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 14,
    marginBottom: 16,
  },
  locationPulse: {
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pulseOuter: {
    position: 'absolute',
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: `${COLORS.success}15`,
  },
  pulseMiddle: {
    position: 'absolute',
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: `${COLORS.success}30`,
  },
  pulseInner: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: COLORS.success,
    alignItems: 'center',
    justifyContent: 'center',
  },
  currentHeaderText: {
    flex: 1,
  },
  currentLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.success,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  currentTitleKn: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.brown,
    marginBottom: 2,
  },
  currentTitle: {
    fontSize: 13,
    color: COLORS.brownLight,
  },
  addressBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    backgroundColor: COLORS.cream,
    padding: 12,
    borderRadius: 10,
    marginBottom: 14,
  },
  addressText: {
    flex: 1,
    fontSize: 13,
    color: COLORS.text,
    lineHeight: 18,
  },
  activitiesBox: {
    marginBottom: 14,
  },
  activitiesLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.brownLight,
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  activitiesList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  activityChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: `${COLORS.success}12`,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    gap: 6,
  },
  activityText: {
    fontSize: 12,
    color: COLORS.text,
  },
  dateBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 14,
  },
  dateText: {
    fontSize: 12,
    color: COLORS.brownLight,
  },
  mapsBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.blue,
    paddingVertical: 12,
    borderRadius: 10,
    gap: 8,
  },
  mapsBtnText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.white,
  },
  // Section Titles
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.brown,
    marginBottom: 4,
  },
  sectionSubtitle: {
    fontSize: 13,
    color: COLORS.textLight,
    marginBottom: 16,
  },
  // Upcoming Location Card
  upcomingCard: {
    backgroundColor: COLORS.white,
    borderRadius: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
    overflow: 'hidden',
  },
  upcomingHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
  },
  upcomingIconBg: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: `${COLORS.gold}15`,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  upcomingContent: {
    flex: 1,
  },
  upcomingTitleKn: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.brown,
    marginBottom: 2,
  },
  upcomingTitle: {
    fontSize: 11,
    color: COLORS.brownLight,
    marginBottom: 4,
  },
  upcomingDate: {
    fontSize: 11,
    color: COLORS.gold,
    fontWeight: '500',
  },
  upcomingDetails: {
    padding: 14,
    paddingTop: 0,
    backgroundColor: COLORS.cream,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 6,
  },
  detailText: {
    fontSize: 12,
    color: COLORS.textLight,
    flex: 1,
  },
  detailActivities: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    paddingVertical: 8,
  },
  miniActivityChip: {
    backgroundColor: COLORS.white,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  miniActivityText: {
    fontSize: 10,
    color: COLORS.brownLight,
  },
  contactBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    marginTop: 8,
  },
  callBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.success,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    gap: 4,
  },
  callBtnText: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.white,
  },
  // Event Card
  eventCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  eventIconBg: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  eventContent: {
    flex: 1,
  },
  eventTitleKn: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.brown,
    marginBottom: 2,
  },
  eventTitle: {
    fontSize: 11,
    color: COLORS.brownLight,
    marginBottom: 6,
  },
  eventMetaRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 4,
  },
  eventMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  eventMetaText: {
    fontSize: 11,
    color: COLORS.brownLight,
  },
  eventLocation: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 4,
  },
  eventLocationText: {
    fontSize: 11,
    color: COLORS.text,
    fontWeight: '500',
  },
  eventDesc: {
    fontSize: 11,
    color: COLORS.textLight,
    lineHeight: 16,
  },
  eventTypeBadge: {
    position: 'absolute',
    top: 10,
    right: 10,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  eventTypeText: {
    fontSize: 9,
    fontWeight: '600',
    color: COLORS.white,
    textTransform: 'uppercase',
  },
  bottomPadding: {
    height: 80,
  },
});

export { PontiffSancharaScreen };
export default PontiffSancharaScreen;
