import { useState, useEffect, useCallback } from 'react';
import { Alert } from 'react-native';
import { useAuth } from '@/context/AuthContext';
import { userService, UserProfile, UserAddress } from '@/services/userService';

export interface AutoFillData {
  name: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
}

export interface UseUserProfileReturn {
  profile: UserProfile | null;
  isLoading: boolean;
  autoFillData: AutoFillData;
  hasProfileData: boolean;
  updateProfileWithPermission: (newData: Partial<AutoFillData>) => Promise<void>;
  refreshProfile: () => Promise<void>;
}

/**
 * Hook to manage user profile data with auto-fill functionality
 * Fetches user profile from Firebase and provides auto-fill data for forms
 */
export const useUserProfile = (): UseUserProfileReturn => {
  const { user, isAuthenticated } = useAuth();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch user profile on mount or when user changes
  const fetchProfile = useCallback(async () => {
    if (!isAuthenticated || !user?.uid) {
      setProfile(null);
      setIsLoading(false);
      return;
    }

    try {
      setIsLoading(true);
      const userProfile = await userService.getUserProfileAsync(user.uid);
      setProfile(userProfile);
    } catch (error) {
      console.error('Error fetching user profile:', error);
      setProfile(null);
    } finally {
      setIsLoading(false);
    }
  }, [user?.uid, isAuthenticated]);

  useEffect(() => {
    fetchProfile();
  }, [fetchProfile]);

  // Generate auto-fill data from profile
  const autoFillData: AutoFillData = {
    name: profile?.name || '',
    phone: profile?.phoneNumber || user?.phoneNumber || '',
    email: profile?.email || '',
    address: profile?.address?.address || '',
    city: profile?.address?.city || '',
    state: profile?.address?.state || '',
    pincode: profile?.address?.pincode || '',
  };

  const hasProfileData = !!(
    profile?.name || 
    profile?.email || 
    profile?.address?.address
  );

  /**
   * Update profile with user permission
   * Shows an alert asking if user wants to save the updated info to their profile
   */
  const updateProfileWithPermission = useCallback(async (newData: Partial<AutoFillData>): Promise<void> => {
    if (!isAuthenticated || !user?.uid) {
      return;
    }

    // Check what has changed
    const changes: string[] = [];
    if (newData.name && newData.name !== profile?.name) changes.push('Name');
    if (newData.phone && newData.phone !== profile?.phoneNumber) changes.push('Phone');
    if (newData.email && newData.email !== profile?.email) changes.push('Email');
    if (newData.address && newData.address !== profile?.address?.address) changes.push('Address');
    if (newData.city && newData.city !== profile?.address?.city) changes.push('City');
    if (newData.state && newData.state !== profile?.address?.state) changes.push('State');
    if (newData.pincode && newData.pincode !== profile?.address?.pincode) changes.push('Pincode');

    if (changes.length === 0) {
      return; // No changes detected
    }

    return new Promise((resolve) => {
      Alert.alert(
        'Update Profile',
        `Would you like to save the following updated information to your profile?\n\n${changes.join(', ')}`,
        [
          {
            text: 'No, Thanks',
            style: 'cancel',
            onPress: () => resolve(),
          },
          {
            text: 'Yes, Save',
            onPress: async () => {
              try {
                const updates: {
                  name?: string;
                  email?: string;
                  address?: UserAddress;
                } = {};

                if (newData.name && newData.name !== profile?.name) {
                  updates.name = newData.name;
                }
                if (newData.email && newData.email !== profile?.email) {
                  updates.email = newData.email;
                }

                // Handle address updates
                const addressUpdates: UserAddress = {};
                if (newData.address && newData.address !== profile?.address?.address) {
                  addressUpdates.address = newData.address;
                }
                if (newData.city && newData.city !== profile?.address?.city) {
                  addressUpdates.city = newData.city;
                }
                if (newData.state && newData.state !== profile?.address?.state) {
                  addressUpdates.state = newData.state;
                }
                if (newData.pincode && newData.pincode !== profile?.address?.pincode) {
                  addressUpdates.pincode = newData.pincode;
                }

                if (Object.keys(addressUpdates).length > 0) {
                  updates.address = {
                    ...profile?.address,
                    ...addressUpdates,
                  };
                }

                await userService.updateUserDetails(user.uid, updates);
                await fetchProfile(); // Refresh profile
                
                Alert.alert('Success', 'Your profile has been updated.');
              } catch (error) {
                console.error('Error updating profile:', error);
                Alert.alert('Error', 'Failed to update profile. Please try again.');
              }
              resolve();
            },
          },
        ]
      );
    });
  }, [user?.uid, isAuthenticated, profile, fetchProfile]);

  return {
    profile,
    isLoading,
    autoFillData,
    hasProfileData,
    updateProfileWithPermission,
    refreshProfile: fetchProfile,
  };
};

export default useUserProfile;
