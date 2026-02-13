import firestore from '@react-native-firebase/firestore';

export interface RoomBooking {
  referenceNumber: string;
  userId?: string;
  guestDetails: {
    name: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    state: string;
    pincode: string;
  };
  stayDetails: {
    checkInDate: Date;
    checkOutDate: Date;
    numberOfPersons: string;
    numberOfDays: number;
  };
  purposeOfVisit: string;
  specialRequirements?: string;
  status: 'pending' | 'confirmed' | 'rejected' | 'cancelled';
  createdAt: Date;
  updatedAt: Date;
}

export class BookingService {
  /**
   * Submit a room booking request
   * Saves to Firestore and triggers email notification
   */
  async submitRoomBooking(bookingData: Omit<RoomBooking, 'createdAt' | 'updatedAt' | 'status'>): Promise<RoomBooking> {
    try {
      const booking: RoomBooking = {
        ...bookingData,
        status: 'pending',
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      // Save to Firestore
      const bookingRef = await firestore()
        .collection('roomBookings')
        .add(booking);

      console.log('✅ Room booking saved to Firestore:', bookingRef.id);

      // Send email notification to admin
      await this.sendEmailToAdmin(booking);

      return booking;
    } catch (error) {
      console.error('Error submitting room booking:', error);
      throw new Error('Failed to submit booking request');
    }
  }

  /**
   * Send email notification to admin
   * Using a simple HTTP email service
   */
  private async sendEmailToAdmin(booking: RoomBooking): Promise<void> {
    try {
      const adminEmail = 'samanthabburr3333@gmail.com';
      
      const emailSubject = `Room Booking Request - ${booking.referenceNumber}`;
      
      const emailBody = `
NEW ROOM BOOKING REQUEST
========================

Reference Number: ${booking.referenceNumber}
Date: ${booking.createdAt.toLocaleString('en-IN')}

GUEST DETAILS:
--------------
Name: ${booking.guestDetails.name}
Email: ${booking.guestDetails.email}
Phone: +91${booking.guestDetails.phone}

Address: ${booking.guestDetails.address}
City: ${booking.guestDetails.city}
State: ${booking.guestDetails.state}
Pincode: ${booking.guestDetails.pincode}

STAY DETAILS:
-------------
Check-in Date: ${booking.stayDetails.checkInDate.toLocaleDateString('en-IN')}
Check-out Date: ${booking.stayDetails.checkOutDate.toLocaleDateString('en-IN')}
Number of Days: ${booking.stayDetails.numberOfDays}
Number of Persons: ${booking.stayDetails.numberOfPersons}

PURPOSE OF VISIT:
-----------------
${booking.purposeOfVisit}

${booking.specialRequirements ? `SPECIAL REQUIREMENTS:\n------------------\n${booking.specialRequirements}\n\n` : ''}
Please contact the guest to confirm room availability.

Best regards,
Sode Matha Booking System
      `.trim();

      // Using EmailJS service (free tier available)
      // You'll need to sign up at https://www.emailjs.com/ and get your keys
      // For now, we'll use a simple email API
      
      const emailData = {
        to: adminEmail,
        subject: emailSubject,
        body: emailBody,
        from: booking.guestDetails.email,
        replyTo: booking.guestDetails.email,
      };

      // Store email request in Firestore for processing
      // You can set up a Firebase Cloud Function to process these
      await firestore()
        .collection('emailQueue')
        .add({
          ...emailData,
          status: 'pending',
          createdAt: new Date(),
          type: 'room_booking',
          bookingRef: booking.referenceNumber,
        });

      console.log('✅ Email queued for admin notification');

      // Alternative: Direct email API call (if using EmailJS or similar service)
      // Uncomment and configure when you have API keys
      /*
      const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          service_id: 'YOUR_SERVICE_ID',
          template_id: 'YOUR_TEMPLATE_ID',
          user_id: 'YOUR_PUBLIC_KEY',
          template_params: {
            to_email: adminEmail,
            subject: emailSubject,
            message: emailBody,
            from_name: booking.guestDetails.name,
            from_email: booking.guestDetails.email,
          },
        }),
      });

      if (response.ok) {
        console.log('✅ Email sent successfully to admin');
      } else {
        console.error('Failed to send email:', await response.text());
      }
      */
    } catch (error) {
      console.error('Error sending email:', error);
      // Don't throw error - booking is saved even if email fails
    }
  }

  /**
   * Get all room bookings for a user
   */
  async getUserBookings(userId: string): Promise<RoomBooking[]> {
    try {
      const snapshot = await firestore()
        .collection('roomBookings')
        .where('userId', '==', userId)
        .orderBy('createdAt', 'desc')
        .get();

      return snapshot.docs.map(doc => ({
        ...doc.data(),
        createdAt: doc.data().createdAt.toDate(),
        updatedAt: doc.data().updatedAt.toDate(),
        stayDetails: {
          ...doc.data().stayDetails,
          checkInDate: doc.data().stayDetails.checkInDate.toDate(),
          checkOutDate: doc.data().stayDetails.checkOutDate.toDate(),
        },
      })) as RoomBooking[];
    } catch (error) {
      console.error('Error fetching user bookings:', error);
      return [];
    }
  }
}

export const bookingService = new BookingService();
