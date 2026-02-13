package com.sodematha.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDateTime;

/**
 * Seva - temple religious services
 */
@Entity
@Table(name = "sevas", indexes = {
    @Index(name = "idx_seva_category", columnList = "category"),
    @Index(name = "idx_seva_active", columnList = "is_active")
})
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Seva {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 100)
    private String name;

    @Column(name = "name_kannada", length = 100)
    private String nameKannada;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(name = "description_kannada", columnDefinition = "TEXT")
    private String descriptionKannada;

    @Column(nullable = false, length = 50)
    private String category; // DAILY, SPECIAL, MONTHLY, ANNUAL

    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal price;

    @Column(length = 50)
    private String duration; // e.g., "30 mins", "1 hour"

    @Column(name = "image_url", length = 500)
    private String imageUrl;

    @Column(name = "is_active", nullable = false)
    private Boolean isActive = true;

    @Column(name = "max_bookings_per_day")
    private Integer maxBookingsPerDay;

    @Column(name = "advance_booking_days")
    private Integer advanceBookingDays = 30;

    @Column(name = "display_order")
    private Integer displayOrder = 0;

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
