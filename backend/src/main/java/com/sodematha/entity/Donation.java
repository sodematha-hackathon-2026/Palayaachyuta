package com.sodematha.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDateTime;

/**
 * Donation - donation records
 */
@Entity
@Table(name = "donations", indexes = {
    @Index(name = "idx_donation_user", columnList = "user_uid"),
    @Index(name = "idx_donation_category", columnList = "category_id"),
    @Index(name = "idx_donation_status", columnList = "payment_status"),
    @Index(name = "idx_donation_receipt", columnList = "receipt_number")
})
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Donation {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "user_uid", length = 128)
    private String userUid;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "category_id", nullable = false)
    private DonationCategory category;

    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal amount;

    @Column(name = "donor_name", nullable = false, length = 100)
    private String donorName;

    @Column(name = "donor_email", length = 255)
    private String donorEmail;

    @Column(name = "donor_phone", nullable = false, length = 20)
    private String donorPhone;

    @Column(name = "donor_pan", length = 20)
    private String donorPan;

    @Column(columnDefinition = "TEXT")
    private String message;

    @Column(name = "is_anonymous", nullable = false)
    private Boolean isAnonymous = false;

    @Enumerated(EnumType.STRING)
    @Column(name = "payment_status", nullable = false, length = 20)
    private RoomBooking.PaymentStatus paymentStatus = RoomBooking.PaymentStatus.PENDING;

    @Column(name = "payment_id", length = 100)
    private String paymentId;

    @Column(name = "order_id", length = 100)
    private String orderId;

    @Column(name = "receipt_number", length = 50)
    private String receiptNumber; // e.g., DON-2024-001234

    @Column(name = "receipt_url", length = 500)
    private String receiptUrl;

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
