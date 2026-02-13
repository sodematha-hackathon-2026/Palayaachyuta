/**
 * Payment Service
 * API service for Razorpay payment integration
 */

import { apiClient } from './client';
import { ENDPOINTS } from './config';
import type {
  ApiResponse,
  PaymentOrderRequest,
  PaymentOrderResponse,
  PaymentVerifyRequest,
  PaymentVerifyResponse,
} from './types';

export interface PaymentStatus {
  orderId: string;
  paymentId?: string;
  status: 'created' | 'attempted' | 'paid' | 'failed' | 'refunded';
  amount: number;
  currency: string;
  createdAt: string;
}

export const paymentService = {
  /**
   * Create a payment order (Razorpay)
   */
  createOrder: async (request: PaymentOrderRequest): Promise<PaymentOrderResponse> => {
    const response = await apiClient.post<ApiResponse<PaymentOrderResponse>>(
      ENDPOINTS.payments.createOrder,
      request
    );
    return response.data;
  },

  /**
   * Verify payment after Razorpay callback
   */
  verifyPayment: async (request: PaymentVerifyRequest): Promise<PaymentVerifyResponse> => {
    const response = await apiClient.post<ApiResponse<PaymentVerifyResponse>>(
      ENDPOINTS.payments.verify,
      request
    );
    return response.data;
  },

  /**
   * Get payment status
   */
  getStatus: async (orderId: string): Promise<PaymentStatus> => {
    const response = await apiClient.get<ApiResponse<PaymentStatus>>(
      ENDPOINTS.payments.status(orderId)
    );
    return response.data;
  },

  /**
   * Request refund for a payment
   */
  requestRefund: async (
    paymentId: string,
    reason?: string
  ): Promise<{ refundId: string; status: string }> => {
    const response = await apiClient.post<
      ApiResponse<{ refundId: string; status: string }>
    >(`${ENDPOINTS.payments.verify}/refund`, {
      paymentId,
      reason,
    });
    return response.data;
  },
};

export default paymentService;
