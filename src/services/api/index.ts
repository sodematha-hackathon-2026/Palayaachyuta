/**
 * API Services Index
 * Central export point for all API services
 */

// Core exports
export { apiClient, ApiError } from './client';
export type { ApiResponse, PaginatedResponse } from './client';
export { API_CONFIG, ENDPOINTS } from './config';

// Service exports
export { default as artifactService } from './artifactService';
export { default as branchService } from './branchService';
export { default as contactService } from './contactService';
export { default as donationService } from './donationService';
export { default as galleryService } from './galleryService';
export { default as guruService } from './guruService';
export { default as healthService } from './healthService';
export { default as historyService } from './historyService';
export { default as newsService } from './newsService';
export { default as notificationService } from './notificationService';
export { default as panchangaService } from './panchangaService';
export { default as paymentService } from './paymentService';
export { default as quizService } from './quizService';
export { default as roomBookingService } from './roomBookingService';
export { default as sectionsService } from './sectionsService';
export { default as sevaService } from './sevaService';
export { default as stotraApiService } from './stotraApiService';
export { default as userProfileService } from './userProfileService';

// Named exports for direct import
export { artifactService } from './artifactService';
export { branchService } from './branchService';
export { contactService } from './contactService';
export { donationService } from './donationService';
export { galleryService } from './galleryService';
export { guruService } from './guruService';
export { healthService } from './healthService';
export { historyService } from './historyService';
export { newsService } from './newsService';
export { notificationService } from './notificationService';
export { panchangaService } from './panchangaService';
export { paymentService } from './paymentService';
export { quizService } from './quizService';
export { roomBookingService } from './roomBookingService';
export { sectionsService } from './sectionsService';
export { sevaService } from './sevaService';
export { stotraApiService } from './stotraApiService';
export { userProfileService } from './userProfileService';

// Type exports
export type {
  // Base types
  ApiResponse as ApiResponseType,
  PageResponse,
  
  // Entity types
  AppSectionDTO,
  ArtifactDTO,
  PanchangaDTO,
  UserProfileDTO,
  UserProfileRequest,
  RoomBookingDTO,
  RoomBookingRequest,
  SevaBookingDTO,
  SevaBookingRequest,
  SevaDTO,
  NotificationDTO,
  NotificationSettings,
  AnnouncementDTO,
  GalleryAlbumDTO,
  GalleryPhotoDTO,
  GuruDTO,
  BranchDTO,
  HistoryDTO,
  QuizDTO,
  QuizQuestionDTO,
  QuizSubmitRequest,
  QuizResultDTO,
  DonationCategoryDTO,
  DonationRequest,
  DonationDTO,
  PaymentOrderRequest,
  PaymentOrderResponse,
  PaymentVerifyRequest,
  PaymentVerifyResponse,
  CompleteSevaPaymentRequest,
  PaymentVerifyResponse,
  ContactInfoDTO,
  ContactSubmitRequest,
} from './types';

// Additional service-specific types
export type { ArtifactCategory, ArtifactFilters } from './artifactService';
export type { RoomDTO, RoomAvailability } from './roomBookingService';
export type { QuizLeaderboardEntry } from './quizService';
export type { PaymentStatus } from './paymentService';
export type { NearbyBranchesRequest } from './branchService';
export type { StotraDTO, StotraSearchParams } from './stotraApiService';
export type { HealthStatus } from './healthService';
