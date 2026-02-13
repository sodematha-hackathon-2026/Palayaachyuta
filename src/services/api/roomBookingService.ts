/**
 * Room Booking Service
 * API service for room reservations
 */

import { apiClient } from './client';
import { ENDPOINTS } from './config';
import type { ApiResponse, PageResponse, RoomBookingDTO, RoomBookingRequest } from './types';

export interface RoomDTO {
  id: number;
  roomType: 'STANDARD' | 'DELUXE' | 'SUITE';
  name: string;
  description?: string;
  pricePerNight: number;
  capacity: number;
  amenities?: string[];
  imageUrls?: string[];
  isAvailable: boolean;
}

export interface RoomAvailability {
  roomId: number;
  date: string;
  isAvailable: boolean;
  availableRooms: number;
}

export const roomBookingService = {
  /**
   * Get all room types
   */
  getRooms: async (): Promise<RoomDTO[]> => {
    const response = await apiClient.get<ApiResponse<RoomDTO[]>>(
      ENDPOINTS.roomBooking.rooms,
      false
    );
    return response.data;
  },

  /**
   * Get room details by ID
   */
  getRoomDetail: async (id: number): Promise<RoomDTO> => {
    const response = await apiClient.get<ApiResponse<RoomDTO>>(
      ENDPOINTS.roomBooking.roomDetail(id),
      false
    );
    return response.data;
  },

  /**
   * Check room availability for a date range
   */
  checkAvailability: async (
    roomId: number,
    checkInDate: string,
    checkOutDate: string
  ): Promise<RoomAvailability[]> => {
    const endpoint = `${ENDPOINTS.roomBooking.availability(roomId, checkInDate)}?checkOut=${checkOutDate}`;
    const response = await apiClient.get<ApiResponse<RoomAvailability[]>>(endpoint, false);
    return response.data;
  },

  /**
   * Create a room booking
   */
  createBooking: async (bookingData: RoomBookingRequest): Promise<RoomBookingDTO> => {
    const response = await apiClient.post<ApiResponse<RoomBookingDTO>>(
      ENDPOINTS.roomBooking.book,
      bookingData
    );
    return response.data;
  },

  /**
   * Get current user's bookings
   */
  getMyBookings: async (page = 0, size = 10): Promise<PageResponse<RoomBookingDTO>> => {
    const response = await apiClient.get<ApiResponse<PageResponse<RoomBookingDTO>>>(
      `${ENDPOINTS.roomBooking.myBookings}?page=${page}&size=${size}`
    );
    return response.data;
  },

  /**
   * Get booking details
   */
  getBookingDetail: async (id: number): Promise<RoomBookingDTO> => {
    const response = await apiClient.get<ApiResponse<RoomBookingDTO>>(
      ENDPOINTS.roomBooking.bookingDetail(id)
    );
    return response.data;
  },

  /**
   * Cancel a booking
   */
  cancelBooking: async (id: number, reason?: string): Promise<RoomBookingDTO> => {
    const response = await apiClient.post<ApiResponse<RoomBookingDTO>>(
      ENDPOINTS.roomBooking.cancel(id),
      { reason }
    );
    return response.data;
  },
};

export default roomBookingService;
