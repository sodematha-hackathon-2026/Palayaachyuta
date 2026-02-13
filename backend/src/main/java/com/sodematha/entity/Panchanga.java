package com.sodematha.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;

/**
 * Panchanga - daily Hindu calendar data
 */
@Entity
@Table(name = "panchanga", indexes = {
    @Index(name = "idx_panchanga_date", columnList = "panchanga_date", unique = true),
    @Index(name = "idx_panchanga_month", columnList = "panchanga_date")
})
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Panchanga {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "panchanga_date", nullable = false, unique = true)
    private LocalDate panchangaDate;

    @Column(length = 50)
    private String tithi;

    @Column(length = 50)
    private String nakshatra;

    @Column(length = 50)
    private String yoga;

    @Column(length = 50)
    private String karana;

    @Column
    private LocalTime sunrise;

    @Column
    private LocalTime sunset;

    @Column
    private LocalTime moonrise;

    @Column
    private LocalTime moonset;

    @Column(name = "rahu_kala_start")
    private LocalTime rahuKalaStart;

    @Column(name = "rahu_kala_end")
    private LocalTime rahuKalaEnd;

    @Column(name = "festival_name", length = 255)
    private String festivalName;

    @Column(name = "festival_description", columnDefinition = "TEXT")
    private String festivalDescription;

    @Column(name = "is_auspicious_day")
    private Boolean isAuspiciousDay = false;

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
