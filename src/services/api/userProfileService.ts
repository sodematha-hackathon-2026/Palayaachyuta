/**
 * User Profile Service
 * API service for user profile management
 */

import { apiClient } from './client';
import { ENDPOINTS } from './config';
import type { ApiResponse, UserProfileDTO, UserProfileRequest } from './types';

export const userProfileService = {
  /**
   * Get current user's profile
   */
  getProfile: async (): Promise<UserProfileDTO> => {
    const response = await apiClient.get<ApiResponse<UserProfileDTO>>(
      ENDPOINTS.user.profile
    );
    return response.data;
  },

  /**
   * Update user profile
   */
  updateProfile: async (data: UserProfileRequest): Promise<UserProfileDTO> => {
    const response = await apiClient.put<ApiResponse<UserProfileDTO>>(
      ENDPOINTS.user.updateProfile,
      data
    );
    return response.data;
  },

  /**
   * Get user preferences
   */
  getPreferences: async (): Promise<Record<string, any>> => {
    const response = await apiClient.get<ApiResponse<Record<string, any>>>(
      ENDPOINTS.user.preferences
    );
    return response.data;
  },

  /**
   * Update user preferences
   */
  updatePreferences: async (preferences: Record<string, any>): Promise<void> => {
    await apiClient.put<void>(ENDPOINTS.user.preferences, preferences);
  },

  /**
   * Update profile photo
   */
  updateProfilePhoto: async (file: {
    uri: string;
    name: string;
    type: string;
  }): Promise<{ photoUrl: string }> => {
    const response = await apiClient.upload<ApiResponse<{ photoUrl: string }>>(
      `${ENDPOINTS.user.profile}/photo`,
      file
    );
    return response.data;
  },
};

export default userProfileService;
