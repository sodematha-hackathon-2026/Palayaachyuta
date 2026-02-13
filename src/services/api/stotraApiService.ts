/**
 * Stotra API Service
 * API service for stotras (hymns/prayers) - backend API version
 */

import { apiClient } from './client';
import { ENDPOINTS } from './config';
import type { ApiResponse, PageResponse } from './types';

export interface StotraDTO {
  id: number;
  title: string;
  titleKannada?: string;
  titleSanskrit?: string;
  content: string;
  contentKannada?: string;
  author?: string;
  deity?: string;
  category: 'stotra' | 'song' | 'bhajan' | 'shloka';
  subcategory?: string;
  audioUrl?: string;
  duration?: number; // in seconds
  isFeatured: boolean;
  viewCount: number;
  createdAt: string;
}

export interface StotraSearchParams {
  query?: string;
  category?: string;
  deity?: string;
  page?: number;
  size?: number;
}

export const stotraApiService = {
  /**
   * Get all stotras (paginated)
   */
  getAll: async (page = 0, size = 20): Promise<PageResponse<StotraDTO>> => {
    const response = await apiClient.get<ApiResponse<PageResponse<StotraDTO>>>(
      `${ENDPOINTS.stotras.list}?page=${page}&size=${size}`,
      false
    );
    return response.data;
  },

  /**
   * Get stotra by ID
   */
  getById: async (id: number): Promise<StotraDTO> => {
    const response = await apiClient.get<ApiResponse<StotraDTO>>(
      ENDPOINTS.stotras.detail(id),
      false
    );
    return response.data;
  },

  /**
   * Get stotras by category
   */
  getByCategory: async (
    category: string,
    page = 0,
    size = 20
  ): Promise<PageResponse<StotraDTO>> => {
    const response = await apiClient.get<ApiResponse<PageResponse<StotraDTO>>>(
      `${ENDPOINTS.stotras.byCategory(category)}?page=${page}&size=${size}`,
      false
    );
    return response.data;
  },

  /**
   * Get stotras by deity
   */
  getByDeity: async (
    deity: string,
    page = 0,
    size = 20
  ): Promise<PageResponse<StotraDTO>> => {
    const response = await apiClient.get<ApiResponse<PageResponse<StotraDTO>>>(
      `${ENDPOINTS.stotras.byDeity(deity)}?page=${page}&size=${size}`,
      false
    );
    return response.data;
  },

  /**
   * Search stotras
   */
  search: async (params: StotraSearchParams): Promise<PageResponse<StotraDTO>> => {
    const queryParams = new URLSearchParams();
    if (params.query) queryParams.append('q', params.query);
    if (params.category) queryParams.append('category', params.category);
    if (params.deity) queryParams.append('deity', params.deity);
    if (params.page !== undefined) queryParams.append('page', String(params.page));
    if (params.size !== undefined) queryParams.append('size', String(params.size));

    const response = await apiClient.get<ApiResponse<PageResponse<StotraDTO>>>(
      `${ENDPOINTS.stotras.search}?${queryParams.toString()}`,
      false
    );
    return response.data;
  },

  /**
   * Get featured stotras
   */
  getFeatured: async (limit = 10): Promise<StotraDTO[]> => {
    const response = await apiClient.get<ApiResponse<StotraDTO[]>>(
      `${ENDPOINTS.stotras.list}/featured?limit=${limit}`,
      false
    );
    return response.data;
  },

  /**
   * Get available deities
   */
  getDeities: async (): Promise<string[]> => {
    const response = await apiClient.get<ApiResponse<string[]>>(
      `${ENDPOINTS.stotras.list}/deities`,
      false
    );
    return response.data;
  },

  /**
   * Get available categories
   */
  getCategories: async (): Promise<string[]> => {
    const response = await apiClient.get<ApiResponse<string[]>>(
      `${ENDPOINTS.stotras.list}/categories`,
      false
    );
    return response.data;
  },
};

export default stotraApiService;
