package com.sodematha.controller;

import com.sodematha.dto.ApiResponse;
import com.sodematha.dto.PageResponse;
import com.sodematha.entity.Quiz;
import com.sodematha.entity.QuizQuestion;
import com.sodematha.entity.QuizResult;
import com.sodematha.service.QuizService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;
import java.util.List;
import java.util.Map;

/**
 * REST API controller for Quiz management
 */
@RestController
@RequestMapping("/api/quiz")
@RequiredArgsConstructor
@Tag(name = "Quiz", description = "Youth quiz competition endpoints")
public class QuizController {

    private final QuizService quizService;

    @GetMapping
    @Operation(summary = "Get all quizzes", description = "Returns paginated list of quizzes")
    public ResponseEntity<ApiResponse<PageResponse<Quiz>>> getAll(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        Page<Quiz> quizPage = quizService.getAllQuizzes(PageRequest.of(page, size));
        return ResponseEntity.ok(ApiResponse.success(PageResponse.from(quizPage)));
    }

    @GetMapping("/active")
    @Operation(summary = "Get active quizzes", description = "Returns currently active quizzes")
    public ResponseEntity<ApiResponse<List<Quiz>>> getActive() {
        List<Quiz> quizzes = quizService.getActiveQuizzes();
        return ResponseEntity.ok(ApiResponse.success(quizzes));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get quiz with questions", description = "Returns quiz details with questions")
    public ResponseEntity<ApiResponse<Map<String, Object>>> getById(@PathVariable Long id) {
        Quiz quiz = quizService.getQuizById(id);
        List<QuizQuestion> questions = quizService.getQuizQuestions(id);
        
        // Remove correct answers for client
        questions.forEach(q -> q.setCorrectOptionIndex(null));
        
        return ResponseEntity.ok(ApiResponse.success(Map.of(
            "quiz", quiz,
            "questions", questions
        )));
    }

    @PostMapping("/{id}/submit")
    @Operation(summary = "Submit quiz answers", description = "Submit answers and get results")
    public ResponseEntity<ApiResponse<QuizResult>> submitQuiz(
            @PathVariable Long id,
            Authentication authentication,
            @Valid @RequestBody QuizSubmitRequest request) {
        String userUid = authentication.getName();
        QuizResult result = quizService.submitQuiz(id, userUid, request.getAnswers(), request.getTimeTaken());
        return ResponseEntity.ok(ApiResponse.success(result));
    }

    @GetMapping("/leaderboard")
    @Operation(summary = "Get leaderboard", description = "Returns quiz leaderboard")
    public ResponseEntity<ApiResponse<List<QuizResult>>> getLeaderboard(
            @RequestParam(required = false) Long quizId,
            @RequestParam(defaultValue = "50") int limit) {
        List<QuizResult> leaderboard = quizService.getLeaderboard(quizId, limit);
        return ResponseEntity.ok(ApiResponse.success(leaderboard));
    }

    @GetMapping("/my-results")
    @Operation(summary = "Get my results", description = "Returns current user's quiz results")
    public ResponseEntity<ApiResponse<List<QuizResult>>> getMyResults(Authentication authentication) {
        String userUid = authentication.getName();
        List<QuizResult> results = quizService.getUserResults(userUid);
        return ResponseEntity.ok(ApiResponse.success(results));
    }

    // Request DTO for quiz submission
    @lombok.Data
    public static class QuizSubmitRequest {
        private List<AnswerRequest> answers;
        private Integer timeTaken; // in seconds

        @lombok.Data
        public static class AnswerRequest {
            private Long questionId;
            private Integer selectedOption;
        }
    }
}
