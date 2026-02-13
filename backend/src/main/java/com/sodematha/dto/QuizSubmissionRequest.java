package com.sodematha.dto;

import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Map;

/**
 * Request DTO for quiz submission
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class QuizSubmissionRequest {
    
    @NotNull(message = "Quiz ID is required")
    private Long quizId;
    
    /**
     * Map of question ID to selected answer index (0-based)
     */
    @NotNull(message = "Answers are required")
    private Map<Long, Integer> answers;
    
    /**
     * Time taken to complete the quiz in seconds
     */
    private Integer timeTakenSeconds;
}
