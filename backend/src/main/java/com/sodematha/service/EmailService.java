package com.sodematha.service;

import com.sodematha.dto.SevaBookingDTO;
import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;
import org.thymeleaf.context.Context;
import org.thymeleaf.spring6.SpringTemplateEngine;

import java.text.NumberFormat;
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.Locale;

/**
 * Service for sending email notifications
 */
@Service
@RequiredArgsConstructor
@Slf4j
public class EmailService {

    private final JavaMailSender mailSender;
    private final SpringTemplateEngine templateEngine;

    @Value("${email.admin-email:samanthabburr3333@gmail.com}")
    private String adminEmail;

    @Value("${email.from-email:noreply@sodematha.in}")
    private String fromEmail;

    @Value("${email.from-name:Sri Sode Vadiraja Matha}")
    private String fromName;

    @Value("${email.enabled:true}")
    private boolean emailEnabled;

    /**
     * Send seva booking confirmation email to user
     */
    @Async
    public void sendSevaBookingConfirmationToUser(SevaBookingDTO booking) {
        if (!emailEnabled) {
            log.info("Email disabled, skipping user confirmation email for booking: {}", booking.getBookingId());
            return;
        }

        try {
            String subject = "Seva Booking Confirmation - " + booking.getBookingId();
            String htmlContent = buildUserConfirmationEmail(booking);

            sendEmail(booking.getUserEmail(), subject, htmlContent);
            log.info("Seva booking confirmation email sent to user: {}", booking.getUserEmail());

        } catch (Exception e) {
            log.error("Failed to send seva booking confirmation email to user: {}", booking.getUserEmail(), e);
        }
    }

    /**
     * Send seva booking notification email to admin
     */
    @Async
    public void sendSevaBookingNotificationToAdmin(SevaBookingDTO booking) {
        if (!emailEnabled) {
            log.info("Email disabled, skipping admin notification email for booking: {}", booking.getBookingId());
            return;
        }

        try {
            String subject = "New Seva Booking Received - " + booking.getBookingId();
            String htmlContent = buildAdminNotificationEmail(booking);

            sendEmail(adminEmail, subject, htmlContent);
            log.info("Seva booking notification email sent to admin: {}", adminEmail);

        } catch (Exception e) {
            log.error("Failed to send seva booking notification email to admin", e);
        }
    }

    /**
     * Send both user confirmation and admin notification emails
     */
    public void sendSevaBookingEmails(SevaBookingDTO booking) {
        sendSevaBookingConfirmationToUser(booking);
        sendSevaBookingNotificationToAdmin(booking);
    }

