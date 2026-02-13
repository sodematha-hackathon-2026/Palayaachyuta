/**
 * Seva Service
 * API service for temple sevas (religious services)
 */

import { apiClient } from './client';
import { ENDPOINTS } from './config';
import type { ApiResponse, PageResponse, SevaDTO, SevaBookingDTO, SevaBookingRequest, CompleteSevaPaymentRequest } from './types';

export const sevaService = {
  /**
   * Get all available sevas
   */
  getAll: async (): Promise<SevaDTO[]> => {
    const response = await apiClient.get<ApiResponse<SevaDTO[]>>(
      ENDPOINTS.sevas.list,
      false
    );
    return response.data;
  },

  /**
   * Get seva details
   */
  getById: async (id: number): Promise<SevaDTO> => {
    const response = await apiClient.get<ApiResponse<SevaDTO>>(
      ENDPOINTS.sevas.detail(id),
      false
    );
    return response.data;
  },

  /**
   * Get sevas by category
   */
  getByCategory: async (category: string): Promise<SevaDTO[]> => {
    const response = await apiClient.get<ApiResponse<SevaDTO[]>>(
      ENDPOINTS.sevas.byCategory(category),
      false
    );
    return response.data;
  },

  /**
   * Book a seva
   */
  bookSeva: async (bookingData: SevaBookingRequest): Promise<SevaBookingDTO> => {
    const response = await apiClient.post<ApiResponse<SevaBookingDTO>>(
      ENDPOINTS.sevas.book,
      bookingData
    );
    return response.data;
  },

  /**
   * Get current user's seva bookings
   */
  getMyBookings: async (page = 0, size = 10): Promise<PageResponse<SevaBookingDTO>> => {
    const response = await apiClient.get<ApiResponse<PageResponse<SevaBookingDTO>>>(
      `${ENDPOINTS.sevas.myBookings}?page=${page}&size=${size}`
    );
    return response.data;
  },

  /**
   * Get seva booking details
   */
  getBookingDetail: async (bookingId: string): Promise<SevaBookingDTO> => {
    const response = await apiClient.get<ApiResponse<SevaBookingDTO>>(
      ENDPOINTS.sevas.bookingDetail(bookingId)
    );
    return response.data;
  },

  /**
   * Complete payment - verifies Razorpay payment and triggers confirmation emails
   */
  completePayment: async (
    bookingId: string,
    paymentData: CompleteSevaPaymentRequest
  ): Promise<ApiResponse<SevaBookingDTO>> => {
    const response = await apiClient.post<ApiResponse<SevaBookingDTO>>(
      ENDPOINTS.sevas.completePayment(bookingId),
      paymentData
    );
    return response;
  },

  /**
   * Cancel seva booking
   */
  cancelBooking: async (bookingId: string, reason?: string): Promise<SevaBookingDTO> => {
    const response = await apiClient.patch<ApiResponse<SevaBookingDTO>>(
      ENDPOINTS.sevas.cancelBooking(bookingId),
      { reason }
    );
    return response.data;
  },
};

export default sevaService;
