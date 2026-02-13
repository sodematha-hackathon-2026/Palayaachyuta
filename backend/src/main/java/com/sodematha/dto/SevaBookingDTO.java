package com.sodematha.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

/**
 * DTO for seva booking stored in Firestore
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class SevaBookingDTO {
    
    private String bookingId;
    private String userUid;
    private String userName;
    private String userEmail;
    private String userPhone;
    
    // Seva details
    private String sevaName;
    private String sevaType; // DAILY, SPECIAL, ANNUAL
    private LocalDate sevaDate;
    private String sevaTime; // MORNING, AFTERNOON, EVENING
    
    // Devotee information
    private List<String> devoteeNames;
    private String gotra;
    private String nakshatra;
    
    // Payment
    private Double amount;
    private String paymentStatus; // PENDING, PAID, FAILED, REFUNDED
    private String paymentId;
    private String orderId;
    private String razorpayPaymentId;
    private String razorpayOrderId;
    
    // Booking status
    private String status; // PENDING, CONFIRMED, COMPLETED, CANCELLED
    private String cancellationReason;
    
    // Additional info
    private String specialInstructions;
    private String prasadDetails;
    
    // Timestamps
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private LocalDateTime confirmedAt;
    private LocalDateTime completedAt;
    private LocalDateTime cancelledAt;
}
