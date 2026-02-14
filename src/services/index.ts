/**
 * Services Index
 * Export all services for easy import
 */

// Firebase Auth
export { FirebaseAuthService } from './firebase';

// User Service
export { UserService, type UserProfile } from './userService';

// Booking Services
export { bookingService, type RoomBooking } from './bookingService';
export { sevaService, type SevaType, type SevaBooking, type CreateSevaBookingInput } from './sevaService';

// Content Services
export { newsService, type NewsItem, type CreateNewsInput } from './newsService';
export { stotraService } from './stotraService';
export { galleryService, type GalleryImage, type GalleryAlbum } from './galleryService';

// App Configuration
export { appSectionsService, type AppSection } from './appSectionsService';

// API Client
export { apiClient, type ApiResponse, type PaginatedResponse } from './api/client';
export { API_CONFIG, getBaseUrl, buildUrl } from './api/config';

// Download Manager
export { downloadManager } from './downloadManager';
