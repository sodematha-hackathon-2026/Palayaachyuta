package com.sodematha.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

/**
 * QuizQuestion - individual quiz questions
 */
@Entity
@Table(name = "quiz_questions", indexes = {
    @Index(name = "idx_question_quiz", columnList = "quiz_id"),
    @Index(name = "idx_question_order", columnList = "question_order")
})
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class QuizQuestion {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "quiz_id", nullable = false)
    private Quiz quiz;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String question;

    @Column(name = "question_kannada", columnDefinition = "TEXT")
    private String questionKannada;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String options; // JSON array of options

    @Column(name = "options_kannada", columnDefinition = "TEXT")
    private String optionsKannada;

    @Column(name = "correct_option_index", nullable = false)
    private Integer correctOptionIndex;

    @Column(columnDefinition = "TEXT")
    private String explanation;

    @Column(name = "explanation_kannada", columnDefinition = "TEXT")
    private String explanationKannada;

    @Column(nullable = false)
    private Integer points = 10;

    @Column(name = "question_order", nullable = false)
    private Integer questionOrder = 0;

    @Column(name = "image_url", length = 500)
    private String imageUrl;

    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
    }
}
