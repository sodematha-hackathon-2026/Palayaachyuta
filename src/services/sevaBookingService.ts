import firestore from '@react-native-firebase/firestore';
import RazorpayCheckout from 'react-native-razorpay';
import type { Seva, DevoteeFormData } from '@/types/seva';
import { paymentService, sevaService } from './api';
import type { PaymentOrderRequest, CompleteSevaPaymentRequest, SevaBookingDTO } from './api/types';

export interface SevaBookingData {
  referenceNumber: string;
  userId?: string;
  devoteeDetails: {
    name: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    state: string;
    pincode: string;
    rashi?: string;
    nakshatra?: string;
    gothra?: string;
  };
  sevaDetails: {
    sevas: Array<{
      id: string;
      name: string;
      nameKannada: string;
      price: number;
      category: string;
    }>;
    sevaDate: Date;
    totalAmount: number;
    isParyaya: boolean;
  };
  prasadamDetails: {
    collectMethod: 'personal' | 'post';
    postalAddress?: string;
  };
  paymentDetails: {
    paymentMode: 'online' | 'upi' | 'bank_transfer';
    paymentStatus: 'pending' | 'success' | 'failed';
    razorpayOrderId?: string;
    razorpayPaymentId?: string;
    razorpaySignature?: string;
    paidAmount?: number;
    paidAt?: Date;
  };
  status: 'pending' | 'payment_pending' | 'confirmed' | 'completed' | 'cancelled';
  createdAt: Date;
  updatedAt: Date;
  emailSent?: boolean;
  emailSentAt?: Date;
}

export interface RazorpayResponse {
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
}

export class SevaBookingService {
  private readonly ADMIN_EMAIL = 'samanthabburr3333@gmail.com';

