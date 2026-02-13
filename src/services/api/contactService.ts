/**
 * Contact Service
 * API service for contact information and inquiries
 */

import { apiClient } from './client';
import { ENDPOINTS } from './config';
import type { ApiResponse, ContactInfoDTO, ContactSubmitRequest } from './types';

export const contactService = {
  /**
   * Get contact information
   */
  getInfo: async (): Promise<ContactInfoDTO> => {
    const response = await apiClient.get<ApiResponse<ContactInfoDTO>>(
      ENDPOINTS.contact.info,
      false
    );
    return response.data;
  },

  /**
   * Submit a contact inquiry
   */
  submitInquiry: async (request: ContactSubmitRequest): Promise<{ ticketId: string }> => {
    const response = await apiClient.post<ApiResponse<{ ticketId: string }>>(
      ENDPOINTS.contact.submit,
      request,
      false
    );
    return response.data;
  },
};

export default contactService;
