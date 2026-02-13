/**
 * Health Check Service
 * API service for backend health/status checks
 */

import { apiClient } from './client';
import { ENDPOINTS } from './config';
import type { ApiResponse } from './types';

export interface HealthStatus {
  status: 'UP' | 'DOWN' | 'DEGRADED';
  version?: string;
  timestamp: string;
  components?: {
    database?: { status: string };
    cache?: { status: string };
    storage?: { status: string };
  };
}

export const healthService = {
  /**
   * Check backend health status
   */
  check: async (): Promise<HealthStatus> => {
    const response = await apiClient.get<ApiResponse<HealthStatus>>(
      ENDPOINTS.health,
      false
    );
    return response.data;
  },

  /**
   * Simple ping to check connectivity
   */
  ping: async (): Promise<boolean> => {
    try {
      await apiClient.get<any>(ENDPOINTS.health, false);
      return true;
    } catch {
      return false;
    }
  },
};

export default healthService;
