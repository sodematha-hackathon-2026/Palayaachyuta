/**
 * Branch Service
 * API service for temple branches/matha locations
 */

import { apiClient } from './client';
import { ENDPOINTS } from './config';
import type { ApiResponse, PageResponse, BranchDTO } from './types';

export interface NearbyBranchesRequest {
  latitude: number;
  longitude: number;
  radiusKm?: number;
}

export const branchService = {
  /**
   * Get all branches
   */
  getAll: async (page = 0, size = 50): Promise<PageResponse<BranchDTO>> => {
    const response = await apiClient.get<ApiResponse<PageResponse<BranchDTO>>>(
      `${ENDPOINTS.branches.list}?page=${page}&size=${size}`,
      false
    );
    return response.data;
  },

  /**
   * Get branch details
   */
  getById: async (id: number): Promise<BranchDTO> => {
    const response = await apiClient.get<ApiResponse<BranchDTO>>(
      ENDPOINTS.branches.detail(id),
      false
    );
    return response.data;
  },

  /**
   * Get nearby branches based on user location
   */
  getNearby: async (request: NearbyBranchesRequest): Promise<BranchDTO[]> => {
    const { latitude, longitude, radiusKm = 50 } = request;
    const response = await apiClient.get<ApiResponse<BranchDTO[]>>(
      `${ENDPOINTS.branches.nearby}?lat=${latitude}&lng=${longitude}&radius=${radiusKm}`,
      false
    );
    return response.data;
  },

  /**
   * Search branches by name or city
   */
  search: async (query: string): Promise<BranchDTO[]> => {
    const response = await apiClient.get<ApiResponse<BranchDTO[]>>(
      `${ENDPOINTS.branches.list}/search?q=${encodeURIComponent(query)}`,
      false
    );
    return response.data;
  },

  /**
   * Get branches by state
   */
  getByState: async (state: string): Promise<BranchDTO[]> => {
    const response = await apiClient.get<ApiResponse<BranchDTO[]>>(
      `${ENDPOINTS.branches.list}/state/${encodeURIComponent(state)}`,
      false
    );
    return response.data;
  },
};

export default branchService;
