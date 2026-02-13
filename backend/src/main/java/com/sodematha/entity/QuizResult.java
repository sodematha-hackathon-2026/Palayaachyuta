package com.sodematha.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

/**
 * QuizResult - user quiz submissions and scores
 */
@Entity
@Table(name = "quiz_results", indexes = {
    @Index(name = "idx_result_user", columnList = "user_uid"),
    @Index(name = "idx_result_quiz", columnList = "quiz_id"),
    @Index(name = "idx_result_score", columnList = "score")
})
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class QuizResult {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "quiz_id", nullable = false)
    private Quiz quiz;

    @Column(name = "user_uid", nullable = false, length = 128)
    private String userUid;

    @Column(name = "user_name", length = 100)
    private String userName;

    @Column(nullable = false)
    private Integer score = 0;

    @Column(name = "total_points", nullable = false)
    private Integer totalPoints;

    @Column(name = "correct_answers", nullable = false)
    private Integer correctAnswers = 0;

    @Column(name = "total_questions", nullable = false)
    private Integer totalQuestions;

    @Column(name = "time_taken", nullable = false)
    private Integer timeTaken; // in seconds

    @Column(columnDefinition = "TEXT")
    private String answers; // JSON of user answers

    @Column(name = "submitted_at", nullable = false)
    private LocalDateTime submittedAt;

    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        submittedAt = LocalDateTime.now();
    }
}
