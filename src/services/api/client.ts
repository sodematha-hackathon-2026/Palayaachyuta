/**
 * API Client
 * Main HTTP client for backend communication
 */

import { API_CONFIG } from './config';
import auth from '@react-native-firebase/auth';

// Response types
interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  timestamp: string;
}

interface PaginatedResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
  first: boolean;
  last: boolean;
}

// Error types
export class ApiError extends Error {
  status: number;
  code?: string;
  data?: any;

  constructor(message: string, status: number, code?: string, data?: any) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
    this.data = data;
  }
}

// Get Firebase auth token
async function getAuthToken(): Promise<string | null> {
  try {
    const user = auth().currentUser;
    if (user) {
      const token = await user.getIdToken(true);
      return token;
    }
    return null;
  } catch (error) {
    console.error('Error getting auth token:', error);
    return null;
  }
}

// Build headers with optional auth
async function buildHeaders(includeAuth: boolean = true): Promise<HeadersInit> {
  const headers: HeadersInit = {
    ...API_CONFIG.headers,
  };

  if (includeAuth) {
    const token = await getAuthToken();
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
  }

  return headers;
}

// Parse response
async function parseResponse<T>(response: Response): Promise<T> {
  const contentType = response.headers.get('content-type');
  
  if (contentType?.includes('application/json')) {
    const data = await response.json();
    return data;
  }
  
  const text = await response.text();
  return text as unknown as T;
}

// Handle API errors
function handleError(response: Response, data: any): never {
  const message = data?.message || data?.error || `HTTP ${response.status}`;
  const code = data?.code;
  throw new ApiError(message, response.status, code, data);
}

// Main API request function
async function request<T>(
  endpoint: string,
  options: RequestInit = {},
  requiresAuth: boolean = true
): Promise<T> {
  const url = `${API_CONFIG.baseURL}${endpoint}`;
  const headers = await buildHeaders(requiresAuth);

  const config: RequestInit = {
    ...options,
    headers: {
      ...headers,
      ...(options.headers || {}),
    },
  };

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), API_CONFIG.timeout);

    const response = await fetch(url, {
      ...config,
      signal: controller.signal,
    });

    clearTimeout(timeout);

    const data = await parseResponse<T>(response);

    if (!response.ok) {
      handleError(response, data);
    }

    return data;
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }

    if (error instanceof Error) {
      if (error.name === 'AbortError') {
        throw new ApiError('Request timeout', 408, 'TIMEOUT');
      }
      throw new ApiError(error.message, 0, 'NETWORK_ERROR');
    }

    throw new ApiError('Unknown error occurred', 0, 'UNKNOWN');
  }
}

// HTTP method helpers
export const apiClient = {
  get: <T>(endpoint: string, requiresAuth = true) =>
    request<T>(endpoint, { method: 'GET' }, requiresAuth),

  post: <T>(endpoint: string, body?: any, requiresAuth = true) =>
    request<T>(
      endpoint,
      {
        method: 'POST',
        body: body ? JSON.stringify(body) : undefined,
      },
      requiresAuth
    ),

  put: <T>(endpoint: string, body?: any, requiresAuth = true) =>
    request<T>(
      endpoint,
      {
        method: 'PUT',
        body: body ? JSON.stringify(body) : undefined,
      },
      requiresAuth
    ),

  patch: <T>(endpoint: string, body?: any, requiresAuth = true) =>
    request<T>(
      endpoint,
      {
        method: 'PATCH',
        body: body ? JSON.stringify(body) : undefined,
      },
      requiresAuth
    ),

  delete: <T>(endpoint: string, requiresAuth = true) =>
    request<T>(endpoint, { method: 'DELETE' }, requiresAuth),

  // File upload
  upload: async <T>(
    endpoint: string,
    file: { uri: string; name: string; type: string },
    additionalData?: Record<string, string>,
    requiresAuth = true
  ): Promise<T> => {
    const formData = new FormData();
    
    formData.append('file', {
      uri: file.uri,
      name: file.name,
      type: file.type,
    } as any);

    if (additionalData) {
      Object.entries(additionalData).forEach(([key, value]) => {
        formData.append(key, value);
      });
    }

    const headers = await buildHeaders(requiresAuth);
    delete (headers as Record<string, string>)['Content-Type']; // Let fetch set multipart boundary

    return request<T>(
      endpoint,
      {
        method: 'POST',
        body: formData,
        headers,
      },
      false // Auth already included in headers
    );
  },
};

export type { ApiResponse, PaginatedResponse };
