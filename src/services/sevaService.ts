/**
 * Seva Service for Sode Matha
 * Handles seva bookings
 * 
 * HYBRID APPROACH:
 * 1. Try Spring Boot API first (seva types from PostgreSQL)
 * 2. Fall back to Firebase if API is down
 * 3. Bookings go through Spring Boot API which syncs to Firebase
 */

import firestore from '@react-native-firebase/firestore';
import { apiClient } from './api/client';
import { API_CONFIG } from './api/config';

export interface SevaType {
  id: string;
  name: string;
  nameKannada?: string;
  description: string;
  amount: number;
  price?: number; // Alias for amount
  duration?: string;
  isActive: boolean;
  isParyayaOnly?: boolean;
  category: 'daily' | 'special' | 'festival' | 'monthly';
  order: number;
  imageUrl?: string;
}

export interface SevaBooking {
  id: string;
  referenceNumber: string;
  userId: string;
  sevaTypeId: string;
  sevaTypeName: string;
  
  // Devotee details
  devoteeDetails: {
    name: string;
    email: string;
    phone: string;
    gotra?: string;
    nakshatra?: string;
  };
  
  // Booking details
  bookingDate: Date;
  amount: number;
  paymentStatus: 'pending' | 'paid' | 'failed' | 'refunded';
  paymentId?: string;
  
  // Status
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  
  // Additional
  specialRequests?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateSevaBookingInput {
  sevaTypeId: string;
  sevaTypeName: string;
  devoteeDetails: {
    name: string;
    email: string;
    phone: string;
    gotra?: string;
    nakshatra?: string;
  };
  bookingDate: Date;
  amount: number;
  specialRequests?: string;
}

class SevaService {
  private readonly sevaTypesCollection = 'sevaTypes';
  private readonly bookingsCollection = 'sevaBookings';

  /**
   * Generate booking reference number
   */
  private generateReferenceNumber(): string {
    const prefix = 'SMSC'; // Sode Matha Seva Center
    const timestamp = Date.now().toString(36).toUpperCase();
    const random = Math.random().toString(36).substring(2, 6).toUpperCase();
    return `${prefix}-${timestamp}-${random}`;
  }

