package com.sodematha.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

/**
 * Stotra - Devotional hymns, prayers and songs
 * This entity stores complete stotra data synced with mobile app
 */
@Entity
@Table(name = "stotras", indexes = {
    @Index(name = "idx_stotra_category", columnList = "category"),
    @Index(name = "idx_stotra_subcategory", columnList = "subcategory"),
    @Index(name = "idx_stotra_active", columnList = "is_active"),
    @Index(name = "idx_stotra_featured", columnList = "featured")
})
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Stotra {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "stotra_id", unique = true, nullable = false, length = 50)
    private String stotraId; // String ID for mobile app compatibility (e.g., "1", "2")

    @Column(nullable = false, length = 255)
    private String title;

    @Column(name = "title_kannada", length = 255)
    private String titleKannada;

    @Column(name = "title_sanskrit", length = 255)
    private String titleSanskrit;

    @Column(length = 255)
    private String author;

    @Column(nullable = false, length = 20)
    private String category; // 'stotra' or 'song'

    @Column(length = 100)
    private String subcategory; // e.g., "Lakshmi Stotra", "Krishna Stotra"

    @Column(length = 20)
    private String duration; // MM:SS format

    @Column(name = "audio_url", length = 500)
    private String audioUrl; // e.g., "bundled://filename.mp3" or cloud URL

    @Column(length = 20)
    private String source; // 'local' or 'remote'

    @Column(name = "audio_source", length = 20)
    private String audioSource; // 'bundled' or 'cloud'

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(length = 500)
    private String benefits;

    @Column(nullable = false)
    private Boolean featured = false;

    @Column(name = "is_active", nullable = false)
    private Boolean isActive = true;

    @Column(name = "display_order")
    private Integer displayOrder = 0;

    @Column(name = "play_count")
    private Long playCount = 0L;

    @Column(name = "download_count")
    private Long downloadCount = 0L;

    @OneToMany(mappedBy = "stotra", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.EAGER)
    @OrderBy("verseNumber ASC")
    @Builder.Default
    private List<StotraVerse> verses = new ArrayList<>();

    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    @Column(name = "created_by", length = 128)
    private String createdBy;

    @Column(name = "updated_by", length = 128)
    private String updatedBy;

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
        if (isActive == null) isActive = true;
        if (featured == null) featured = false;
        if (playCount == null) playCount = 0L;
        if (downloadCount == null) downloadCount = 0L;
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }

    // Helper method to add verse
    public void addVerse(StotraVerse verse) {
        verses.add(verse);
        verse.setStotra(this);
    }

    // Helper method to remove verse
    public void removeVerse(StotraVerse verse) {
        verses.remove(verse);
        verse.setStotra(null);
    }

    // Helper method to clear all verses
    public void clearVerses() {
        verses.forEach(v -> v.setStotra(null));
        verses.clear();
    }
}
