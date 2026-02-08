import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Image,
  Switch,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';
import { useAuth } from '@/context/AuthContext';

const SodeLogo = require('../../../assets/logo.png');

// Mock data for family members
const mockFamilyMembers = [
  { id: '1', name: 'Rajesh Sharma', relation: 'Self', star: 'Ashwini', gothra: 'Bharadwaja' },
  { id: '2', name: 'Suma Sharma', relation: 'Wife', star: 'Rohini', gothra: 'Bharadwaja' },
  { id: '3', name: 'Aditya Sharma', relation: 'Son', star: 'Mrigashira', gothra: 'Bharadwaja' },
];

// Mock data for sevas
const mockSevas = [
  { id: '1', name: 'Satyanarayana Puja', date: '2026-02-15', status: 'upcoming' },
  { id: '2', name: 'Abhisheka', date: '2026-02-20', status: 'upcoming' },
  { id: '3', name: 'Anna Santarpane', date: '2026-01-10', status: 'completed' },
];

interface SectionHeaderProps {
  title: string;
  icon: string;
  onPress?: () => void;
  actionText?: string;
}

const SectionHeader: React.FC<SectionHeaderProps> = ({ title, icon, onPress, actionText }) => (
  <View style={styles.sectionHeader}>
    <View style={styles.sectionTitleRow}>
      <Icon name={icon} size={20} color="#D4AF37" />
      <Text style={styles.sectionTitle}>{title}</Text>
    </View>
    {onPress && (
      <Pressable onPress={onPress}>
        <Text style={styles.sectionAction}>{actionText || 'View All'}</Text>
      </Pressable>
    )}
  </View>
);