  /**
   * Get all active seva types - tries Spring Boot API first
   */
  async getSevaTypes(): Promise<SevaType[]> {
    try {
      // Try Spring Boot API first
      try {
        const response = await apiClient.get<SevaType[]>(
          API_CONFIG.ENDPOINTS.SEVA_TYPES,
          undefined,
          false
        );
        
        if (response.success && response.data && Array.isArray(response.data)) {
          console.log('Seva types loaded from Spring Boot API');
          return response.data;
        }
      } catch (apiError: unknown) {
        // API unavailable - expected when backend is down
        console.log('Spring Boot API not available for seva types, falling back to Firebase', apiError instanceof Error ? apiError.message : '');
      }

      // Fallback: Firebase
      const snapshot = await firestore()
        .collection(this.sevaTypesCollection)
        .where('isActive', '==', true)
        .orderBy('order')
        .get();

      return snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
      })) as SevaType[];
    } catch (error) {
      console.error('Error fetching seva types:', error);
      return [];
    }
  }

  /**
   * Get seva types by category
   */
  async getSevaTypesByCategory(category: string): Promise<SevaType[]> {
    try {
      const snapshot = await firestore()
        .collection(this.sevaTypesCollection)
        .where('isActive', '==', true)
        .where('category', '==', category)
        .orderBy('order')
        .get();

      return snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
      })) as SevaType[];
    } catch (error) {
      console.error('Error fetching seva types by category:', error);
      return [];
    }
  }

  /**
   * Get seva type by ID
   */
  async getSevaTypeById(id: string): Promise<SevaType | null> {
    try {
      const doc = await firestore()
        .collection(this.sevaTypesCollection)
        .doc(id)
        .get();

      if (!doc.exists) {
        return null;
      }

      return {
        id: doc.id,
        ...doc.data(),
      } as SevaType;
    } catch (error) {
      console.error('Error fetching seva type:', error);
      return null;
    }
  }

  /**
   * Create seva booking
   */
  async createSevaBooking(
    input: CreateSevaBookingInput,
    userId: string
  ): Promise<SevaBooking | null> {
    try {
      const now = new Date();
      const referenceNumber = this.generateReferenceNumber();

      const bookingData: Omit<SevaBooking, 'id'> = {
        referenceNumber,
        userId,
        sevaTypeId: input.sevaTypeId,
        sevaTypeName: input.sevaTypeName,
        devoteeDetails: input.devoteeDetails,
        bookingDate: input.bookingDate,
        amount: input.amount,
        paymentStatus: 'pending',
        status: 'pending',
        specialRequests: input.specialRequests,
        createdAt: now,
        updatedAt: now,
      };

      const docRef = await firestore()
        .collection(this.bookingsCollection)
        .add(bookingData);

      // Send notification email to admin
      await this.notifyAdminNewBooking(bookingData);

      return {
        id: docRef.id,
        ...bookingData,
      };
    } catch (error) {
      console.error('Error creating seva booking:', error);
      return null;
    }
  }

  /**
   * Get user's seva bookings
   */
  async getUserSevaBookings(userId: string): Promise<SevaBooking[]> {
    try {
      const snapshot = await firestore()
        .collection(this.bookingsCollection)
        .where('userId', '==', userId)
        .orderBy('createdAt', 'desc')
        .get();

      return snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        bookingDate: doc.data().bookingDate?.toDate(),
        createdAt: doc.data().createdAt?.toDate(),
        updatedAt: doc.data().updatedAt?.toDate(),
      })) as SevaBooking[];
    } catch (error) {
      console.error('Error fetching user seva bookings:', error);
      return [];
    }
  }

  /**
   * Get booking by ID
   */
  async getSevaBookingById(id: string): Promise<SevaBooking | null> {
    try {
      const doc = await firestore()
        .collection(this.bookingsCollection)
        .doc(id)
        .get();

      if (!doc.exists) {
        return null;
      }

      const data = doc.data();
      return {
        id: doc.id,
        ...data,
        bookingDate: data?.bookingDate?.toDate(),
        createdAt: data?.createdAt?.toDate(),
        updatedAt: data?.updatedAt?.toDate(),
      } as SevaBooking;
    } catch (error) {
      console.error('Error fetching seva booking:', error);
      return null;
    }
  }

  /**
   * Update booking payment status
   */
  async updatePaymentStatus(
    bookingId: string,
    paymentStatus: 'paid' | 'failed' | 'refunded',
    paymentId?: string
  ): Promise<boolean> {
    try {
      const updateData: any = {
        paymentStatus,
        updatedAt: new Date(),
      };

      if (paymentId) {
        updateData.paymentId = paymentId;
      }

      if (paymentStatus === 'paid') {
        updateData.status = 'confirmed';
      }

      await firestore()
        .collection(this.bookingsCollection)
        .doc(bookingId)
        .update(updateData);

      return true;
    } catch (error) {
      console.error('Error updating payment status:', error);
      return false;
    }
  }

  /**
   * Cancel booking
   */
  async cancelBooking(bookingId: string): Promise<boolean> {
    try {
      await firestore()
        .collection(this.bookingsCollection)
        .doc(bookingId)
        .update({
          status: 'cancelled',
          updatedAt: new Date(),
        });

      return true;
    } catch (error) {
      console.error('Error cancelling booking:', error);
      return false;
    }
  }

  /**
   * Notify admin of new booking (via email queue)
   */
  private async notifyAdminNewBooking(booking: Omit<SevaBooking, 'id'>): Promise<void> {
    try {
      await firestore()
        .collection('emailQueue')
        .add({
          type: 'seva_booking',
          to: 'admin@sodematha.com',
          subject: `New Seva Booking - ${booking.referenceNumber}`,
          data: {
            referenceNumber: booking.referenceNumber,
            sevaName: booking.sevaTypeName,
            devoteeName: booking.devoteeDetails.name,
            bookingDate: booking.bookingDate,
            amount: booking.amount,
          },
          status: 'pending',
          createdAt: new Date(),
        });
    } catch (error) {
      console.error('Error queueing admin notification:', error);
    }
  }

  /**
   * Subscribe to user's bookings (real-time)
   */
  subscribeToUserBookings(
    userId: string,
    callback: (bookings: SevaBooking[]) => void
  ): () => void {
    return firestore()
      .collection(this.bookingsCollection)
      .where('userId', '==', userId)
      .orderBy('createdAt', 'desc')
      .onSnapshot(
        snapshot => {
          const bookings = snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data(),
            bookingDate: doc.data().bookingDate?.toDate(),
            createdAt: doc.data().createdAt?.toDate(),
            updatedAt: doc.data().updatedAt?.toDate(),
          })) as SevaBooking[];
          callback(bookings);
        },
        error => {
          console.error('Booking subscription error:', error);
        }
      );
  }
}

export const sevaService = new SevaService();
