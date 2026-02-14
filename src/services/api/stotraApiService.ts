/**
 * Stotra API Service
 * API service for stotras (hymns/prayers) - backend API version
 * Communicates with Spring Boot backend
 */

import { apiClient } from './client';
import { ENDPOINTS } from './config';
import type { Stotra, StotraVerse } from '@/types';

// DTO matching backend StotraDTO structure
export interface StotraApiDTO {
  id: string; // stotraId for mobile compatibility
  title: string;
  titleKannada?: string;
  titleSanskrit?: string;
  author?: string;
  category: 'stotra' | 'song';
  subcategory?: string;
  duration?: string; // MM:SS format
  audioUrl?: string;
  source?: string;
  audioSource?: 'bundled' | 'cloud';
  isDownloaded?: boolean;
  featured?: boolean;
  description?: string;
  benefits?: string;
  verses: StotraVerseDTO[];
  playCount?: number;
  downloadCount?: number;
  updatedAt?: string;
}

export interface StotraVerseDTO {
  number: number;
  kannada: string;
  english: string;
  sanskrit: string;
  startTime?: number;
  endTime?: number;
}

// Convert API DTO to app's Stotra type
function mapDtoToStotra(dto: StotraApiDTO): Stotra {
  return {
    id: dto.id,
    title: dto.title,
    titleKannada: dto.titleKannada || dto.title,
    titleSanskrit: dto.titleSanskrit || '',
    author: dto.author || '',
    category: dto.category,
    subcategory: dto.subcategory,
    duration: dto.duration || '00:00',
    audioUrl: dto.audioUrl || '',
    source: 'local' as const,
    audioSource: dto.audioSource || 'bundled',
    isDownloaded: dto.isDownloaded || dto.source === 'local',
    featured: dto.featured || false,
    description: dto.description,
    benefits: dto.benefits,
    verses: dto.verses?.map(v => ({
      number: v.number,
      kannada: v.kannada || '',
      english: v.english || '',
      sanskrit: v.sanskrit || '',
    })) || [],
  };
}

export const stotraApiService = {
  /**
   * Get all active stotras
   * GET /api/stotras
   */
  getAll: async (): Promise<Stotra[]> => {
    try {
      const response = await apiClient.get<StotraApiDTO[]>(
        ENDPOINTS.stotras.list,
        false
      );
      return (response || []).map(mapDtoToStotra);
    } catch (error) {
      console.error('Error fetching stotras:', error);
      return [];
    }
  },

  /**
   * Get stotra by ID
   * GET /api/stotras/{id}
   */
  getById: async (id: string): Promise<Stotra | null> => {
    try {
      const response = await apiClient.get<StotraApiDTO>(
        `${ENDPOINTS.stotras.list}/${id}`,
        false
      );
      return response ? mapDtoToStotra(response) : null;
    } catch (error) {
      console.error(`Error fetching stotra ${id}:`, error);
      return null;
    }
  },

  /**
   * Get stotras by category
   * GET /api/stotras/category/{category}
   */
  getByCategory: async (category: 'stotra' | 'song'): Promise<Stotra[]> => {
    try {
      const response = await apiClient.get<StotraApiDTO[]>(
        ENDPOINTS.stotras.byCategory(category),
        false
      );
      return (response || []).map(mapDtoToStotra);
    } catch (error) {
      console.error(`Error fetching stotras by category ${category}:`, error);
      return [];
    }
  },

  /**
   * Get stotras by subcategory
   * GET /api/stotras/subcategory/{subcategory}
   */
  getBySubcategory: async (subcategory: string): Promise<Stotra[]> => {
    try {
      const response = await apiClient.get<StotraApiDTO[]>(
        `${ENDPOINTS.stotras.list}/subcategory/${encodeURIComponent(subcategory)}`,
        false
      );
      return (response || []).map(mapDtoToStotra);
    } catch (error) {
      console.error(`Error fetching stotras by subcategory ${subcategory}:`, error);
      return [];
    }
  },

  /**
   * Get featured stotras
   * GET /api/stotras/featured
   */
  getFeatured: async (): Promise<Stotra[]> => {
    try {
      const response = await apiClient.get<StotraApiDTO[]>(
        `${ENDPOINTS.stotras.list}/featured`,
        false
      );
      return (response || []).map(mapDtoToStotra);
    } catch (error) {
      console.error('Error fetching featured stotras:', error);
      return [];
    }
  },

  /**
   * Search stotras
   * GET /api/stotras/search?q={query}
   */
  search: async (query: string): Promise<Stotra[]> => {
    try {
      const response = await apiClient.get<StotraApiDTO[]>(
        `${ENDPOINTS.stotras.search}?q=${encodeURIComponent(query)}`,
        false
      );
      return (response || []).map(mapDtoToStotra);
    } catch (error) {
      console.error(`Error searching stotras for "${query}":`, error);
      return [];
    }
  },

  /**
   * Get stotras updated since timestamp (for sync)
   * GET /api/stotras/sync?since={timestamp}
   */
  getUpdatedSince: async (since: Date): Promise<Stotra[]> => {
    try {
      const timestamp = since.toISOString();
      const response = await apiClient.get<StotraApiDTO[]>(
        `${ENDPOINTS.stotras.list}/sync?since=${encodeURIComponent(timestamp)}`,
        false
      );
      return (response || []).map(mapDtoToStotra);
    } catch (error) {
      console.error('Error fetching updated stotras:', error);
      return [];
    }
  },

  /**
   * Get available categories
   * GET /api/stotras/categories
   */
  getCategories: async (): Promise<string[]> => {
    try {
      const response = await apiClient.get<string[]>(
        `${ENDPOINTS.stotras.list}/categories`,
        false
      );
      return response || [];
    } catch (error) {
      console.error('Error fetching categories:', error);
      return ['stotra', 'song'];
    }
  },

  /**
   * Get available subcategories
   * GET /api/stotras/subcategories
   */
  getSubcategories: async (): Promise<string[]> => {
    try {
      const response = await apiClient.get<string[]>(
        `${ENDPOINTS.stotras.list}/subcategories`,
        false
      );
      return response || [];
    } catch (error) {
      console.error('Error fetching subcategories:', error);
      return [];
    }
  },

  /**
   * Record play event
   * POST /api/stotras/{id}/play
   */
  recordPlay: async (stotraId: string): Promise<void> => {
    try {
      await apiClient.post(
        `${ENDPOINTS.stotras.list}/${stotraId}/play`,
        {},
        false
      );
    } catch (error) {
      console.error(`Error recording play for stotra ${stotraId}:`, error);
    }
  },

  /**
   * Record download event
   * POST /api/stotras/{id}/download
   */
  recordDownload: async (stotraId: string): Promise<void> => {
    try {
      await apiClient.post(
        `${ENDPOINTS.stotras.list}/${stotraId}/download`,
        {},
        false
      );
    } catch (error) {
      console.error(`Error recording download for stotra ${stotraId}:`, error);
    }
  },
};

export default stotraApiService;
