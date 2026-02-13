/**
 * Artifact Service
 * API service for artifacts (photos, audio, videos, documents)
 */

import { apiClient } from './client';
import { ENDPOINTS } from './config';
import type { ApiResponse, PageResponse, ArtifactDTO } from './types';

export type ArtifactCategory = 'PHOTO' | 'AUDIO' | 'VIDEO' | 'DOCUMENT' | 'SCULPTURE' | 'PAINTING';

export interface ArtifactFilters {
  category?: ArtifactCategory;
  language?: 'EN' | 'KN' | 'TU';
  page?: number;
  size?: number;
}

export const artifactService = {
  /**
   * Get paginated list of artifacts
   */
  getAll: async (filters?: ArtifactFilters): Promise<PageResponse<ArtifactDTO>> => {
    const params = new URLSearchParams();
    if (filters?.page !== undefined) params.append('page', String(filters.page));
    if (filters?.size !== undefined) params.append('size', String(filters.size));
    if (filters?.language) params.append('language', filters.language);

    const queryString = params.toString();
    const endpoint = `${ENDPOINTS.artifacts.list}${queryString ? `?${queryString}` : ''}`;
    
    const response = await apiClient.get<ApiResponse<PageResponse<ArtifactDTO>>>(endpoint, false);
    return response.data;
  },

  /**
   * Get artifact by ID
   */
  getById: async (id: number): Promise<ArtifactDTO> => {
    const response = await apiClient.get<ApiResponse<ArtifactDTO>>(
      ENDPOINTS.artifacts.detail(id),
      false
    );
    return response.data;
  },

  /**
   * Get artifacts by category
   */
  getByCategory: async (
    category: ArtifactCategory,
    page = 0,
    size = 20
  ): Promise<PageResponse<ArtifactDTO>> => {
    const endpoint = `${ENDPOINTS.artifacts.byCategory(category)}?page=${page}&size=${size}`;
    const response = await apiClient.get<ApiResponse<PageResponse<ArtifactDTO>>>(endpoint, false);
    return response.data;
  },

  /**
   * Increment view count for an artifact
   */
  incrementView: async (id: number): Promise<void> => {
    await apiClient.post<void>(ENDPOINTS.artifacts.incrementView(id), null, false);
  },
};

export default artifactService;
