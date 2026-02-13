package com.sodematha.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

/**
 * Guru - guru details and parampare (lineage)
 */
@Entity
@Table(name = "gurus", indexes = {
    @Index(name = "idx_guru_current", columnList = "is_current"),
    @Index(name = "idx_guru_order", columnList = "display_order")
})
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Guru {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 150)
    private String name;

    @Column(name = "name_kannada", length = 150)
    private String nameKannada;

    @Column(name = "name_sanskrit", length = 150)
    private String nameSanskrit;

    @Column(length = 100)
    private String title;

    @Column(name = "title_kannada", length = 100)
    private String titleKannada;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(name = "description_kannada", columnDefinition = "TEXT")
    private String descriptionKannada;

    @Column(name = "image_url", length = 500)
    private String imageUrl;

    @Column(name = "period_from", length = 50)
    private String periodFrom;

    @Column(name = "period_to", length = 50)
    private String periodTo;

    @Column(name = "birth_date", length = 50)
    private String birthDate;

    @Column(name = "samadhi_date", length = 50)
    private String samadhiDate;

    @Column(name = "is_current", nullable = false)
    private Boolean isCurrent = false;

    @Column(name = "display_order", nullable = false)
    private Integer displayOrder = 0;

    @Column(name = "is_active", nullable = false)
    private Boolean isActive = true;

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
