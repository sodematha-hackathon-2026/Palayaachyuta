/**
 * Panchanga Service
 * API service for Hindu calendar (panchanga) data
 */

import { apiClient } from './client';
import { ENDPOINTS } from './config';
import type { ApiResponse, PanchangaDTO } from './types';

export const panchangaService = {
  /**
   * Get today's panchanga
   */
  getToday: async (): Promise<PanchangaDTO> => {
    const response = await apiClient.get<ApiResponse<PanchangaDTO>>(
      ENDPOINTS.panchanga.today,
      false
    );
    return response.data;
  },

  /**
   * Get panchanga for a specific date
   * @param date - Date in YYYY-MM-DD format
   */
  getByDate: async (date: string): Promise<PanchangaDTO> => {
    const response = await apiClient.get<ApiResponse<PanchangaDTO>>(
      ENDPOINTS.panchanga.byDate(date),
      false
    );
    return response.data;
  },

  /**
   * Get panchanga for an entire month
   * @param year - Year (e.g., 2024)
   * @param month - Month (1-12)
   */
  getMonth: async (year: number, month: number): Promise<PanchangaDTO[]> => {
    const response = await apiClient.get<ApiResponse<PanchangaDTO[]>>(
      ENDPOINTS.panchanga.month(year, month),
      false
    );
    return response.data;
  },

  /**
   * Get upcoming festivals
   * @param days - Number of days to look ahead (default: 30)
   */
  getUpcomingFestivals: async (days = 30): Promise<PanchangaDTO[]> => {
    const response = await apiClient.get<ApiResponse<PanchangaDTO[]>>(
      `${ENDPOINTS.panchanga.today}/festivals?days=${days}`,
      false
    );
    return response.data;
  },
};

export default panchangaService;
