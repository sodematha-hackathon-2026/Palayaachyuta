import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Image,
  Switch,
  TextInput,
  Modal,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';
import Animated, { FadeIn, FadeInDown, FadeInUp } from 'react-native-reanimated';
import { useAuth } from '@/context/AuthContext';

const SodeLogo = require('../../../assets/logo.png');

interface FamilyMember {
  id: string;
  name: string;
  relation: string;
  star?: string;
  gothra?: string;
}

interface UserProfile {
  name: string;
  phone: string;
  email: string;
  city: string;
  gothra: string;
}

export const ProfileScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const { user, signOut } = useAuth();
  
  // Profile state
  const [profile, setProfile] = useState<UserProfile>({
    name: user?.displayName || '',
    phone: user?.phoneNumber || '',
    email: '',
    city: '',
    gothra: '',
  });
  
  // Family members state - initially empty
  const [familyMembers, setFamilyMembers] = useState<FamilyMember[]>([]);
  
  // Modal states
  const [showEditProfile, setShowEditProfile] = useState(false);
  const [showAddFamily, setShowAddFamily] = useState(false);
  
  // Form states
  const [editForm, setEditForm] = useState<UserProfile>(profile);
  const [familyForm, setFamilyForm] = useState<Partial<FamilyMember>>({});
  
  // Notification settings
  const [ekadashiReminders, setEkadashiReminders] = useState(true);
  const [eventAlerts, setEventAlerts] = useState(true);
  const [sevaReminders, setSevaReminders] = useState(true);

  const openDrawer = () => {
    navigation.openDrawer();
  };

  const handleSignOut = async () => {
    await signOut();
  };

  const handleSaveProfile = () => {
    setProfile(editForm);
    setShowEditProfile(false);
  };

  const handleAddFamilyMember = () => {
    if (familyForm.name && familyForm.relation) {
      const newMember: FamilyMember = {
        id: Date.now().toString(),
        name: familyForm.name,
        relation: familyForm.relation,
        star: familyForm.star,
        gothra: familyForm.gothra,
      };
      setFamilyMembers([...familyMembers, newMember]);
      setFamilyForm({});
      setShowAddFamily(false);
    }
  };

  const handleDeleteMember = (id: string) => {
    setFamilyMembers(familyMembers.filter(m => m.id !== id));
  };

  const renderEditProfileModal = () => (
    <Modal visible={showEditProfile} animationType="slide" transparent>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.modalOverlay}
      >
        <View style={styles.modalContent}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Edit Profile</Text>
            <Pressable onPress={() => setShowEditProfile(false)} style={styles.modalClose}>
              <Icon name="close" size={24} color="#4A3728" />
            </Pressable>
          </View>
          
          <ScrollView style={styles.modalBody} showsVerticalScrollIndicator={false}>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Full Name</Text>
              <TextInput
                style={styles.textInput}
                value={editForm.name}
                onChangeText={(text) => setEditForm({ ...editForm, name: text })}
                placeholder="Enter your name"
                placeholderTextColor="#B5A898"
              />
            </View>
            
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Phone Number</Text>
              <TextInput
                style={[styles.textInput, styles.inputDisabled]}
                value={editForm.phone}
                editable={false}
              />
              <Text style={styles.inputHint}>Phone number cannot be changed</Text>
            </View>
            
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Email (Optional)</Text>
              <TextInput
                style={styles.textInput}
                value={editForm.email}
                onChangeText={(text) => setEditForm({ ...editForm, email: text })}
                placeholder="Enter email address"
                placeholderTextColor="#B5A898"
                keyboardType="email-address"
              />
            </View>
            
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>City</Text>
              <TextInput
                style={styles.textInput}
                value={editForm.city}
                onChangeText={(text) => setEditForm({ ...editForm, city: text })}
                placeholder="Enter your city"
                placeholderTextColor="#B5A898"
              />
            </View>
            
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Gothra</Text>
              <TextInput
                style={styles.textInput}
                value={editForm.gothra}
                onChangeText={(text) => setEditForm({ ...editForm, gothra: text })}
                placeholder="Enter your gothra"
                placeholderTextColor="#B5A898"
              />
            </View>
          </ScrollView>
          
          <View style={styles.modalFooter}>
            <Pressable style={styles.cancelBtn} onPress={() => setShowEditProfile(false)}>
              <Text style={styles.cancelBtnText}>Cancel</Text>
            </Pressable>
            <Pressable style={styles.saveBtn} onPress={handleSaveProfile}>
              <Text style={styles.saveBtnText}>Save Changes</Text>
            </Pressable>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );

  const renderAddFamilyModal = () => (
    <Modal visible={showAddFamily} animationType="slide" transparent>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.modalOverlay}
      >
        <View style={styles.modalContent}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Add Family Member</Text>
            <Pressable onPress={() => setShowAddFamily(false)} style={styles.modalClose}>
              <Icon name="close" size={24} color="#4A3728" />
            </Pressable>
          </View>
          
          <ScrollView style={styles.modalBody} showsVerticalScrollIndicator={false}>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Name *</Text>
              <TextInput
                style={styles.textInput}
                value={familyForm.name}
                onChangeText={(text) => setFamilyForm({ ...familyForm, name: text })}
                placeholder="Enter member's name"
                placeholderTextColor="#B5A898"
              />
            </View>
            
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Relation *</Text>
              <View style={styles.relationGrid}>
                {['Self', 'Spouse', 'Son', 'Daughter', 'Father', 'Mother', 'Other'].map((rel) => (
                  <Pressable
                    key={rel}
                    style={[
                      styles.relationChip,
                      familyForm.relation === rel && styles.relationChipActive,
                    ]}
                    onPress={() => setFamilyForm({ ...familyForm, relation: rel })}
                  >
                    <Text
                      style={[
                        styles.relationChipText,
                        familyForm.relation === rel && styles.relationChipTextActive,
                      ]}
                    >
                      {rel}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </View>
            
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Nakshatra (Star)</Text>
              <TextInput
                style={styles.textInput}
                value={familyForm.star}
                onChangeText={(text) => setFamilyForm({ ...familyForm, star: text })}
                placeholder="e.g., Ashwini, Rohini, etc."
                placeholderTextColor="#B5A898"
              />
            </View>
            
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Gothra</Text>
              <TextInput
                style={styles.textInput}
                value={familyForm.gothra}
                onChangeText={(text) => setFamilyForm({ ...familyForm, gothra: text })}
                placeholder="Enter gothra"
                placeholderTextColor="#B5A898"
              />
            </View>
          </ScrollView>
          
          <View style={styles.modalFooter}>
            <Pressable style={styles.cancelBtn} onPress={() => setShowAddFamily(false)}>
              <Text style={styles.cancelBtnText}>Cancel</Text>
            </Pressable>
            <Pressable 
              style={[styles.saveBtn, (!familyForm.name || !familyForm.relation) && styles.saveBtnDisabled]} 
              onPress={handleAddFamilyMember}
              disabled={!familyForm.name || !familyForm.relation}
            >
              <Text style={styles.saveBtnText}>Add Member</Text>
            </Pressable>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );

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
        {/* Profile Hero Card */}
        <Animated.View entering={FadeIn.duration(400)} style={styles.profileHero}>
          <View style={styles.heroPattern}>
            <View style={styles.patternCircle1} />
            <View style={styles.patternCircle2} />
          </View>
          
          <View style={styles.avatarSection}>
            <View style={styles.avatarRing}>
              <View style={styles.avatar}>
                <Icon name="account" size={48} color="#FFFFFF" />
              </View>
            </View>
            <Pressable 
              style={styles.editAvatarBtn}
              onPress={() => {
                setEditForm(profile);
                setShowEditProfile(true);
              }}
            >
              <Icon name="pencil" size={16} color="#FFF" />
            </Pressable>
          </View>
          
          <Text style={styles.profileName}>
            {profile.name || 'Devotee'}
          </Text>
          <Text style={styles.profilePhone}>
            {profile.phone || 'Add phone number'}
          </Text>
          
          {!!(profile.city || profile.gothra) && (
            <View style={styles.profileTags}>
              {!!profile.city && (
                <View style={styles.profileTag}>
                  <Icon name="map-marker" size={12} color="#D4AF37" />
                  <Text style={styles.profileTagText}>{profile.city}</Text>
                </View>
              )}
              {!!profile.gothra && (
                <View style={styles.profileTag}>
                  <Icon name="account-group" size={12} color="#D4AF37" />
                  <Text style={styles.profileTagText}>{profile.gothra}</Text>
                </View>
              )}
            </View>
          )}
        </Animated.View>

        {/* Family Members Section */}
        <Animated.View entering={FadeInDown.duration(400).delay(100)} style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionTitleRow}>
              <View style={styles.sectionIconBg}>
                <Icon name="account-multiple-outline" size={18} color="#D4AF37" />
              </View>
              <View>
                <Text style={styles.sectionTitle}>Family Members</Text>
                <Text style={styles.sectionSubtitle}>ಕುಟುಂಬ ಸದಸ್ಯರು</Text>
              </View>
            </View>
            <Pressable 
              style={styles.addBtn}
              onPress={() => {
                setFamilyForm({});
                setShowAddFamily(true);
              }}
            >
              <Icon name="plus" size={18} color="#D4AF37" />
              <Text style={styles.addBtnText}>Add</Text>
            </Pressable>
          </View>
          
          {familyMembers.length === 0 ? (
            <View style={styles.emptyState}>
              <View style={styles.emptyIconBg}>
                <Icon name="account-multiple-plus-outline" size={32} color="#D4AF37" />
              </View>
              <Text style={styles.emptyTitle}>No family members added</Text>
              <Text style={styles.emptySubtitle}>Add family members for seva bookings</Text>
              <Pressable 
                style={styles.emptyAddBtn}
                onPress={() => {
                  setFamilyForm({});
                  setShowAddFamily(true);
                }}
              >
                <Icon name="plus" size={18} color="#FFF" />
                <Text style={styles.emptyAddBtnText}>Add Family Member</Text>
              </Pressable>
            </View>
          ) : (
            <View style={styles.familyList}>
              {familyMembers.map((member, index) => (
                <Animated.View 
                  key={member.id} 
                  entering={FadeInUp.duration(300).delay(index * 50)}
                  style={styles.familyCard}
                >
                  <View style={styles.familyAvatarBg}>
                    <Text style={styles.familyAvatarText}>
                      {member.name.charAt(0).toUpperCase()}
                    </Text>
                  </View>
                  <View style={styles.familyInfo}>
                    <Text style={styles.familyName}>{member.name}</Text>
                    <Text style={styles.familyRelation}>{member.relation}</Text>
                    {(member.star || member.gothra) && (
                      <View style={styles.familyMeta}>
                        {member.star && (
                          <Text style={styles.familyMetaText}>★ {member.star}</Text>
                        )}
                        {member.gothra && (
                          <Text style={styles.familyMetaText}>• {member.gothra}</Text>
                        )}
                      </View>
                    )}
                  </View>
                  <Pressable 
                    style={styles.deleteBtn}
                    onPress={() => handleDeleteMember(member.id)}
                  >
                    <Icon name="close" size={16} color="#8B7355" />
                  </Pressable>
                </Animated.View>
              ))}
            </View>
          )}
        </Animated.View>

        {/* Quick Actions */}
        <Animated.View entering={FadeInDown.duration(400).delay(200)} style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionTitleRow}>
              <View style={styles.sectionIconBg}>
                <Icon name="lightning-bolt" size={18} color="#D4AF37" />
              </View>
              <View>
                <Text style={styles.sectionTitle}>Quick Actions</Text>
                <Text style={styles.sectionSubtitle}>ತ್ವರಿತ ಕ್ರಿಯೆಗಳು</Text>
              </View>
            </View>
          </View>
          
          <View style={styles.actionsGrid}>
            <Pressable style={styles.actionCard} onPress={() => navigation.navigate('Sevas')}>
              <View style={[styles.actionIconBg, { backgroundColor: '#FFF5E0' }]}>
                <Icon name="hand-heart" size={22} color="#D4AF37" />
              </View>
              <Text style={styles.actionTitle}>My Sevas</Text>
            </Pressable>
            
            <Pressable style={styles.actionCard} onPress={() => navigation.navigate('RoomBooking')}>
              <View style={[styles.actionIconBg, { backgroundColor: '#FFF5E0' }]}>
                <Icon name="bed" size={22} color="#D4AF37" />
              </View>
              <Text style={styles.actionTitle}>Room Bookings</Text>
            </Pressable>
            
            <Pressable style={styles.actionCard} onPress={() => navigation.navigate('Donations')}>
              <View style={[styles.actionIconBg, { backgroundColor: '#FFF5E0' }]}>
                <Icon name="gift-outline" size={22} color="#D4AF37" />
              </View>
              <Text style={styles.actionTitle}>Donations</Text>
            </Pressable>
            
            <Pressable style={styles.actionCard} onPress={() => navigation.navigate('ContactUs')}>
              <View style={[styles.actionIconBg, { backgroundColor: '#FFF5E0' }]}>
                <Icon name="headphones" size={22} color="#D4AF37" />
              </View>
              <Text style={styles.actionTitle}>Support</Text>
            </Pressable>
          </View>
        </Animated.View>

        {/* Sadhana Section */}
        <Animated.View entering={FadeInDown.duration(400).delay(250)} style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionTitleRow}>
              <View style={styles.sectionIconBg}>
                <Icon name="meditation" size={18} color="#D4AF37" />
              </View>
              <View>
                <Text style={styles.sectionTitle}>Sadhana</Text>
                <Text style={styles.sectionSubtitle}>ಸಾಧನಾ</Text>
              </View>
            </View>
          </View>
          
          <View style={styles.sadhanaGrid}>
            <Pressable 
              style={styles.sadhanaCard}
              onPress={() => navigation.navigate('JapaCounter')}
            >
              <View style={styles.sadhanaIconBg}>
                <Icon name="counter" size={28} color="#D4AF37" />
              </View>
              <View style={styles.sadhanaContent}>
                <Text style={styles.sadhanaTitle}>Japa Counter</Text>
                <Text style={styles.sadhanaHint}>ಜಪ ಗಣಕ</Text>
              </View>
              <Icon name="chevron-right" size={22} color="#8B7355" />
            </Pressable>
            
            <Pressable 
              style={styles.sadhanaCard}
              onPress={() => navigation.navigate('YatraPhotos')}
            >
              <View style={styles.sadhanaIconBg}>
                <Icon name="image-multiple" size={28} color="#4A3728" />
              </View>
              <View style={styles.sadhanaContent}>
                <Text style={styles.sadhanaTitle}>My Yatra Photos</Text>
                <Text style={styles.sadhanaHint}>ನನ್ನ ಯಾತ್ರಾ ಚಿತ್ರಗಳು</Text>
              </View>
              <Icon name="chevron-right" size={22} color="#8B7355" />
            </Pressable>
          </View>
        </Animated.View>

        {/* Notification Preferences */}
        <Animated.View entering={FadeInDown.duration(400).delay(300)} style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionTitleRow}>
              <View style={styles.sectionIconBg}>
                <Icon name="bell-outline" size={18} color="#D4AF37" />
              </View>
              <View>
                <Text style={styles.sectionTitle}>Notifications</Text>
                <Text style={styles.sectionSubtitle}>ಅಧಿಸೂಚನೆಗಳು</Text>
              </View>
            </View>
          </View>
          
          <View style={styles.notificationList}>
            <View style={styles.notificationItem}>
              <View style={styles.notificationLeft}>
                <Icon name="calendar-star" size={20} color="#4A3728" />
                <View>
                  <Text style={styles.notificationLabel}>Ekadashi Reminders</Text>
                  <Text style={styles.notificationHint}>Get notified before Ekadashi</Text>
                </View>
              </View>
              <Switch
                value={ekadashiReminders}
                onValueChange={setEkadashiReminders}
                trackColor={{ false: '#E0D5C5', true: '#E8D48A' }}
                thumbColor={ekadashiReminders ? '#D4AF37' : '#FFFFFF'}
              />
            </View>
            
            <View style={styles.notificationItem}>
              <View style={styles.notificationLeft}>
                <Icon name="bell-ring-outline" size={20} color="#4A3728" />
                <View>
                  <Text style={styles.notificationLabel}>Event Alerts</Text>
                  <Text style={styles.notificationHint}>Special events and programs</Text>
                </View>
              </View>
              <Switch
                value={eventAlerts}
                onValueChange={setEventAlerts}
                trackColor={{ false: '#E0D5C5', true: '#E8D48A' }}
                thumbColor={eventAlerts ? '#D4AF37' : '#FFFFFF'}
              />
            </View>
            
            <View style={[styles.notificationItem, styles.notificationItemLast]}>
              <View style={styles.notificationLeft}>
                <Icon name="hand-heart-outline" size={20} color="#4A3728" />
                <View>
                  <Text style={styles.notificationLabel}>Seva Reminders</Text>
                  <Text style={styles.notificationHint}>Upcoming seva bookings</Text>
                </View>
              </View>
              <Switch
                value={sevaReminders}
                onValueChange={setSevaReminders}
                trackColor={{ false: '#E0D5C5', true: '#E8D48A' }}
                thumbColor={sevaReminders ? '#D4AF37' : '#FFFFFF'}
              />
            </View>
          </View>
        </Animated.View>

        {/* Sign Out */}
        <Animated.View entering={FadeInDown.duration(400).delay(400)}>
          <Pressable style={styles.signOutBtn} onPress={handleSignOut}>
            <Icon name="logout" size={20} color="#D4AF37" />
            <Text style={styles.signOutText}>Sign Out</Text>
          </Pressable>
        </Animated.View>

        <View style={styles.bottomPadding} />
      </ScrollView>

      {renderEditProfileModal()}
      {renderAddFamilyModal()}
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
  headerCenter: {
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#4A3728',
  },
  headerSubtitle: {
    fontSize: 12,
    color: '#8B7355',
  },
  headerLogo: {
    width: 36,
    height: 36,
    borderRadius: 8,
  },
  content: {
    flex: 1,
  },
  
  // Profile Hero
  profileHero: {
    alignItems: 'center',
    paddingVertical: 32,
    paddingHorizontal: 24,
    marginHorizontal: 16,
    marginTop: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    overflow: 'hidden',
    shadowColor: '#4A3728',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  heroPattern: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 100,
    overflow: 'hidden',
  },
  patternCircle1: {
    position: 'absolute',
    top: -40,
    right: -40,
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(212, 175, 55, 0.08)',
  },
  patternCircle2: {
    position: 'absolute',
    top: -20,
    left: -30,
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(212, 175, 55, 0.06)',
  },
  avatarSection: {
    position: 'relative',
    marginBottom: 16,
  },
  avatarRing: {
    width: 100,
    height: 100,
    borderRadius: 50,
    padding: 4,
    backgroundColor: '#FFF9E8',
    borderWidth: 2,
    borderColor: '#D4AF37',
  },
  avatar: {
    flex: 1,
    borderRadius: 46,
    backgroundColor: '#D4AF37',
    alignItems: 'center',
    justifyContent: 'center',
  },
  editAvatarBtn: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#D4AF37',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: '#FFFFFF',
  },
  profileName: {
    fontSize: 22,
    fontWeight: '700',
    color: '#4A3728',
    marginBottom: 4,
  },
  profilePhone: {
    fontSize: 14,
    color: '#8B7355',
  },
  profileTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 8,
    marginTop: 12,
  },
  profileTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 4,
    backgroundColor: '#FFF9E8',
    borderRadius: 12,
  },
  profileTagText: {
    fontSize: 12,
    color: '#8B7355',
    fontWeight: '500',
  },
  
  // Section
  section: {
    marginHorizontal: 16,
    marginTop: 24,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    shadowColor: '#4A3728',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  sectionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  sectionIconBg: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: '#FFF9E8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#4A3728',
  },
  sectionSubtitle: {
    fontSize: 11,
    color: '#8B7355',
    marginTop: 1,
  },
  addBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: '#FFF9E8',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E8D48A',
  },
  addBtnText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#D4AF37',
  },
  
  // Empty State
  emptyState: {
    alignItems: 'center',
    paddingVertical: 24,
  },
  emptyIconBg: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#FFF9E8',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  emptyTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#4A3728',
    marginBottom: 4,
  },
  emptySubtitle: {
    fontSize: 13,
    color: '#8B7355',
    marginBottom: 16,
  },
  emptyAddBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: '#D4AF37',
    borderRadius: 20,
  },
  emptyAddBtnText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  
  // Family List
  familyList: {
    gap: 10,
  },
  familyCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    backgroundColor: '#FAFAF8',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#F0E6D3',
  },
  familyAvatarBg: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#D4AF37',
    alignItems: 'center',
    justifyContent: 'center',
  },
  familyAvatarText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  familyInfo: {
    flex: 1,
    marginLeft: 12,
  },
  familyName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#4A3728',
  },
  familyRelation: {
    fontSize: 12,
    color: '#D4AF37',
    fontWeight: '500',
    marginTop: 2,
  },
  familyMeta: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 4,
  },
  familyMetaText: {
    fontSize: 11,
    color: '#8B7355',
  },
  deleteBtn: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#F5F2ED',
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  // Actions Grid
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  actionCard: {
    width: '47%',
    alignItems: 'center',
    paddingVertical: 20,
    backgroundColor: '#FAFAF8',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#F0E6D3',
  },
  actionIconBg: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  actionTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#4A3728',
  },
  
  // Sadhana Section
  sadhanaGrid: {
    gap: 12,
  },
  sadhanaCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FAFAF8',
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: '#F0E6D3',
  },
  sadhanaIconBg: {
    width: 52,
    height: 52,
    borderRadius: 14,
    backgroundColor: '#FFF5E0',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  sadhanaContent: {
    flex: 1,
  },
  sadhanaTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#4A3728',
    marginBottom: 3,
  },
  sadhanaHint: {
    fontSize: 12,
    color: '#8B7355',
  },
  
  // Notification List
  notificationList: {
    gap: 0,
  },
  notificationItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F0E6D3',
  },
  notificationItemLast: {
    borderBottomWidth: 0,
  },
  notificationLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  notificationLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#4A3728',
  },
  notificationHint: {
    fontSize: 11,
    color: '#8B7355',
    marginTop: 2,
  },
  
  // Sign Out
  signOutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    marginHorizontal: 16,
    marginTop: 24,
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: '#D4AF37',
  },
  signOutText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#D4AF37',
  },
  
  bottomPadding: {
    height: 40,
  },
  
  // Modal
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#FFFCF5',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: '85%',
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F0E6D3',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#4A3728',
  },
  modalClose: {
    padding: 4,
  },
  modalBody: {
    padding: 20,
  },
  modalFooter: {
    flexDirection: 'row',
    gap: 12,
    padding: 20,
    paddingBottom: 32,
    borderTopWidth: 1,
    borderTopColor: '#F0E6D3',
  },
  
  // Form
  inputGroup: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#4A3728',
    marginBottom: 8,
  },
  textInput: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E8E0D0',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 15,
    color: '#4A3728',
  },
  inputDisabled: {
    backgroundColor: '#F5F2ED',
  },
  inputHint: {
    fontSize: 11,
    color: '#8B7355',
    marginTop: 4,
  },
  relationGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  relationChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    backgroundColor: '#FFF9E8',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E8D48A',
  },
  relationChipActive: {
    backgroundColor: '#D4AF37',
    borderColor: '#D4AF37',
  },
  relationChipText: {
    fontSize: 13,
    fontWeight: '500',
    color: '#8B7355',
  },
  relationChipTextActive: {
    color: '#FFFFFF',
  },
  cancelBtn: {
    flex: 1,
    paddingVertical: 14,
    alignItems: 'center',
    backgroundColor: '#F5F2ED',
    borderRadius: 12,
  },
  cancelBtnText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#8B7355',
  },
  saveBtn: {
    flex: 1,
    paddingVertical: 14,
    alignItems: 'center',
    backgroundColor: '#D4AF37',
    borderRadius: 12,
  },
  saveBtnDisabled: {
    backgroundColor: '#E0D5C5',
  },
  saveBtnText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});

export default ProfileScreen;
