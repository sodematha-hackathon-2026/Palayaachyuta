package com.sodematha.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * StotraVerse - Individual verses of a stotra in multiple languages
 */
@Entity
@Table(name = "stotra_verses", indexes = {
    @Index(name = "idx_verse_stotra", columnList = "stotra_id"),
    @Index(name = "idx_verse_number", columnList = "verse_number")
})
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class StotraVerse {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "stotra_id", nullable = false)
    @JsonIgnore
    private Stotra stotra;

    @Column(name = "verse_number", nullable = false)
    private Integer verseNumber;

    @Column(name = "kannada_text", columnDefinition = "TEXT")
    private String kannadaText;

    @Column(name = "english_text", columnDefinition = "TEXT")
    private String englishText;

    @Column(name = "sanskrit_text", columnDefinition = "TEXT")
    private String sanskritText;

    // For timed lyrics support (optional)
    @Column(name = "start_time_seconds")
    private Double startTimeSeconds;

    @Column(name = "end_time_seconds")
    private Double endTimeSeconds;
}