    /**
     * Build user confirmation email HTML content
     */
    private String buildUserConfirmationEmail(SevaBookingDTO booking) {
        NumberFormat currencyFormat = NumberFormat.getCurrencyInstance(new Locale("en", "IN"));
        DateTimeFormatter dateFormatter = DateTimeFormatter.ofPattern("dd MMMM yyyy");

        String formattedDate = booking.getSevaDate() != null 
            ? booking.getSevaDate().format(dateFormatter) 
            : "TBD";

        String formattedAmount = currencyFormat.format(booking.getAmount() != null ? booking.getAmount() : 0);

        return """
            <!DOCTYPE html>
            <html>
            <head>
                <meta charset="UTF-8">
                <style>
                    body { font-family: 'Segoe UI', Arial, sans-serif; line-height: 1.6; color: #333; margin: 0; padding: 0; }
                    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
                    .header { background: linear-gradient(135deg, #D4A84B 0%%, #B8860B 100%%); padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
                    .header h1 { color: white; margin: 0; font-size: 24px; }
                    .header img { max-width: 80px; margin-bottom: 15px; }
                    .content { background: #fff; padding: 30px; border: 1px solid #e0e0e0; border-top: none; }
                    .success-icon { font-size: 48px; color: #4CAF50; text-align: center; margin: 20px 0; }
                    .booking-details { background: #f9f9f9; padding: 20px; border-radius: 8px; margin: 20px 0; }
                    .booking-details h3 { margin-top: 0; color: #D4A84B; border-bottom: 2px solid #D4A84B; padding-bottom: 10px; }
                    .detail-row { display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid #eee; }
                    .detail-row:last-child { border-bottom: none; }
                    .detail-label { font-weight: 600; color: #666; }
                    .detail-value { color: #333; }
                    .amount { font-size: 24px; color: #D4A84B; font-weight: bold; text-align: center; padding: 20px; background: #fff8e1; border-radius: 8px; margin: 20px 0; }
                    .footer { background: #333; color: #fff; padding: 20px; text-align: center; border-radius: 0 0 10px 10px; font-size: 12px; }
                    .footer a { color: #D4A84B; }
                    .status-badge { display: inline-block; padding: 5px 15px; border-radius: 20px; font-size: 12px; font-weight: bold; text-transform: uppercase; }
                    .status-confirmed { background: #e8f5e9; color: #2e7d32; }
                    .note { background: #e3f2fd; padding: 15px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #1976d2; }
                </style>
            </head>
            <body>
                <div class="container">
                    <div class="header">
                        <h1>🙏 Sri Sode Vadiraja Matha</h1>
                        <p style="color: #fff; margin: 10px 0 0 0;">Seva Booking Confirmation</p>
                    </div>
                    <div class="content">
                        <div class="success-icon">✅</div>
                        <h2 style="text-align: center; color: #4CAF50;">Payment Successful!</h2>
                        <p style="text-align: center;">Dear <strong>%s</strong>,</p>
                        <p style="text-align: center;">Thank you for your seva booking. Your payment has been successfully processed.</p>
                        
                        <div class="booking-details">
                            <h3>📋 Booking Details</h3>
                            <div class="detail-row">
                                <span class="detail-label">Booking ID:</span>
                                <span class="detail-value"><strong>%s</strong></span>
                            </div>
                            <div class="detail-row">
                                <span class="detail-label">Seva Name:</span>
                                <span class="detail-value">%s</span>
                            </div>
                            <div class="detail-row">
                                <span class="detail-label">Seva Date:</span>
                                <span class="detail-value">%s</span>
                            </div>
                            <div class="detail-row">
                                <span class="detail-label">Gotra:</span>
                                <span class="detail-value">%s</span>
                            </div>
                            <div class="detail-row">
                                <span class="detail-label">Status:</span>
                                <span class="detail-value"><span class="status-badge status-confirmed">Confirmed</span></span>
                            </div>
                        </div>
                        
                        <div class="amount">
                            Amount Paid: %s
                        </div>
                        
                        <div class="note">
                            <strong>📝 Important:</strong>
                            <ul style="margin: 10px 0 0 0; padding-left: 20px;">
                                <li>Please keep this email for your records.</li>
                                <li>Arrive at the temple 30 minutes before your seva time.</li>
                                <li>Carry a printout or screenshot of this confirmation.</li>
                            </ul>
                        </div>
                        
                        <p style="text-align: center; color: #666; margin-top: 30px;">
                            If you have any questions, please contact us at<br>
                            <a href="mailto:info@sodematha.in">info@sodematha.in</a>
                        </p>
                    </div>
                    <div class="footer">
                        <p>Sri Sode Vadiraja Matha</p>
                        <p>Sode, Kundapura, Karnataka</p>
                        <p><a href="https://sodematha.in">www.sodematha.in</a></p>
                    </div>
                </div>
            </body>
            </html>
            """.formatted(
                booking.getUserName(),
                booking.getBookingId(),
                booking.getSevaName(),
                formattedDate,
                booking.getGotra() != null ? booking.getGotra() : "N/A",
                formattedAmount
            );
    }

