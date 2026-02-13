/**
 * API Types
 * TypeScript interfaces matching backend DTOs
 */

// Base API Response wrapper
export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data: T;
  timestamp: string;
}

// Paginated response
export interface PageResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
  first: boolean;
  last: boolean;
}

// App Section
export interface AppSectionDTO {
  id: number;
  sectionKey: string;
  sectionName: string;
  description?: string;
  isEnabled: boolean;
  displayOrder: number;
  iconName?: string;
  createdAt: string;
  updatedAt: string;
}

// Artifact
export interface ArtifactDTO {
  id: number;
  title: string;
  description?: string;
  category: 'PHOTO' | 'AUDIO' | 'VIDEO' | 'DOCUMENT' | 'SCULPTURE' | 'PAINTING';
  imageUrl?: string;
  audioUrl?: string;
  videoUrl?: string;
  language?: 'EN' | 'KN' | 'TU';
  tags?: string;
  viewCount: number;
  downloadCount: number;
  isActive: boolean;
  createdAt: string;
  updatedAt?: string;
}

// Panchanga
export interface PanchangaDTO {
  id: number;
  panchangaDate: string;
  tithi?: string;
  nakshatra?: string;
  yoga?: string;
  karana?: string;
  sunrise?: string;
  sunset?: string;
  moonrise?: string;
  moonset?: string;
  rahuKalaStart?: string;
  rahuKalaEnd?: string;
  festivalName?: string;
  festivalDescription?: string;
  isAuspiciousDay: boolean;
}

// User Profile
export interface UserProfileDTO {
  uid: string;
  email?: string;
  displayName?: string;
  phoneNumber?: string;
  photoUrl?: string;
  address?: string;
  city?: string;
  state?: string;
  country?: string;
  postalCode?: string;
  language?: 'en' | 'kn' | 'hi';
  notificationsEnabled: boolean;
  createdAt: string;
  updatedAt?: string;
  metadata?: Record<string, any>;
}

export interface UserProfileRequest {
  email?: string;
  displayName?: string;
  phoneNumber?: string;
  photoUrl?: string;
  address?: string;
  city?: string;
  state?: string;
  country?: string;
  postalCode?: string;
  language?: 'en' | 'kn' | 'hi';
  notificationsEnabled?: boolean;
}

// Room Booking
export interface RoomBookingDTO {
  bookingId: string;
  userUid: string;
  userName?: string;
  userEmail?: string;
  userPhone?: string;
  roomType: 'STANDARD' | 'DELUXE' | 'SUITE';
  numberOfRooms: number;
  numberOfGuests: number;
  checkInDate: string;
  checkOutDate: string;
  numberOfNights: number;
  totalAmount: number;
  paymentStatus: 'PENDING' | 'PAID' | 'FAILED' | 'REFUNDED';
  paymentId?: string;
  orderId?: string;
  status: 'PENDING' | 'CONFIRMED' | 'CANCELLED' | 'COMPLETED';
  cancellationReason?: string;
  specialRequests?: string;
  createdAt: string;
  updatedAt?: string;
  confirmedAt?: string;
  cancelledAt?: string;
}

export interface RoomBookingRequest {
  roomType: 'STANDARD' | 'DELUXE' | 'SUITE';
  numberOfRooms: number;
  numberOfGuests: number;
  checkInDate: string;
  checkOutDate: string;
  specialRequests?: string;
  userName?: string;
  userEmail?: string;
  userPhone?: string;
}

// Seva Booking
export interface SevaBookingDTO {
  bookingId: string;
  userUid: string;
  userName?: string;
  userEmail?: string;
  userPhone?: string;
  sevaId: number;
  sevaName: string;
  sevaDate: string;
  devoteeNames: string[];
  gotram?: string;
  nakshatram?: string;
  totalAmount: number;
  paymentStatus: 'PENDING' | 'PAID' | 'FAILED' | 'REFUNDED';
  paymentId?: string;
  orderId?: string;
  status: 'PENDING' | 'CONFIRMED' | 'CANCELLED' | 'COMPLETED';
  cancellationReason?: string;
  specialRequests?: string;
  createdAt: string;
  updatedAt?: string;
}

export interface SevaBookingRequest {
  sevaId: number;
  sevaDate: string;
  devoteeNames: string[];
  gotram?: string;
  nakshatram?: string;
  specialRequests?: string;
  userName?: string;
  userEmail?: string;
  userPhone?: string;
}

// Seva
export interface SevaDTO {
  id: number;
  name: string;
  description?: string;
  category: string;
  price: number;
  duration?: string;
  imageUrl?: string;
  isActive: boolean;
  displayOrder: number;
}

