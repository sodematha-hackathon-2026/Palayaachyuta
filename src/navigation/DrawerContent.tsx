import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Pressable,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useAuth } from '@/context/AuthContext';

const SodeLogo = require('../../assets/logo.png');

interface MenuItem {
  id: string;
  title: string;
  titleKannada: string;
  icon: string;
  route: string;
}

interface MenuSection {
  id: string;
  title: string;
  icon: string;
  items?: MenuItem[];
  route?: string;
}

const menuSections: MenuSection[] = [
  {
    id: 'core',
    title: 'Core',
    icon: 'view-grid',
    items: [
      { id: 'home', title: 'Home', titleKannada: 'ಮುಖಪುಟ', icon: 'home', route: 'MainTabs' },
      { id: 'panchanga', title: 'Panchanga', titleKannada: 'ಪಂಚಾಂಗ', icon: 'calendar-month', route: 'Panchanga' },
      { id: 'sevas', title: 'Sevas', titleKannada: 'ಸೇವೆಗಳು', icon: 'hand-heart', route: 'Sevas' },
      { id: 'library', title: 'Library', titleKannada: 'ಗ್ರಂಥಾಲಯ', icon: 'book-open-blank-variant', route: 'Library' },
      { id: 'akhyana', title: 'Akhyana Mandira', titleKannada: 'ಆಖ್ಯಾನ ಮಂದಿರ', icon: 'book-open-page-variant', route: 'AkhyanaMandira' },
      { id: 'vidwat', title: 'Vidwat Vibhaga', titleKannada: 'ವಿದ್ವತ್ ವಿಭಾಗ', icon: 'library', route: 'Vidwat' },
      { id: 'history', title: 'About Matha', titleKannada: 'ಮಠದ ಬಗ್ಗೆ', icon: 'bank', route: 'History' },
    ],
  },
  {
    id: 'engage',
    title: 'Engage',
    icon: 'lightning-bolt',
    items: [
      { id: 'sanchara', title: 'Sanchara', titleKannada: 'ಸಂಚಾರ', icon: 'map-marker-star', route: 'PontiffSanchara' },
      { id: 'quiz', title: 'Youth Quiz', titleKannada: 'ಯುವ ಪ್ರಶ್ನೋತ್ತರ', icon: 'head-question', route: 'YouthQuiz' },
      { id: 'gallery', title: 'Gallery', titleKannada: 'ಗ್ಯಾಲರಿ', icon: 'image-multiple', route: 'Gallery' },
      { id: 'feed', title: 'Feed / Announcements', titleKannada: 'ಪ್ರಕಟಣೆಗಳು', icon: 'bulletin-board', route: 'NewsList' },
    ],
  },
  {
    id: 'visit',
    title: 'Visit & Services',
    icon: 'map-marker',
    items: [
      { id: 'room', title: 'Room Booking', titleKannada: 'ವಸತಿ ಬುಕಿಂಗ್', icon: 'bed', route: 'RoomBooking' },
      { id: 'travel', title: 'How to Reach', titleKannada: 'ಹೇಗೆ ತಲುಪುವುದು', icon: 'map-marker-path', route: 'TravelRoutes' },
      { id: 'branches', title: 'Branch Directory', titleKannada: 'ಶಾಖಾ ಮಾಹಿತಿ', icon: 'map-marker-multiple', route: 'BranchDirectory' },
      { id: 'contact', title: 'Contact Us', titleKannada: 'ಸಂಪರ್ಕಿಸಿ', icon: 'phone', route: 'ContactUs' },
    ],
  },
  {
    id: 'devotee',
    title: 'Devotee',
    icon: 'account-heart',
    items: [
      { id: 'register', title: 'Devotee Registration', titleKannada: 'ಭಕ್ತರ ನೋಂದಣಿ', icon: 'account-plus', route: 'DevoteeRegistration' },
      { id: 'profile', title: 'Profile & Family', titleKannada: 'ಪ್ರೊಫೈಲ್', icon: 'account', route: 'Profile' },
      { id: 'appmode', title: 'App Mode', titleKannada: 'ಆಪ್ ಮೋಡ್', icon: 'tune-variant', route: 'AppMode' },
    ],
  },
];

interface DrawerContentProps {
  navigation: any;
}