    /**
     * Build admin notification email HTML content
     */
    private String buildAdminNotificationEmail(SevaBookingDTO booking) {
        NumberFormat currencyFormat = NumberFormat.getCurrencyInstance(new Locale("en", "IN"));
        DateTimeFormatter dateFormatter = DateTimeFormatter.ofPattern("dd MMMM yyyy");

        String formattedDate = booking.getSevaDate() != null 
            ? booking.getSevaDate().format(dateFormatter) 
            : "TBD";

        String formattedAmount = currencyFormat.format(booking.getAmount() != null ? booking.getAmount() : 0);

        List<String> devoteeNames = booking.getDevoteeNames();
        String devoteeNamesStr = devoteeNames != null && !devoteeNames.isEmpty() 
            ? String.join(", ", devoteeNames) 
            : "N/A";

        return """
            <!DOCTYPE html>
            <html>
            <head>
                <meta charset="UTF-8">
                <style>
                    body { font-family: 'Segoe UI', Arial, sans-serif; line-height: 1.6; color: #333; margin: 0; padding: 0; }
                    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
                    .header { background: linear-gradient(135deg, #1976D2 0%%, #0D47A1 100%%); padding: 25px; text-align: center; border-radius: 10px 10px 0 0; }
                    .header h1 { color: white; margin: 0; font-size: 20px; }
                    .content { background: #fff; padding: 25px; border: 1px solid #e0e0e0; border-top: none; }
                    .alert-badge { background: #e8f5e9; color: #2e7d32; padding: 10px 20px; border-radius: 5px; text-align: center; font-weight: bold; margin-bottom: 20px; }
                    .section { background: #f5f5f5; padding: 15px; border-radius: 8px; margin: 15px 0; }
                    .section h4 { margin: 0 0 10px 0; color: #1976D2; }
                    .detail-row { display: flex; justify-content: space-between; padding: 6px 0; border-bottom: 1px solid #e0e0e0; font-size: 14px; }
                    .detail-row:last-child { border-bottom: none; }
                    .detail-label { font-weight: 600; color: #666; }
                    .amount-highlight { background: #D4A84B; color: white; padding: 15px; border-radius: 8px; text-align: center; font-size: 18px; margin: 15px 0; }
                    .footer { background: #f5f5f5; padding: 15px; text-align: center; border-radius: 0 0 10px 10px; font-size: 11px; color: #666; }
                    .action-required { background: #fff3e0; border-left: 4px solid #ff9800; padding: 10px 15px; margin: 15px 0; }
                </style>
            </head>
            <body>
                <div class="container">
                    <div class="header">
                        <h1>🔔 New Seva Booking Notification</h1>
                    </div>
                    <div class="content">
                        <div class="alert-badge">✅ Payment Confirmed - New Booking Received</div>
                        
                        <div class="section">
                            <h4>👤 Devotee Information</h4>
                            <div class="detail-row">
                                <span class="detail-label">Name:</span>
                                <span>%s</span>
                            </div>
                            <div class="detail-row">
                                <span class="detail-label">Email:</span>
                                <span>%s</span>
                            </div>
                            <div class="detail-row">
                                <span class="detail-label">Phone:</span>
                                <span>%s</span>
                            </div>
                            <div class="detail-row">
                                <span class="detail-label">Devotee Names:</span>
                                <span>%s</span>
                            </div>
                        </div>
                        
                        <div class="section">
                            <h4>🕉️ Seva Details</h4>
                            <div class="detail-row">
                                <span class="detail-label">Booking ID:</span>
                                <span><strong>%s</strong></span>
                            </div>
                            <div class="detail-row">
                                <span class="detail-label">Seva Type:</span>
                                <span>%s</span>
                            </div>
                            <div class="detail-row">
                                <span class="detail-label">Seva Name:</span>
                                <span>%s</span>
                            </div>
                            <div class="detail-row">
                                <span class="detail-label">Seva Date:</span>
                                <span>%s</span>
                            </div>
                            <div class="detail-row">
                                <span class="detail-label">Gotra:</span>
                                <span>%s</span>
                            </div>
                            <div class="detail-row">
                                <span class="detail-label">Nakshatra:</span>
                                <span>%s</span>
                            </div>
                            <div class="detail-row">
                                <span class="detail-label">Special Instructions:</span>
                                <span>%s</span>
                            </div>
                        </div>
                        
                        <div class="amount-highlight">
                            💰 Amount Received: %s
                        </div>
                        
                        <div class="section">
                            <h4>💳 Payment Details</h4>
                            <div class="detail-row">
                                <span class="detail-label">Payment Status:</span>
                                <span style="color: #2e7d32; font-weight: bold;">%s</span>
                            </div>
                            <div class="detail-row">
                                <span class="detail-label">Razorpay Payment ID:</span>
                                <span>%s</span>
                            </div>
                            <div class="detail-row">
                                <span class="detail-label">Razorpay Order ID:</span>
                                <span>%s</span>
                            </div>
                        </div>
                        
                        <div class="action-required">
                            <strong>⚡ Action Required:</strong> Please review and confirm this booking in the admin dashboard.
                        </div>
                    </div>
                    <div class="footer">
                        <p>This is an automated notification from Sri Sode Vadiraja Matha Booking System</p>
                    </div>
                </div>
            </body>
            </html>
            """.formatted(
                booking.getUserName(),
                booking.getUserEmail(),
                booking.getUserPhone(),
                devoteeNamesStr,
                booking.getBookingId(),
                booking.getSevaType(),
                booking.getSevaName(),
                formattedDate,
                booking.getGotra() != null ? booking.getGotra() : "N/A",
                booking.getNakshatra() != null ? booking.getNakshatra() : "N/A",
                booking.getSpecialInstructions() != null ? booking.getSpecialInstructions() : "None",
                formattedAmount,
                booking.getPaymentStatus(),
                booking.getRazorpayPaymentId() != null ? booking.getRazorpayPaymentId() : "N/A",
                booking.getRazorpayOrderId() != null ? booking.getRazorpayOrderId() : "N/A"
            );
    }

    /**
     * Core method to send email
     */
    private void sendEmail(String to, String subject, String htmlContent) throws MessagingException, java.io.UnsupportedEncodingException {
        MimeMessage message = mailSender.createMimeMessage();
        MimeMessageHelper helper = new MimeMessageHelper(message, true, "UTF-8");

        helper.setFrom(fromEmail, fromName);
        helper.setTo(to);
        helper.setSubject(subject);
        helper.setText(htmlContent, true);

        mailSender.send(message);
        log.info("Email sent successfully to: {}", to);
    }

    /**
     * Send generic email
     */
    public void sendGenericEmail(String to, String subject, String htmlContent) {
        if (!emailEnabled) {
            log.info("Email disabled, skipping email to: {}", to);
            return;
        }

        try {
            sendEmail(to, subject, htmlContent);
        } catch (Exception e) {
            log.error("Failed to send email to: {}", to, e);
        }
    }
}
