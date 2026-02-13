package com.sodematha.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.time.LocalDateTime;

/**
 * DTO for room booking stored in Firestore
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class RoomBookingDTO {
    
    private String bookingId;
    private String userUid;
    private String userName;
    private String userEmail;
    private String userPhone;
    
    // Room details
    private String roomType; // STANDARD, DELUXE, SUITE
    private Integer numberOfRooms;
    private Integer numberOfGuests;
    
    // Booking dates
    private LocalDate checkInDate;
    private LocalDate checkOutDate;
    private Integer numberOfNights;
    
    // Payment
    private Double totalAmount;
    private String paymentStatus; // PENDING, PAID, FAILED, REFUNDED
    private String paymentId; // Razorpay payment ID
    private String orderId; // Razorpay order ID
    
    // Booking status
    private String status; // PENDING, CONFIRMED, CANCELLED, COMPLETED
    private String cancellationReason;
    
    // Special requests
    private String specialRequests;
    
    // Timestamps
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private LocalDateTime confirmedAt;
    private LocalDateTime cancelledAt;
}
