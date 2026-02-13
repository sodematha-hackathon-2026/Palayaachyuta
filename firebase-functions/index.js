// Firebase Cloud Functions for Email Notifications
// This function sends email notifications when a new room booking is created

const functions = require('firebase-functions');
const admin = require('firebase-admin');
const nodemailer = require('nodemailer');

admin.initializeApp();

// Configure your email service
// Option 1: Gmail (recommended for testing)
// IMPORTANT: Use Gmail App Password, not regular password
// Get it from: https://myaccount.google.com/apppasswords
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'samanthabburr3333@gmail.com',
    pass: 'osalwkpdpxszsvww' // App Password without spaces
  }
});

// Option 2: SendGrid (recommended for production)
/*
const sgMail = require('@sendgrid/mail');
sgMail.setApiKey(process.env.SENDGRID_API_KEY);
*/

/**
 * Cloud Function: Send email when a new room booking is created
 * Triggers automatically when a document is added to 'roomBookings' collection
 */
exports.sendRoomBookingEmail = functions.firestore
  .document('roomBookings/{bookingId}')
  .onCreate(async (snap, context) => {
    const booking = snap.data();
    const adminEmail = 'samanthabburr3333@gmail.com';

    const emailSubject = `New Room Booking - ${booking.referenceNumber}`;
    
    const emailBody = `
NEW ROOM BOOKING REQUEST
========================

Reference Number: ${booking.referenceNumber}
Booking ID: ${context.params.bookingId}
Date: ${new Date(booking.createdAt.toDate()).toLocaleString('en-IN')}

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
Check-in Date: ${new Date(booking.stayDetails.checkInDate.toDate()).toLocaleDateString('en-IN')}
Check-out Date: ${new Date(booking.stayDetails.checkOutDate.toDate()).toLocaleDateString('en-IN')}
Number of Days: ${booking.stayDetails.numberOfDays}
Number of Persons: ${booking.stayDetails.numberOfPersons}

PURPOSE OF VISIT:
-----------------
${booking.purposeOfVisit}

${booking.specialRequirements ? `SPECIAL REQUIREMENTS:\n------------------\n${booking.specialRequirements}\n\n` : ''}

STATUS: ${booking.status.toUpperCase()}

--
Please contact the guest to confirm room availability.

To view this booking in Firebase Console:
https://console.firebase.google.com/project/YOUR-PROJECT-ID/firestore/data/roomBookings/${context.params.bookingId}

Best regards,
Sode Matha Booking System
    `.trim();

    const mailOptions = {
      from: '"Sode Matha Booking" <noreply@sodematha.in>',
      to: adminEmail,
      replyTo: booking.guestDetails.email,
      subject: emailSubject,
      text: emailBody,
      html: `<pre style="font-family: monospace; font-size: 14px; line-height: 1.5;">${emailBody}</pre>`
    };

    try {
      // Send email using Nodemailer
      await transporter.sendMail(mailOptions);
      
      // Update the booking document to mark email as sent
      await snap.ref.update({
        emailSent: true,
        emailSentAt: admin.firestore.FieldValue.serverTimestamp()
      });

      console.log('✅ Email sent successfully to:', adminEmail);
      return { success: true };
    } catch (error) {
      console.error('❌ Error sending email:', error);
      
      // Update the booking document to mark email as failed
      await snap.ref.update({
        emailSent: false,
        emailError: error.message
      });

      return { success: false, error: error.message };
    }
  });

/**
 * Alternative: Process email queue
 * Use this if you want more control over email sending
 */
exports.processEmailQueue = functions.firestore
  .document('emailQueue/{emailId}')
  .onCreate(async (snap, context) => {
    const emailData = snap.data();
    
    if (emailData.type === 'room_booking') {
      const mailOptions = {
        from: '"Sode Matha Booking" <noreply@sodematha.in>',
        to: emailData.to,
        replyTo: emailData.replyTo || emailData.from,
        subject: emailData.subject,
        text: emailData.body,
        html: `<pre style="font-family: monospace; font-size: 14px; line-height: 1.5;">${emailData.body}</pre>`
      };

      try {
        await transporter.sendMail(mailOptions);
        
        await snap.ref.update({
          status: 'sent',
          sentAt: admin.firestore.FieldValue.serverTimestamp()
        });
        
        console.log('✅ Email sent successfully');
        return { success: true };
      } catch (error) {
        console.error('❌ Error sending email:', error);
        
        await snap.ref.update({
          status: 'failed',
          error: error.message
        });
        
        return { success: false, error: error.message };
      }
    }
  });
