/**
 * Guru Service
 * API service for guru details and parampare (lineage)
 */

import { apiClient } from './client';
import { ENDPOINTS } from './config';
import type { ApiResponse, GuruDTO } from './types';

export const guruService = {
  /**
   * Get all gurus in the parampare
   */
  getAll: async (): Promise<GuruDTO[]> => {
    const response = await apiClient.get<ApiResponse<GuruDTO[]>>(
      ENDPOINTS.guru.list,
      false
    );
    return response.data;
  },

  /**
   * Get guru details by ID
   */
  getById: async (id: number): Promise<GuruDTO> => {
    const response = await apiClient.get<ApiResponse<GuruDTO>>(
      ENDPOINTS.guru.detail(id),
      false
    );
    return response.data;
  },

  /**
   * Get current peetadhipathi (head)
   */
  getCurrent: async (): Promise<GuruDTO> => {
    const response = await apiClient.get<ApiResponse<GuruDTO>>(
      ENDPOINTS.guru.current,
      false
    );
    return response.data;
  },
};

export default guruService;