const DrawerContent = ({ navigation }: DrawerContentProps) => {
  const { user, signOut } = useAuth();
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    core: true,
    engage: false,
    visit: false,
    devotee: false,
  });

  const toggleSection = (sectionId: string) => {
    setExpandedSections(prev => ({
      ...prev,
      [sectionId]: !prev[sectionId],
    }));
  };

  const handleNavigation = (route: string) => {
    navigation.closeDrawer();
    if (route === 'MainTabs') {
      navigation.navigate('MainTabs');
    } else if (route === 'Profile') {
      navigation.navigate('MainTabs', { screen: 'ProfileTab' });
    } else if (route === 'Panchanga') {
      navigation.navigate('MainTabs', { screen: 'PanchangaTab' });
    } else if (route === 'Sevas') {
      navigation.navigate('MainTabs', { screen: 'SevasTab' });
    } else {
      navigation.navigate(route);
    }
  };

  const handleSignOut = async () => {
    navigation.closeDrawer();
    await signOut();
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      {/* Header Section */}
      <View style={styles.header}>
        <View style={styles.logoRow}>
          <Image source={SodeLogo} style={styles.logo} resizeMode="contain" />
          <View style={styles.mathaInfo}>
            <Text style={styles.mathaName}>Sode Vadiraja Matha</Text>
            <Text style={styles.mathaNameKannada}>ಶ್ರೀ ಸೋದೆ ವಾದಿರಾಜ ಮಠ</Text>
          </View>
        </View>
        
        {user && (
          <Pressable 
            style={styles.userInfo}
            onPress={() => handleNavigation('Profile')}
          >
            <View style={styles.userAvatar}>
              <Icon name="account" size={18} color="#FFF" />
            </View>
            <Text style={styles.userPhone}>{user.phoneNumber}</Text>
            <Icon name="chevron-right" size={18} color="#8B7355" />
          </Pressable>
        )}
      </View>

      {/* Menu Sections */}
      <ScrollView style={styles.menuList} showsVerticalScrollIndicator={false}>
        {menuSections.map((section) => (
          <View key={section.id} style={styles.sectionContainer}>
            {/* Section Header */}
            <TouchableOpacity
              style={styles.sectionHeader}
              onPress={() => toggleSection(section.id)}
              activeOpacity={0.7}
            >
              <View style={styles.sectionLeft}>
                <Icon name={section.icon} size={20} color="#4A3728" />
                <Text style={styles.sectionTitle}>{section.title}</Text>
              </View>
              <Icon 
                name={expandedSections[section.id] ? 'chevron-up' : 'chevron-down'} 
                size={20} 
                color="#8B7355" 
              />
            </TouchableOpacity>

            {/* Section Items */}
            {expandedSections[section.id] && section.items && (
              <View style={styles.sectionItems}>
                {section.items.map((item, index) => {
                  const isFirst = index === 0;
                  const isLast = index === section.items!.length - 1;
                  
                  return (
                    <TouchableOpacity
                      key={item.id}
                      style={styles.menuItem}
                      onPress={() => handleNavigation(item.route)}
                      activeOpacity={0.7}
                    >
                      {/* Connector line */}
                      <View style={styles.connectorContainer}>
                        <View style={[
                          styles.connectorLine,
                          isFirst && styles.connectorLineFirst,
                          isLast && styles.connectorLineLast,
                        ]} />
                        <View style={styles.connectorDot} />
                      </View>
                      
                      <View style={styles.menuItemContent}>
                        <Icon name={item.icon} size={18} color="#4A3728" />
                        <Text style={styles.menuItemTitle}>{item.title}</Text>
                      </View>
                    </TouchableOpacity>
                  );
                })}
              </View>
            )}
          </View>
        ))}
      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.signOutButton} onPress={handleSignOut}>
          <Icon name="logout" size={18} color="#D4AF37" />
          <Text style={styles.signOutText}>Sign Out</Text>
        </TouchableOpacity>
        
        <Text style={styles.versionText}>Version 1.0.0</Text>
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
    paddingHorizontal: 16,
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#F0E6D3',
    backgroundColor: '#FFF9E8',
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  logo: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  mathaInfo: {
    flex: 1,
  },
  mathaName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#4A3728',
  },
  mathaNameKannada: {
    fontSize: 13,
    color: '#8B7355',
    marginTop: 1,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 14,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: '#F0E6D3',
    gap: 8,
  },
  userAvatar: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#D4AF37',
    alignItems: 'center',
    justifyContent: 'center',
  },
  userPhone: {
    flex: 1,
    fontSize: 13,
    color: '#4A3728',
    fontWeight: '500',
  },
  menuList: {
    flex: 1,
    paddingTop: 8,
  },
  
  // Section styles
  sectionContainer: {
    marginBottom: 4,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  sectionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4A3728',
  },
  
  // Menu items with tree connector
  sectionItems: {
    marginLeft: 24,
    paddingLeft: 12,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
  },
  
  // Connector styles (tree structure)
  connectorContainer: {
    width: 24,
    alignItems: 'center',
    position: 'relative',
  },
  connectorLine: {
    position: 'absolute',
    left: 11,
    top: -10,
    bottom: -10,
    width: 1,
    backgroundColor: '#E0D5C5',
  },
  connectorLineFirst: {
    top: 10,
  },
  connectorLineLast: {
    bottom: 25,
  },
  connectorDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#E0D5C5',
    zIndex: 1,
  },
  
  menuItemContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 8,
  },
  menuItemTitle: {
    fontSize: 13,
    color: '#4A3728',
    fontWeight: '500',
  },
  
  // Footer
  footer: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderTopWidth: 1,
    borderTopColor: '#F0E6D3',
  },
  signOutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    backgroundColor: '#FFF9E8',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#D4AF37',
    gap: 8,
  },
  signOutText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#D4AF37',
  },
  versionText: {
    fontSize: 11,
    color: '#8B7355',
    textAlign: 'center',
    marginTop: 10,
  },
});

export default DrawerContent;
