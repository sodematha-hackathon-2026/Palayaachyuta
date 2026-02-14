/**
 * API Configuration
 * Centralized configuration for backend API connection
 */

import { Platform } from 'react-native';

// Backend server URLs
const DEV_API_URL = Platform.select({
  android: 'http://10.0.2.2:8080', // Android emulator localhost
  ios: 'http://localhost:8080',
  default: 'http://localhost:8080',
});

const PROD_API_URL = 'https://api.sodematha.org'; // Production URL

// Determine environment
const isDevelopment = __DEV__;

export const API_CONFIG = {
  baseURL: isDevelopment ? DEV_API_URL : PROD_API_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
};

// API Endpoints
export const ENDPOINTS = {
  // Public endpoints
  health: '/api/public/health',
  sections: '/api/public/sections',

  // Auth endpoints
  auth: {
    login: '/api/auth/login',
    register: '/api/auth/register',
    refreshToken: '/api/auth/refresh',
    logout: '/api/auth/logout',
  },

  // Artifacts
  artifacts: {
    list: '/api/artifacts',
    detail: (id: number) => `/api/artifacts/${id}`,
    byCategory: (category: string) => `/api/artifacts/category/${category}`,
    incrementView: (id: number) => `/api/artifacts/${id}/view`,
  },

  // Gallery
  gallery: {
    albums: '/api/gallery/albums',
    albumDetail: (id: number) => `/api/gallery/albums/${id}`,
    photos: (albumId: number) => `/api/gallery/albums/${albumId}/photos`,
  },

  // Guru Details (Parampare)
  guru: {
    list: '/api/guru-details',
    detail: (id: number) => `/api/guru-details/${id}`,
    current: '/api/guru-details/current',
  },

  // History
  history: {
    list: '/api/history',
    detail: (id: number) => `/api/history/${id}`,
    byCategory: (category: string) => `/api/history/category/${category}`,
  },

  // Panchanga
  panchanga: {
    today: '/api/panchanga/today',
    byDate: (date: string) => `/api/panchanga/${date}`,
    month: (year: number, month: number) => `/api/panchanga/month/${year}/${month}`,
  },

  // Stotras
  stotras: {
    list: '/api/stotras',
    detail: (id: string) => `/api/stotras/${id}`,
    byCategory: (category: string) => `/api/stotras/category/${category}`,
    bySubcategory: (subcategory: string) => `/api/stotras/subcategory/${subcategory}`,
    featured: '/api/stotras/featured',
    search: '/api/stotras/search',
    sync: '/api/stotras/sync',
    categories: '/api/stotras/categories',
    subcategories: '/api/stotras/subcategories',
    play: (id: string) => `/api/stotras/${id}/play`,
    download: (id: string) => `/api/stotras/${id}/download`,
  },

  // News & Announcements
  news: {
    list: '/api/news',
    detail: (id: number) => `/api/news/${id}`,
    latest: '/api/news/latest',
  },

  // Branch Directory
  branches: {
    list: '/api/branches',
    detail: (id: number) => `/api/branches/${id}`,
    nearby: '/api/branches/nearby',
  },

  // Contact Us
  contact: {
    info: '/api/contact',
    submit: '/api/contact/submit',
  },

  // Room Booking
  roomBooking: {
    rooms: '/api/rooms',
    roomDetail: (id: number) => `/api/rooms/${id}`,
    availability: (roomId: number, date: string) => `/api/rooms/${roomId}/availability/${date}`,
    book: '/api/room-bookings',
    myBookings: '/api/room-bookings/my',
    bookingDetail: (id: number) => `/api/room-bookings/${id}`,
    cancel: (id: number) => `/api/room-bookings/${id}/cancel`,
  },

  // Sevas
  sevas: {
    list: '/api/sevas',
    detail: (id: number) => `/api/sevas/${id}`,
    byCategory: (category: string) => `/api/sevas/category/${category}`,
    book: '/api/bookings/sevas',
    myBookings: '/api/bookings/sevas/my-bookings',
    bookingDetail: (bookingId: string) => `/api/bookings/sevas/${bookingId}`,
    completePayment: (bookingId: string) => `/api/bookings/sevas/${bookingId}/complete-payment`,
    cancelBooking: (bookingId: string) => `/api/bookings/sevas/${bookingId}/cancel`,
  },

  // Devotee Registration
  devotee: {
    register: '/api/devotees/register',
    profile: '/api/devotees/profile',
    updateProfile: '/api/devotees/profile',
  },

  // User Profile
  user: {
    profile: '/api/users/profile',
    updateProfile: '/api/users/profile',
    preferences: '/api/users/preferences',
  },

  // Notifications
  notifications: {
    list: '/api/notifications',
    markRead: (id: number) => `/api/notifications/${id}/read`,
    markAllRead: '/api/notifications/read-all',
    settings: '/api/notifications/settings',
    registerToken: '/api/notifications/register-token',
  },

  // Youth Quiz
  quiz: {
    list: '/api/quiz',
    detail: (id: number) => `/api/quiz/${id}`,
    submit: (id: number) => `/api/quiz/${id}/submit`,
    leaderboard: '/api/quiz/leaderboard',
    myResults: '/api/quiz/my-results',
  },

  // Donations
  donations: {
    categories: '/api/donations/categories',
    donate: '/api/donations',
    myDonations: '/api/donations/my',
    receipt: (id: number) => `/api/donations/${id}/receipt`,
  },

  // Payments
  payments: {
    createOrder: '/api/payments/create-order',
    verify: '/api/payments/verify',
    status: (orderId: string) => `/api/payments/status/${orderId}`,
  },
};
