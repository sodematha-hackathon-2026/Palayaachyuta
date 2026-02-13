/**
 * App Sections Service
 * API service for managing app sections/features
 */

import { apiClient } from './client';
import { ENDPOINTS } from './config';
import type { ApiResponse, AppSectionDTO } from './types';

export const sectionsService = {
  /**
   * Get all enabled app sections
   */
  getAll: async (): Promise<AppSectionDTO[]> => {
    const response = await apiClient.get<ApiResponse<AppSectionDTO[]>>(
      ENDPOINTS.sections,
      false
    );
    return response.data;
  },

  /**
   * Get section by key
   */
  getByKey: async (sectionKey: string): Promise<AppSectionDTO | null> => {
    const sections = await sectionsService.getAll();
    return sections.find(s => s.sectionKey === sectionKey) || null;
  },

  /**
   * Check if a section is enabled
   */
  isEnabled: async (sectionKey: string): Promise<boolean> => {
    const section = await sectionsService.getByKey(sectionKey);
    return section?.isEnabled ?? false;
  },
};

export default sectionsService;
