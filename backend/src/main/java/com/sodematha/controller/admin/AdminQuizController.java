package com.sodematha.controller.admin;

import com.sodematha.dto.ApiResponse;
import com.sodematha.dto.PageResponse;
import com.sodematha.entity.Quiz;
import com.sodematha.entity.QuizQuestion;
import com.sodematha.service.QuizService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;
import java.time.LocalDate;
import java.util.List;

/**
 * Admin controller for Quiz management
 */
@RestController
@RequestMapping("/api/admin/quiz")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
@Tag(name = "Admin - Quiz", description = "Admin quiz management endpoints")
public class AdminQuizController {

    private final QuizService quizService;

    @GetMapping
    @Operation(summary = "Get all quizzes (admin)")
    public ResponseEntity<ApiResponse<PageResponse<Quiz>>> getAll(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        Page<Quiz> quizPage = quizService.getAllQuizzesAdmin(PageRequest.of(page, size));
        return ResponseEntity.ok(ApiResponse.success(PageResponse.from(quizPage)));
    }

    @PostMapping
    @Operation(summary = "Create quiz")
    public ResponseEntity<ApiResponse<Quiz>> create(@Valid @RequestBody QuizRequest request) {
        Quiz quiz = quizService.createQuiz(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.success(quiz));
    }

    @PutMapping("/{id}")
    @Operation(summary = "Update quiz")
    public ResponseEntity<ApiResponse<Quiz>> update(
            @PathVariable Long id,
            @Valid @RequestBody QuizRequest request) {
        Quiz quiz = quizService.updateQuiz(id, request);
        return ResponseEntity.ok(ApiResponse.success(quiz));
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Delete quiz")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        quizService.deleteQuiz(id);
        return ResponseEntity.noContent().build();
    }

    @PatchMapping("/{id}/toggle")
    @Operation(summary = "Toggle quiz active status")
    public ResponseEntity<ApiResponse<Quiz>> toggleActive(@PathVariable Long id) {
        Quiz quiz = quizService.toggleActive(id);
        return ResponseEntity.ok(ApiResponse.success(quiz));
    }

    // Question management
    @GetMapping("/{quizId}/questions")
    @Operation(summary = "Get quiz questions")
    public ResponseEntity<ApiResponse<List<QuizQuestion>>> getQuestions(@PathVariable Long quizId) {
        List<QuizQuestion> questions = quizService.getQuizQuestionsAdmin(quizId);
        return ResponseEntity.ok(ApiResponse.success(questions));
    }

    @PostMapping("/{quizId}/questions")
    @Operation(summary = "Add question to quiz")
    public ResponseEntity<ApiResponse<QuizQuestion>> addQuestion(
            @PathVariable Long quizId,
            @Valid @RequestBody QuestionRequest request) {
        QuizQuestion question = quizService.addQuestion(quizId, request);
        return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.success(question));
    }

    @PutMapping("/questions/{id}")
    @Operation(summary = "Update question")
    public ResponseEntity<ApiResponse<QuizQuestion>> updateQuestion(
            @PathVariable Long id,
            @Valid @RequestBody QuestionRequest request) {
        QuizQuestion question = quizService.updateQuestion(id, request);
        return ResponseEntity.ok(ApiResponse.success(question));
    }

    @DeleteMapping("/questions/{id}")
    @Operation(summary = "Delete question")
    public ResponseEntity<Void> deleteQuestion(@PathVariable Long id) {
        quizService.deleteQuestion(id);
        return ResponseEntity.noContent().build();
    }

    // Request DTOs
    @lombok.Data
    public static class QuizRequest {
        private String title;
        private String titleKannada;
        private String description;
        private String descriptionKannada;
        private String category;
        private Quiz.QuizDifficulty difficulty = Quiz.QuizDifficulty.MEDIUM;
        private Integer timeLimit = 30;
        private LocalDate startDate;
        private LocalDate endDate;
        private String imageUrl;
        private Boolean isActive = true;
    }

    @lombok.Data
    public static class QuestionRequest {
        private String question;
        private String questionKannada;
        private String options; // JSON array
        private String optionsKannada;
        private Integer correctOptionIndex;
        private String explanation;
        private String explanationKannada;
        private Integer points = 10;
        private Integer questionOrder;
        private String imageUrl;
    }
}