// Notification
export interface NotificationDTO {
  id: number;
  title: string;
  body: string;
  notificationType: 'BOOKING_CONFIRMATION' | 'PAYMENT_SUCCESS' | 'EVENT_REMINDER' | 'BROADCAST';
  referenceId?: string;
  imageUrl?: string;
  data?: string;
  isRead: boolean;
  createdAt: string;
  sentAt?: string;
}

export interface NotificationSettings {
  bookingUpdates: boolean;
  eventReminders: boolean;
  dailyPanchanga: boolean;
  promotions: boolean;
  announcements: boolean;
}

// News/Announcements
export interface AnnouncementDTO {
  id: number;
  title: string;
  content: string;
  imageUrl?: string;
  category: string;
  isPinned: boolean;
  publishedAt: string;
  expiresAt?: string;
  isActive: boolean;
}

// Gallery
export interface GalleryAlbumDTO {
  id: number;
  name: string;
  description?: string;
  coverImageUrl?: string;
  photoCount: number;
  createdAt: string;
}

export interface GalleryPhotoDTO {
  id: number;
  albumId: number;
  imageUrl: string;
  thumbnailUrl?: string;
  caption?: string;
  displayOrder: number;
  createdAt: string;
}

// Guru / Parampare
export interface GuruDTO {
  id: number;
  name: string;
  title?: string;
  description?: string;
  imageUrl?: string;
  periodFrom?: string;
  periodTo?: string;
  isCurrent: boolean;
  displayOrder: number;
}

// Branch Directory
export interface BranchDTO {
  id: number;
  name: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  contactPhone?: string;
  contactEmail?: string;
  latitude?: number;
  longitude?: number;
  timings?: string;
  isActive: boolean;
}

// History
export interface HistoryDTO {
  id: number;
  title: string;
  content: string;
  category: string;
  imageUrl?: string;
  displayOrder: number;
  createdAt: string;
}

// Quiz
export interface QuizDTO {
  id: number;
  title: string;
  description?: string;
  category: string;
  difficulty: 'EASY' | 'MEDIUM' | 'HARD';
  questionCount: number;
  timeLimit: number; // in minutes
  isActive: boolean;
  startDate?: string;
  endDate?: string;
}

export interface QuizQuestionDTO {
  id: number;
  quizId: number;
  question: string;
  options: string[];
  correctOptionIndex: number;
  explanation?: string;
  points: number;
}

export interface QuizSubmitRequest {
  answers: { questionId: number; selectedOption: number }[];
}

export interface QuizResultDTO {
  quizId: number;
  userId: string;
  score: number;
  totalPoints: number;
  timeTaken: number; // in seconds
  submittedAt: string;
}

// Donation
export interface DonationCategoryDTO {
  id: number;
  name: string;
  description?: string;
  minAmount: number;
  suggestedAmounts: number[];
  imageUrl?: string;
  isActive: boolean;
}

export interface DonationRequest {
  categoryId: number;
  amount: number;
  donorName: string;
  donorEmail?: string;
  donorPhone: string;
  donorPAN?: string;
  message?: string;
  isAnonymous: boolean;
}

export interface DonationDTO {
  id: number;
  categoryId: number;
  categoryName: string;
  amount: number;
  donorName: string;
  isAnonymous: boolean;
  paymentStatus: 'PENDING' | 'PAID' | 'FAILED';
  paymentId?: string;
  receiptNumber?: string;
  createdAt: string;
}

// Payment
export interface PaymentOrderRequest {
  amount: number;
  currency?: string;
  type: 'ROOM_BOOKING' | 'SEVA_BOOKING' | 'DONATION';
  referenceId: string;
  notes?: Record<string, string>;
}

export interface PaymentOrderResponse {
  orderId: string;
  amount: number;
  currency: string;
  status: string;
  receipt: string;
  razorpayKeyId: string;
}

export interface PaymentVerifyRequest {
  razorpayOrderId: string;
  razorpayPaymentId: string;
  razorpaySignature: string;
}

export interface PaymentVerifyResponse {
  verified: boolean;
  paymentId: string;
  orderId: string;
  status: string;
  message?: string;
}

export interface CompleteSevaPaymentRequest {
  razorpayOrderId: string;
  razorpayPaymentId: string;
  razorpaySignature: string;
}

// Contact
export interface ContactInfoDTO {
  address: string;
  phone: string[];
  email: string[];
  mapUrl?: string;
  socialLinks?: {
    facebook?: string;
    instagram?: string;
    youtube?: string;
    twitter?: string;
  };
}

export interface ContactSubmitRequest {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}
