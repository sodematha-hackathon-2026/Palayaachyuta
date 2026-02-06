import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useAuth } from '@/context/AuthContext';

interface DrawerMenuItem {
  id: string;
  title: string;
  titleKannada: string;
  icon: string;
  route: string;
  color?: string;
}

const menuItems: DrawerMenuItem[] = [
  { id: 'home', title: 'Home', titleKannada: 'ಮುಖಪುಟ', icon: 'home', route: 'MainTabs', color: '#922B3E' },
  { id: 'panchanga', title: 'Panchanga', titleKannada: 'ಪಂಚಾಂಗ', icon: 'calendar-month', route: 'Panchanga', color: '#D4AF37' },
  { id: 'stotra', title: 'Stotras', titleKannada: 'ಸ್ತೋತ್ರಗಳು', icon: 'music-note', route: 'Artefacts', color: '#9B59B6' },
  { id: 'history', title: 'History & Parampara', titleKannada: 'ಇತಿಹಾಸ ಮತ್ತು ಪರಂಪರೆ', icon: 'book-open-page-variant', route: 'History', color: '#4A3728' },
  { id: 'sevas', title: 'Sevas', titleKannada: 'ಸೇವೆಗಳು', icon: 'hand-heart', route: 'Sevas', color: '#E74C3C' },
  { id: 'gallery', title: 'Gallery', titleKannada: 'ಗ್ಯಾಲರಿ', icon: 'image-multiple', route: 'Gallery', color: '#3498DB' },
  { id: 'room', title: 'Room Booking', titleKannada: 'ವಸತಿ ಬುಕಿಂಗ್', icon: 'bed', route: 'RoomBooking', color: '#27AE60' },
  { id: 'quiz', title: 'Youth Quiz', titleKannada: 'ಯುವ ಪ್ರಶ್ನೋತ್ತರ', icon: 'head-question', route: 'YouthQuiz', color: '#F39C12' },
  { id: 'branches', title: 'Branch Directory', titleKannada: 'ಶಾಖಾ ಮಾಹಿತಿ', icon: 'map-marker-multiple', route: 'BranchDirectory', color: '#1ABC9C' },
  { id: 'register', title: 'Devotee Registration', titleKannada: 'ಭಕ್ತರ ನೋಂದಣಿ', icon: 'account-plus', route: 'DevoteeRegistration', color: '#8E44AD' },
  { id: 'contact', title: 'Contact Us', titleKannada: 'ಸಂಪರ್ಕಿಸಿ', icon: 'phone', route: 'ContactUs', color: '#2980B9' },
];

interface DrawerContentProps {
  navigation: any;
}

const DrawerContent = ({ navigation }: DrawerContentProps) => {
  const { user, signOut } = useAuth();

  const handleNavigation = (route: string) => {
    navigation.closeDrawer();
    if (route === 'MainTabs') {
      navigation.navigate('MainTabs');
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
          <View style={styles.logoContainer}>
            <Icon name="om" size={40} color="#D4AF37" />
          </View>
          <View style={styles.mathaInfo}>
            <Text style={styles.mathaName}>Sode Vadiraja Matha</Text>
            <Text style={styles.mathaNameKannada}>ಶ್ರೀ ಸೋದೆ ವಾದಿರಾಜ ಮಠ</Text>
          </View>
        </View>
        
        {user && (
          <View style={styles.userInfo}>
            <View style={styles.userAvatar}>
              <Icon name="account" size={20} color="#FFF" />
            </View>
            <Text style={styles.userPhone}>{user.phoneNumber}</Text>
          </View>
        )}
      </View>

      {/* Menu Items */}
      <ScrollView style={styles.menuList} showsVerticalScrollIndicator={false}>
        {menuItems.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={styles.menuItem}
            onPress={() => handleNavigation(item.route)}
            activeOpacity={0.7}
          >
            <View style={[styles.menuIcon, { backgroundColor: item.color || '#922B3E' }]}>
              <Icon name={item.icon} size={20} color="#FFF" />
            </View>
            <View style={styles.menuTextContainer}>
              <Text style={styles.menuTitle}>{item.title}</Text>
              <Text style={styles.menuTitleKannada}>{item.titleKannada}</Text>
            </View>
            <Icon name="chevron-right" size={20} color="#8B7355" />
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.signOutButton} onPress={handleSignOut}>
          <Icon name="logout" size={20} color="#922B3E" />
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
    paddingHorizontal: 20,
    paddingVertical: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#F0E6D3',
    backgroundColor: '#FFF9E8',
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  logoContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#922B3E',
    alignItems: 'center',
    justifyContent: 'center',
  },
  mathaInfo: {
    flex: 1,
  },
  mathaName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#4A3728',
  },
  mathaNameKannada: {
    fontSize: 14,
    color: '#8B7355',
    marginTop: 2,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#F0E6D3',
    gap: 10,
  },
  userAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#D4AF37',
    alignItems: 'center',
    justifyContent: 'center',
  },
  userPhone: {
    fontSize: 14,
    color: '#4A3728',
    fontWeight: '500',
  },
  menuList: {
    flex: 1,
    paddingVertical: 12,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 14,
    gap: 14,
  },
  menuIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuTextContainer: {
    flex: 1,
  },
  menuTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#4A3728',
  },
  menuTitleKannada: {
    fontSize: 12,
    color: '#8B7355',
    marginTop: 1,
  },
  footer: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: '#F0E6D3',
  },
  signOutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    backgroundColor: '#FFF9E8',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#922B3E',
    gap: 8,
  },
  signOutText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#922B3E',
  },
  versionText: {
    fontSize: 12,
    color: '#8B7355',
    textAlign: 'center',
    marginTop: 12,
  },
});

export default DrawerContent;
