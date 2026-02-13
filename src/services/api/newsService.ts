/**
 * News/Announcement Service
 * API service for temple news and announcements
 */

import { apiClient } from './client';
import { ENDPOINTS } from './config';
import type { ApiResponse, PageResponse, AnnouncementDTO } from './types';

export const newsService = {
  /**
   * Get all announcements
   */
  getAll: async (page = 0, size = 20): Promise<PageResponse<AnnouncementDTO>> => {
    const response = await apiClient.get<ApiResponse<PageResponse<AnnouncementDTO>>>(
      `${ENDPOINTS.news.list}?page=${page}&size=${size}`,
      false
    );
    return response.data;
  },

  /**
   * Get announcement details
   */
  getById: async (id: number): Promise<AnnouncementDTO> => {
    const response = await apiClient.get<ApiResponse<AnnouncementDTO>>(
      ENDPOINTS.news.detail(id),
      false
    );
    return response.data;
  },

  /**
   * Get latest announcements (pinned/important)
   */
  getLatest: async (limit = 5): Promise<AnnouncementDTO[]> => {
    const response = await apiClient.get<ApiResponse<AnnouncementDTO[]>>(
      `${ENDPOINTS.news.latest}?limit=${limit}`,
      false
    );
    return response.data;
  },

  /**
   * Get announcements by category
   */
  getByCategory: async (
    category: string,
    page = 0,
    size = 20
  ): Promise<PageResponse<AnnouncementDTO>> => {
    const response = await apiClient.get<ApiResponse<PageResponse<AnnouncementDTO>>>(
      `${ENDPOINTS.news.list}/category/${category}?page=${page}&size=${size}`,
      false
    );
    return response.data;
  },
};

export default newsService;
