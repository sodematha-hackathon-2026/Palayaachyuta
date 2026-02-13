package com.sodematha.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

/**
 * History - temple/matha historical content
 */
@Entity
@Table(name = "history", indexes = {
    @Index(name = "idx_history_category", columnList = "category"),
    @Index(name = "idx_history_order", columnList = "display_order")
})
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class History {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 255)
    private String title;

    @Column(name = "title_kannada", length = 255)
    private String titleKannada;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String content;

    @Column(name = "content_kannada", columnDefinition = "TEXT")
    private String contentKannada;

    @Column(nullable = false, length = 50)
    private String category; // ORIGIN, TRADITION, EVENTS, ACHIEVEMENTS

    @Column(name = "image_url", length = 500)
    private String imageUrl;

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