export const ProfileScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const { user, signOut } = useAuth();
  const [language, setLanguage] = useState<'en' | 'kn'>('en');
  
  // Notification settings
  const [ekadashiReminders, setEkadashiReminders] = useState(true);
  const [eventAlerts, setEventAlerts] = useState(true);
  const [quizReminders, setQuizReminders] = useState(false);

  const openDrawer = () => {
    navigation.openDrawer();
  };

  const handleSignOut = async () => {
    await signOut();
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={openDrawer} style={styles.menuButton}>
          <Icon name="menu" size={24} color="#4A3728" />
        </Pressable>
        <Text style={styles.headerTitle}>Profile</Text>
        <Image source={SodeLogo} style={styles.headerLogo} resizeMode="contain" />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Profile Summary Card */}
        <View style={styles.profileCard}>
          <View style={styles.avatarContainer}>
            <View style={styles.avatar}>
              <Icon name="account" size={40} color="#FFFFFF" />
            </View>
            <View style={styles.qrBadge}>
              <Icon name="qrcode" size={16} color="#D4AF37" />
            </View>
          </View>
          
          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>
              {user?.displayName || 'Devotee'}
            </Text>
            <Text style={styles.profilePhone}>
              {user?.phoneNumber || '+91 XXXXXXXXXX'}
            </Text>
            <View style={styles.profileMeta}>
              <View style={styles.metaItem}>
                <Icon name="city" size={14} color="#8B7355" />
                <Text style={styles.metaText}>Bangalore</Text>
              </View>
              <View style={styles.metaItem}>
                <Icon name="account-group" size={14} color="#8B7355" />
                <Text style={styles.metaText}>Bharadwaja Gothra</Text>
              </View>
            </View>
          </View>
          
          <Pressable style={styles.editButton}>
            <Icon name="pencil" size={18} color="#D4AF37" />
          </Pressable>
        </View>

        {/* Family Members Section */}
        <View style={styles.section}>
          <SectionHeader 
            title="Family Members" 
            icon="account-multiple" 
            actionText="Add Member"
            onPress={() => {}}
          />
          
          <View style={styles.familyList}>
            {mockFamilyMembers.map((member) => (
              <View key={member.id} style={styles.familyCard}>
                <View style={styles.familyAvatar}>
                  <Icon name="account" size={20} color="#D4AF37" />
                </View>
                <View style={styles.familyInfo}>
                  <Text style={styles.familyName}>{member.name}</Text>
                  <Text style={styles.familyRelation}>{member.relation}</Text>
                </View>
                <View style={styles.familyMeta}>
                  <Text style={styles.familyStar}>{member.star}</Text>
                  <Text style={styles.familyGothra}>{member.gothra}</Text>
                </View>
              </View>
            ))}
          </View>
          
          <Pressable style={styles.useForSevaBtn}>
            <Icon name="hand-heart" size={18} color="#D4AF37" />
            <Text style={styles.useForSevaText}>Use this family for Seva booking</Text>
          </Pressable>
        </View>

        {/* My Sevas & Bookings */}
        <View style={styles.section}>
          <SectionHeader 
            title="My Sevas & Bookings" 
            icon="calendar-check" 
            onPress={() => navigation.navigate('Sevas')}
          />
          
          {/* Upcoming Sevas */}
          <Text style={styles.subSectionTitle}>Upcoming</Text>
          {mockSevas.filter(s => s.status === 'upcoming').map((seva) => (
            <View key={seva.id} style={styles.sevaCard}>
              <View style={[styles.sevaStatus, styles.sevaUpcoming]} />
              <View style={styles.sevaInfo}>
                <Text style={styles.sevaName}>{seva.name}</Text>
                <Text style={styles.sevaDate}>{seva.date}</Text>
              </View>
              <Icon name="chevron-right" size={20} color="#8B7355" />
            </View>
          ))}
          
          {/* Past Sevas */}
          <Text style={styles.subSectionTitle}>Past Sevas</Text>
          {mockSevas.filter(s => s.status === 'completed').map((seva) => (
            <View key={seva.id} style={styles.sevaCard}>
              <View style={[styles.sevaStatus, styles.sevaCompleted]} />
              <View style={styles.sevaInfo}>
                <Text style={styles.sevaName}>{seva.name}</Text>
                <Text style={styles.sevaDate}>{seva.date}</Text>
              </View>
              <Icon name="check-circle" size={20} color="#27AE60" />
            </View>
          ))}
          
          {/* Room Bookings */}
          <Pressable 
            style={styles.roomBookingBtn}
            onPress={() => navigation.navigate('RoomBooking')}
          >
            <Icon name="bed" size={20} color="#4A3728" />
            <Text style={styles.roomBookingText}>View Room Bookings</Text>
            <Icon name="chevron-right" size={20} color="#8B7355" />
          </Pressable>
        </View>

        {/* Preferences Section */}
        <View style={styles.section}>
          <SectionHeader title="Preferences" icon="cog" />
          
          {/* Language */}
          <View style={styles.preferenceItem}>
            <View style={styles.preferenceLeft}>
              <Icon name="translate" size={20} color="#4A3728" />
              <Text style={styles.preferenceLabel}>Language</Text>
            </View>
            <View style={styles.languageToggle}>
              <Pressable 
                style={[styles.langBtn, language === 'en' && styles.langBtnActive]}
                onPress={() => setLanguage('en')}
              >
                <Text style={[styles.langText, language === 'en' && styles.langTextActive]}>EN</Text>
              </Pressable>
              <Pressable 
                style={[styles.langBtn, language === 'kn' && styles.langBtnActive]}
                onPress={() => setLanguage('kn')}
              >
                <Text style={[styles.langText, language === 'kn' && styles.langTextActive]}>ಕ</Text>
              </Pressable>
            </View>
          </View>

          {/* Notification Settings */}
          <Text style={styles.subSectionTitle}>Notifications</Text>
          
          <View style={styles.preferenceItem}>
            <View style={styles.preferenceLeft}>
              <Icon name="calendar-star" size={20} color="#4A3728" />
              <Text style={styles.preferenceLabel}>Ekadashi Reminders</Text>
            </View>
            <Switch
              value={ekadashiReminders}
              onValueChange={setEkadashiReminders}
              trackColor={{ false: '#E0D5C5', true: '#E8D48A' }}
              thumbColor={ekadashiReminders ? '#D4AF37' : '#FFFFFF'}
            />
          </View>
          
          <View style={styles.preferenceItem}>
            <View style={styles.preferenceLeft}>
              <Icon name="bell-ring" size={20} color="#4A3728" />
              <Text style={styles.preferenceLabel}>Event Alerts</Text>
            </View>
            <Switch
              value={eventAlerts}
              onValueChange={setEventAlerts}
              trackColor={{ false: '#E0D5C5', true: '#E8D48A' }}
              thumbColor={eventAlerts ? '#D4AF37' : '#FFFFFF'}
            />
          </View>
          
          <View style={styles.preferenceItem}>
            <View style={styles.preferenceLeft}>
              <Icon name="head-question" size={20} color="#4A3728" />
              <Text style={styles.preferenceLabel}>Quiz Reminders</Text>
            </View>
            <Switch
              value={quizReminders}
              onValueChange={setQuizReminders}
              trackColor={{ false: '#E0D5C5', true: '#E8D48A' }}
              thumbColor={quizReminders ? '#D4AF37' : '#FFFFFF'}
            />
          </View>
        </View>

        {/* Sign Out */}
        <Pressable style={styles.signOutBtn} onPress={handleSignOut}>
          <Icon name="logout" size={20} color="#922B3E" />
          <Text style={styles.signOutText}>Sign Out</Text>
        </Pressable>

        <View style={styles.bottomPadding} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFCF5',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFFCF5',
    borderBottomWidth: 1,
    borderBottomColor: '#F0E6D3',
  },
  menuButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#4A3728',
  },
  headerLogo: {
    width: 36,
    height: 36,
    borderRadius: 8,
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
  },
  
  // Profile Card
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginTop: 16,
    shadowColor: '#4A3728',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  avatarContainer: {
    position: 'relative',
  },
  avatar: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: '#D4AF37',
    alignItems: 'center',
    justifyContent: 'center',
  },
  qrBadge: {
    position: 'absolute',
    bottom: -4,
    right: -4,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#D4AF37',
  },
  profileInfo: {
    flex: 1,
    marginLeft: 16,
  },
  profileName: {
    fontSize: 18,
    fontWeight: '700',
    color: '#4A3728',
  },
  profilePhone: {
    fontSize: 14,
    color: '#8B7355',
    marginTop: 2,
  },
  profileMeta: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginTop: 8,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    fontSize: 12,
    color: '#8B7355',
  },
  editButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#FFF9E8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  // Section
  section: {
    marginTop: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  sectionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#4A3728',
  },
  sectionAction: {
    fontSize: 13,
    color: '#D4AF37',
    fontWeight: '600',
  },
  subSectionTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#8B7355',
    marginTop: 12,
    marginBottom: 8,
  },
  
  // Family
  familyList: {
    gap: 8,
  },
  familyCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: '#F0E6D3',
  },
  familyAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFF9E8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  familyInfo: {
    flex: 1,
    marginLeft: 12,
  },
  familyName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4A3728',
  },
  familyRelation: {
    fontSize: 12,
    color: '#8B7355',
  },
  familyMeta: {
    alignItems: 'flex-end',
  },
  familyStar: {
    fontSize: 12,
    color: '#D4AF37',
    fontWeight: '500',
  },
  familyGothra: {
    fontSize: 11,
    color: '#8B7355',
  },
  useForSevaBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 12,
    paddingVertical: 12,
    backgroundColor: '#FFF9E8',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E8D48A',
  },
  useForSevaText: {
    fontSize: 14,
    color: '#D4AF37',
    fontWeight: '600',
  },
  
  // Sevas
  sevaCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#F0E6D3',
  },
  sevaStatus: {
    width: 4,
    height: 36,
    borderRadius: 2,
    marginRight: 12,
  },
  sevaUpcoming: {
    backgroundColor: '#D4AF37',
  },
  sevaCompleted: {
    backgroundColor: '#27AE60',
  },
  sevaInfo: {
    flex: 1,
  },
  sevaName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4A3728',
  },
  sevaDate: {
    fontSize: 12,
    color: '#8B7355',
    marginTop: 2,
  },
  roomBookingBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 14,
    paddingHorizontal: 12,
    backgroundColor: '#FFF9E8',
    borderRadius: 10,
    marginTop: 8,
  },
  roomBookingText: {
    flex: 1,
    fontSize: 14,
    fontWeight: '600',
    color: '#4A3728',
  },
  
  // Preferences
  preferenceItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F0E6D3',
  },
  preferenceLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  preferenceLabel: {
    fontSize: 14,
    color: '#4A3728',
    fontWeight: '500',
  },
  languageToggle: {
    flexDirection: 'row',
    backgroundColor: '#F0E6D3',
    borderRadius: 20,
    padding: 3,
  },
  langBtn: {
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 17,
  },
  langBtnActive: {
    backgroundColor: '#D4AF37',
  },
  langText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#8B7355',
  },
  langTextActive: {
    color: '#FFFFFF',
  },
  
  // Sign Out
  signOutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    marginTop: 32,
    paddingVertical: 14,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#922B3E',
  },
  signOutText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#922B3E',
  },
  
  bottomPadding: {
    height: 40,
  },
});

export default ProfileScreen;
