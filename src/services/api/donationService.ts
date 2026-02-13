/**
 * Donation Service
 * API service for temple donations
 */

import { apiClient } from './client';
import { ENDPOINTS } from './config';
import type {
  ApiResponse,
  PageResponse,
  DonationCategoryDTO,
  DonationRequest,
  DonationDTO,
} from './types';

export const donationService = {
  /**
   * Get donation categories
   */
  getCategories: async (): Promise<DonationCategoryDTO[]> => {
    const response = await apiClient.get<ApiResponse<DonationCategoryDTO[]>>(
      ENDPOINTS.donations.categories,
      false
    );
    return response.data;
  },

  /**
   * Create a donation
   */
  donate: async (request: DonationRequest): Promise<DonationDTO> => {
    const response = await apiClient.post<ApiResponse<DonationDTO>>(
      ENDPOINTS.donations.donate,
      request
    );
    return response.data;
  },

  /**
   * Get current user's donations
   */
  getMyDonations: async (page = 0, size = 20): Promise<PageResponse<DonationDTO>> => {
    const response = await apiClient.get<ApiResponse<PageResponse<DonationDTO>>>(
      `${ENDPOINTS.donations.myDonations}?page=${page}&size=${size}`
    );
    return response.data;
  },

  /**
   * Get donation receipt (PDF URL)
   */
  getReceipt: async (donationId: number): Promise<{ receiptUrl: string }> => {
    const response = await apiClient.get<ApiResponse<{ receiptUrl: string }>>(
      ENDPOINTS.donations.receipt(donationId)
    );
    return response.data;
  },
};

export default donationService;
