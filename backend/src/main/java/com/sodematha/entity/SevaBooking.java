package com.sodematha.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

/**
 * SevaBooking - seva service booking records
 */
@Entity
@Table(name = "seva_bookings", indexes = {
    @Index(name = "idx_seva_booking_user", columnList = "user_uid"),
    @Index(name = "idx_seva_booking_status", columnList = "status"),
    @Index(name = "idx_seva_booking_date", columnList = "seva_date"),
    @Index(name = "idx_seva_booking_id", columnList = "booking_id", unique = true)
})
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class SevaBooking {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "booking_id", nullable = false, unique = true, length = 50)
    private String bookingId; // e.g., SB-2024-001234

    @Column(name = "user_uid", nullable = false, length = 128)
    private String userUid;

    @Column(name = "user_name", length = 100)
    private String userName;

    @Column(name = "user_email", length = 255)
    private String userEmail;

    @Column(name = "user_phone", length = 20)
    private String userPhone;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "seva_id", nullable = false)
    private Seva seva;

    @Column(name = "seva_name", nullable = false, length = 100)
    private String sevaName;

    @Column(name = "seva_date", nullable = false)
    private LocalDate sevaDate;

    @Column(name = "devotee_names", columnDefinition = "TEXT")
    private String devoteeNames; // JSON array of names

    @Column(length = 100)
    private String gotram;

    @Column(length = 100)
    private String nakshatram;

    @Column(name = "total_amount", nullable = false, precision = 10, scale = 2)
    private BigDecimal totalAmount;

    @Enumerated(EnumType.STRING)
    @Column(name = "payment_status", nullable = false, length = 20)
    private RoomBooking.PaymentStatus paymentStatus = RoomBooking.PaymentStatus.PENDING;

    @Column(name = "payment_id", length = 100)
    private String paymentId;

    @Column(name = "order_id", length = 100)
    private String orderId;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private RoomBooking.BookingStatus status = RoomBooking.BookingStatus.PENDING;

    @Column(name = "cancellation_reason", columnDefinition = "TEXT")
    private String cancellationReason;

    @Column(name = "special_requests", columnDefinition = "TEXT")
    private String specialRequests;

    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }
}
