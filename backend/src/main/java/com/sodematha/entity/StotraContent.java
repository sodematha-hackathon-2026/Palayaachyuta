package com.sodematha.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

/**
 * Stotras content - prayers, hymns with audio
 */
@Entity
@Table(name = "stotras_content", indexes = {
    @Index(name = "idx_stotra_category", columnList = "category"),
    @Index(name = "idx_stotra_language", columnList = "language"),
    @Index(name = "idx_stotra_active", columnList = "is_active"),
    @Index(name = "idx_stotra_search", columnList = "search_vector")
})
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class StotraContent {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "stotra_name", nullable = false, length = 255)
    private String stotraName;

    @Column(name = "content_text", columnDefinition = "TEXT")
    private String contentText;

    @Column(name = "audio_url", length = 500)
    private String audioUrl;

    @Column(nullable = false, length = 10)
    private String language; // EN, KN, TU

    @Column(nullable = false, length = 50)
    private String category; // DAILY, SPECIAL, FESTIVAL, ARADHANA

    @Column(length = 100)
    private String author;

    @Column(name = "deity", length = 100)
    private String deity; // Shri Krishna, Devi, etc.

    @Column(name = "duration_seconds")
    private Integer durationSeconds;

    @Column(name = "play_count", nullable = false)
    private Long playCount = 0L;

    @Column(name = "download_count", nullable = false)
    private Long downloadCount = 0L;

    @Column(name = "is_active", nullable = false)
    private Boolean isActive = true;

    @Column(name = "is_featured")
    private Boolean isFeatured = false;

    @Column(name = "display_order")
    private Integer displayOrder = 0;

    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    @Column(name = "created_by", length = 128)
    private String createdBy;

    // PostgreSQL Full-Text Search vector
    @Column(name = "search_vector", columnDefinition = "tsvector")
    private String searchVector;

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