  /**
   * Create a new seva booking and initiate payment
   */
  async createBooking(
    formData: DevoteeFormData,
    sevas: Seva[],
    sevaDate: Date,
    totalAmount: number,
    isParyaya: boolean,
    paymentMode: 'online' | 'upi' | 'bank_transfer',
    prasadamCollection: 'personal' | 'post',
    postalAddress?: string,
    referenceNumber?: string
  ): Promise<{ bookingId: string; booking: SevaBookingData }> {
    try {
      const refNumber = referenceNumber || this.generateReferenceNumber(isParyaya ? 'PS' : 'SVS');

      const booking: SevaBookingData = {
        referenceNumber: refNumber,
        devoteeDetails: {
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          address: formData.address,
          city: formData.city,
          state: formData.state,
          pincode: formData.pincode,
          rashi: formData.rashi,
          nakshatra: formData.nakshatra,
          gothra: formData.gothra,
        },
        sevaDetails: {
          sevas: sevas.map(s => ({
            id: s.id,
            name: s.name,
            nameKannada: s.nameKannada,
            price: s.price,
            category: s.category,
          })),
          sevaDate: sevaDate,
          totalAmount: totalAmount,
          isParyaya: isParyaya,
        },
        prasadamDetails: {
          collectMethod: prasadamCollection,
          postalAddress: prasadamCollection === 'post' ? postalAddress : undefined,
        },
        paymentDetails: {
          paymentMode: paymentMode,
          paymentStatus: 'pending',
        },
        status: 'payment_pending',
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      // Save to Firestore
      const bookingRef = await firestore()
        .collection('sevaBookings')
        .add(booking);

      console.log('✅ Seva booking created:', bookingRef.id);

      return { bookingId: bookingRef.id, booking };
    } catch (error) {
      console.error('Error creating seva booking:', error);
      throw new Error('Failed to create booking');
    }
  }

  /**
   * Initiate Razorpay payment using backend API
   */
  async initiatePayment(
    bookingId: string,
    amount: number,
    devoteeDetails: { name: string; email: string; phone: string },
    referenceNumber: string
  ): Promise<RazorpayResponse> {
    try {
      // Step 1: Create order through backend API
      const orderRequest: PaymentOrderRequest = {
        amount: amount,
        currency: 'INR',
        type: 'SEVA_BOOKING',
        referenceId: bookingId,
        notes: {
          reference_number: referenceNumber,
          devotee_name: devoteeDetails.name,
          devotee_email: devoteeDetails.email,
        },
      };

      const orderResponse = await paymentService.createOrder(orderRequest);
      console.log('✅ Razorpay order created:', orderResponse.orderId);

      // Step 2: Open Razorpay checkout
      const options = {
        description: `Seva Booking - ${referenceNumber}`,
        image: 'https://sodematha.in/logo.png',
        currency: 'INR',
        key: orderResponse.razorpayKeyId,
        amount: amount * 100, // Razorpay expects amount in paise
        name: 'Sri Sode Vadiraja Matha',
        order_id: orderResponse.orderId,
        prefill: {
          email: devoteeDetails.email,
          contact: `+91${devoteeDetails.phone}`,
          name: devoteeDetails.name,
        },
        theme: { color: '#D4A84B' },
        notes: {
          booking_id: bookingId,
          reference_number: referenceNumber,
        },
      };

      const response: RazorpayResponse = await RazorpayCheckout.open(options);
      console.log('✅ Razorpay payment successful:', response);

      // Step 3: Complete payment through backend API (verifies payment and sends emails)
      await this.completePayment(bookingId, response);

      return response;
    } catch (error: any) {
      console.error('❌ Razorpay payment failed:', error);
      
      // Update booking with failed payment
      await firestore()
        .collection('sevaBookings')
        .doc(bookingId)
        .update({
          'paymentDetails.paymentStatus': 'failed',
          status: 'payment_pending',
          updatedAt: new Date(),
        });

      throw error;
    }
  }

  /**
   * Complete payment - verify with backend and trigger confirmation emails
   */
  async completePayment(bookingId: string, paymentResponse: RazorpayResponse): Promise<SevaBookingDTO> {
    try {
      const request: CompleteSevaPaymentRequest = {
        razorpayOrderId: paymentResponse.razorpay_order_id,
        razorpayPaymentId: paymentResponse.razorpay_payment_id,
        razorpaySignature: paymentResponse.razorpay_signature,
      };

      // Call backend API to verify payment and send confirmation emails
      const response = await sevaService.completePayment(bookingId, request);
      console.log('✅ Payment verified and emails sent:', response);

      // Also update local Firestore record
      await this.updatePaymentStatus(bookingId, paymentResponse);

      return response.data;
    } catch (error) {
      console.error('❌ Failed to complete payment through API:', error);
      // Still update local Firestore as fallback
      await this.updatePaymentStatus(bookingId, paymentResponse);
      throw error;
    }
  }

  /**
   * Update booking with successful payment details
   */
  private async updatePaymentStatus(bookingId: string, paymentResponse: RazorpayResponse): Promise<void> {
    await firestore()
      .collection('sevaBookings')
      .doc(bookingId)
      .update({
        'paymentDetails.paymentStatus': 'success',
        'paymentDetails.razorpayOrderId': paymentResponse.razorpay_order_id,
        'paymentDetails.razorpayPaymentId': paymentResponse.razorpay_payment_id,
        'paymentDetails.razorpaySignature': paymentResponse.razorpay_signature,
        'paymentDetails.paidAt': new Date(),
        status: 'confirmed',
        updatedAt: new Date(),
      });

    console.log('✅ Booking payment status updated to confirmed');
  }

  /**
   * Get booking by ID
   */
  async getBooking(bookingId: string): Promise<SevaBookingData | null> {
    const doc = await firestore()
      .collection('sevaBookings')
      .doc(bookingId)
      .get();

    if (!doc.exists) {
      return null;
    }

    return doc.data() as SevaBookingData;
  }

  /**
   * Get user's bookings
   */
  async getUserBookings(userEmail: string): Promise<SevaBookingData[]> {
    const snapshot = await firestore()
      .collection('sevaBookings')
      .where('devoteeDetails.email', '==', userEmail)
      .orderBy('createdAt', 'desc')
      .get();

    return snapshot.docs.map(doc => ({
      ...doc.data(),
      id: doc.id,
    })) as SevaBookingData[];
  }

  /**
   * Generate reference number
   */
  private generateReferenceNumber(prefix: string): string {
    const timestamp = Date.now().toString(36).toUpperCase();
    const random = Math.random().toString(36).substring(2, 6).toUpperCase();
    return `${prefix}-${timestamp}-${random}`;
  }
}

// Export singleton instance
export const sevaBookingService = new SevaBookingService();
export default sevaBookingService;
