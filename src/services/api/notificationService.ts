/**
 * Notification Service
 * API service for push notifications and alerts
 */

import { apiClient } from './client';
import { ENDPOINTS } from './config';
import type { ApiResponse, PageResponse, NotificationDTO, NotificationSettings } from './types';

export const notificationService = {
  /**
   * Get user's notifications
   */
  getAll: async (page = 0, size = 20): Promise<PageResponse<NotificationDTO>> => {
    const response = await apiClient.get<ApiResponse<PageResponse<NotificationDTO>>>(
      `${ENDPOINTS.notifications.list}?page=${page}&size=${size}`
    );
    return response.data;
  },

  /**
   * Get unread notifications count
   */
  getUnreadCount: async (): Promise<number> => {
    const response = await apiClient.get<ApiResponse<{ count: number }>>(
      `${ENDPOINTS.notifications.list}/unread-count`
    );
    return response.data.count;
  },

  /**
   * Mark a notification as read
   */
  markAsRead: async (id: number): Promise<void> => {
    await apiClient.post<void>(ENDPOINTS.notifications.markRead(id));
  },

  /**
   * Mark all notifications as read
   */
  markAllAsRead: async (): Promise<void> => {
    await apiClient.post<void>(ENDPOINTS.notifications.markAllRead);
  },

  /**
   * Get notification settings
   */
  getSettings: async (): Promise<NotificationSettings> => {
    const response = await apiClient.get<ApiResponse<NotificationSettings>>(
      ENDPOINTS.notifications.settings
    );
    return response.data;
  },

  /**
   * Update notification settings
   */
  updateSettings: async (settings: Partial<NotificationSettings>): Promise<NotificationSettings> => {
    const response = await apiClient.put<ApiResponse<NotificationSettings>>(
      ENDPOINTS.notifications.settings,
      settings
    );
    return response.data;
  },

  /**
   * Register FCM token for push notifications
   */
  registerToken: async (token: string, platform: 'android' | 'ios'): Promise<void> => {
    await apiClient.post<void>(ENDPOINTS.notifications.registerToken, {
      token,
      platform,
    });
  },

  /**
   * Unregister FCM token
   */
  unregisterToken: async (token: string): Promise<void> => {
    await apiClient.delete<void>(`${ENDPOINTS.notifications.registerToken}?token=${token}`);
  },
};

export default notificationService;
