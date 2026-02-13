package com.sodematha.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.Type;

import java.time.LocalDateTime;

/**
 * Artifacts - historical items, photos, audio recordings
 */
@Entity
@Table(name = "artifacts", indexes = {
    @Index(name = "idx_artifact_category", columnList = "category"),
    @Index(name = "idx_artifact_active", columnList = "is_active"),
    @Index(name = "idx_artifact_search", columnList = "search_vector")
})
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Artifact {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 255)
    private String title;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(nullable = false, length = 50)
    private String category; // PHOTO, AUDIO, VIDEO, DOCUMENT, SCULPTURE, PAINTING

    @Column(name = "image_url", length = 500)
    private String imageUrl;

    @Column(name = "audio_url", length = 500)
    private String audioUrl;

    @Column(name = "video_url", length = 500)
    private String videoUrl;

    @Column(length = 10)
    private String language; // EN, KN, TU

    @Column(columnDefinition = "TEXT")
    private String tags; // Comma-separated tags

    @Column(name = "view_count", nullable = false)
    private Long viewCount = 0L;

    @Column(name = "download_count", nullable = false)
    private Long downloadCount = 0L;

    @Column(name = "is_active", nullable = false)
    private Boolean isActive = true;

    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    @Column(name = "created_by", length = 128)
    private String createdBy;

    // PostgreSQL Full-Text Search vector (will be populated by trigger)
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
