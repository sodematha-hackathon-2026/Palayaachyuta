/**
 * History Service
 * API service for temple/matha history content
 */

import { apiClient } from './client';
import { ENDPOINTS } from './config';
import type { ApiResponse, PageResponse, HistoryDTO } from './types';

export const historyService = {
  /**
   * Get all history entries
   */
  getAll: async (page = 0, size = 20): Promise<PageResponse<HistoryDTO>> => {
    const response = await apiClient.get<ApiResponse<PageResponse<HistoryDTO>>>(
      `${ENDPOINTS.history.list}?page=${page}&size=${size}`,
      false
    );
    return response.data;
  },

  /**
   * Get history entry by ID
   */
  getById: async (id: number): Promise<HistoryDTO> => {
    const response = await apiClient.get<ApiResponse<HistoryDTO>>(
      ENDPOINTS.history.detail(id),
      false
    );
    return response.data;
  },

  /**
   * Get history entries by category
   */
  getByCategory: async (category: string): Promise<HistoryDTO[]> => {
    const response = await apiClient.get<ApiResponse<HistoryDTO[]>>(
      ENDPOINTS.history.byCategory(category),
      false
    );
    return response.data;
  },

  /**
   * Get available history categories
   */
  getCategories: async (): Promise<string[]> => {
    const response = await apiClient.get<ApiResponse<string[]>>(
      `${ENDPOINTS.history.list}/categories`,
      false
    );
    return response.data;
  },
};

export default historyService;
