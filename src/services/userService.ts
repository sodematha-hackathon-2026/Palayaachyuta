import firestore from '@react-native-firebase/firestore';
import { storage } from '@/App';

export interface UserAddress {
  address?: string;
  city?: string;
  state?: string;
  pincode?: string;
}

export interface UserProfile {
  uid: string;
  phoneNumber: string;
  name?: string;
  email?: string;
  // Address fields for auto-fill
  address?: UserAddress;
  createdAt: Date;
  lastLoginAt: Date;
  isFirstTimeUser: boolean;
  preferences?: {
    language?: string;
    notifications?: boolean;
  };
}

// MOCK MODE - Set to true for development
const MOCK_MODE = false;
const MOCK_USER_PROFILE_KEY = 'mock_user_profile';

export class UserService {
  /**
   * Create or update user profile in Firestore
   */
  async createOrUpdateUserProfile(
    uid: string,
    phoneNumber: string,
    additionalData?: {
      name?: string;
      email?: string;
      address?: UserAddress;
    }
  ): Promise<UserProfile> {
    try {
      if (MOCK_MODE) {
        // MOCK MODE: Store user profile in MMKV
        const existingProfile = this.getUserProfile();
        
        const userProfile: UserProfile = {
          uid,
          phoneNumber,
          name: additionalData?.name || existingProfile?.name || '',
          email: additionalData?.email || existingProfile?.email || '',
          address: additionalData?.address || existingProfile?.address || {},
          createdAt: existingProfile?.createdAt || new Date(),
          lastLoginAt: new Date(),
          isFirstTimeUser: !existingProfile,
          preferences: {
            language: 'en',
            notifications: true,
            ...existingProfile?.preferences,
          },
        };

        storage.set(MOCK_USER_PROFILE_KEY, JSON.stringify(userProfile));
        console.log('🔧 MOCK MODE: User profile saved', userProfile);
        
        return userProfile;
      }

      // Real Firebase mode
      const userRef = firestore().collection('users').doc(uid);
      const userDoc = await userRef.get();
      
      const isFirstTime = !userDoc.exists;
      
      const userData: UserProfile = {
        uid,
        phoneNumber,
        name: additionalData?.name || '',
        email: additionalData?.email || '',
        address: additionalData?.address || {},
        createdAt: isFirstTime ? new Date() : userDoc.data()?.createdAt?.toDate() || new Date(),
        lastLoginAt: new Date(),
        isFirstTimeUser: isFirstTime,
        preferences: {
          language: 'en',
          notifications: true,
          ...(userDoc.data()?.preferences || {}),
        },
      };

      await userRef.set(userData, { merge: true });
      
      return userData;
    } catch (error) {
      console.error('Error creating/updating user profile:', error);
      throw new Error('Failed to save user profile');
    }
  }

  /**
   * Get user profile from Firestore or local storage
   */
  getUserProfile(): UserProfile | null {
    try {
      if (MOCK_MODE) {
        const profileData = storage.getString(MOCK_USER_PROFILE_KEY);
        if (profileData) {
          const profile = JSON.parse(profileData);
          // Convert date strings back to Date objects
          return {
            ...profile,
            createdAt: new Date(profile.createdAt),
            lastLoginAt: new Date(profile.lastLoginAt),
          };
        }
        return null;
      }

      // For real Firebase, this would be async
      // You'd typically fetch this during app initialization
      return null;
    } catch (error) {
      console.error('Error getting user profile:', error);
      return null;
    }
  }

  /**
   * Get user profile from Firestore (async version for real Firebase)
   */
  async getUserProfileAsync(uid: string): Promise<UserProfile | null> {
    try {
      if (MOCK_MODE) {
        return this.getUserProfile();
      }

      const userDoc = await firestore().collection('users').doc(uid).get();
      
      if (!userDoc.exists) {
        return null;
      }

      const data = userDoc.data();
      return {
        uid: userDoc.id,
        phoneNumber: data?.phoneNumber || '',
        name: data?.name || '',
        email: data?.email || '',
        address: data?.address || {},
        createdAt: data?.createdAt?.toDate() || new Date(),
        lastLoginAt: data?.lastLoginAt?.toDate() || new Date(),
        isFirstTimeUser: false,
        preferences: data?.preferences || {},
      };
    } catch (error) {
      console.error('Error fetching user profile:', error);
      return null;
    }
  }

  /**
   * Update user profile details
   */
  async updateUserDetails(
    uid: string,
    updates: {
      name?: string;
      email?: string;
      address?: UserAddress;
      preferences?: UserProfile['preferences'];
    }
  ): Promise<void> {
    try {
      if (MOCK_MODE) {
        const currentProfile = this.getUserProfile();
        if (currentProfile) {
          const updatedProfile: UserProfile = {
            ...currentProfile,
            name: updates.name ?? currentProfile.name,
            email: updates.email ?? currentProfile.email,
            address: updates.address ? {
              ...currentProfile.address,
              ...updates.address,
            } : currentProfile.address,
            preferences: {
              ...currentProfile.preferences,
              ...updates.preferences,
            },
          };
          storage.set(MOCK_USER_PROFILE_KEY, JSON.stringify(updatedProfile));
          console.log('🔧 MOCK MODE: User profile updated', updatedProfile);
        }
        return;
      }

      const userRef = firestore().collection('users').doc(uid);
      await userRef.update({
        ...updates,
        lastLoginAt: new Date(),
      });
    } catch (error) {
      console.error('Error updating user details:', error);
      throw new Error('Failed to update user profile');
    }
  }

  /**
   * Check if user has completed profile setup
   */
  isProfileComplete(profile: UserProfile | null): boolean {
    if (!profile) return false;
    return !!(profile.name && profile.name.trim().length > 0);
  }

  /**
   * Clear user profile (for sign out)
   */
  clearUserProfile(): void {
    if (MOCK_MODE) {
      storage.delete(MOCK_USER_PROFILE_KEY);
      console.log('🔧 MOCK MODE: User profile cleared');
    }
  }

  /**
   * Check if this is user's first time logging in
   */
  async checkFirstTimeUser(uid: string): Promise<boolean> {
    try {
      if (MOCK_MODE) {
        const profile = this.getUserProfile();
        return profile?.isFirstTimeUser ?? true;
      }

      const userDoc = await firestore().collection('users').doc(uid).get();
      return !userDoc.exists;
    } catch (error) {
      console.error('Error checking first time user:', error);
      return true; // Assume first time on error
    }
  }
}

// Export singleton instance
export const userService = new UserService();
