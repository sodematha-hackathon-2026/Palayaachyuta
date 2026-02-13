package com.sodematha.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

/**
 * Quiz - youth quiz competitions
 */
@Entity
@Table(name = "quizzes", indexes = {
    @Index(name = "idx_quiz_active", columnList = "is_active"),
    @Index(name = "idx_quiz_dates", columnList = "start_date, end_date")
})
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Quiz {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 255)
    private String title;

    @Column(name = "title_kannada", length = 255)
    private String titleKannada;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(name = "description_kannada", columnDefinition = "TEXT")
    private String descriptionKannada;

    @Column(nullable = false, length = 50)
    private String category; // GENERAL, SPIRITUAL, VEDAS, HISTORY

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private QuizDifficulty difficulty = QuizDifficulty.MEDIUM;

    @Column(name = "question_count", nullable = false)
    private Integer questionCount = 0;

    @Column(name = "time_limit", nullable = false)
    private Integer timeLimit = 30; // in minutes

    @Column(name = "total_points", nullable = false)
    private Integer totalPoints = 0;

    @Column(name = "is_active", nullable = false)
    private Boolean isActive = true;

    @Column(name = "start_date")
    private LocalDate startDate;

    @Column(name = "end_date")
    private LocalDate endDate;

    @Column(name = "image_url", length = 500)
    private String imageUrl;

    @OneToMany(mappedBy = "quiz", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    @Builder.Default
    private List<QuizQuestion> questions = new ArrayList<>();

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

    public enum QuizDifficulty {
        EASY,
        MEDIUM,
        HARD
    }
}
