package com.sodematha.service;

import com.sodematha.controller.admin.AdminQuizController.QuestionRequest;
import com.sodematha.controller.admin.AdminQuizController.QuizRequest;
import com.sodematha.entity.Quiz;
import com.sodematha.entity.QuizQuestion;
import com.sodematha.entity.QuizResult;
import com.sodematha.exception.ResourceNotFoundException;
import com.sodematha.repository.QuizQuestionRepository;
import com.sodematha.repository.QuizRepository;
import com.sodematha.repository.QuizResultRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

/**
 * Service for Quiz operations
 */
@Service
@RequiredArgsConstructor
@Slf4j
@Transactional
public class QuizService {

    private final QuizRepository quizRepository;
    private final QuizQuestionRepository questionRepository;
    private final QuizResultRepository resultRepository;

    // Public methods
    @Transactional(readOnly = true)
    public List<Quiz> getActiveQuizzes() {
        LocalDate today = LocalDate.now();
        return quizRepository.findActiveQuizzes(today);
    }

    @Transactional(readOnly = true)
    public Page<Quiz> getAllQuizzes(Pageable pageable) {
        return quizRepository.findByIsActiveTrueOrderByCreatedAtDesc(pageable);
    }

    @Transactional(readOnly = true)
    public Quiz getQuizById(Long id) {
        return quizRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Quiz not found: " + id));
    }

    @Transactional(readOnly = true)
    public List<QuizQuestion> getQuizQuestions(Long quizId) {
        return questionRepository.findByQuizIdOrderByQuestionOrderAsc(quizId);
    }

    public QuizResult submitQuiz(Long quizId, String userUid, List<?> answers, Integer timeTaken) {
        Quiz quiz = getQuizById(quizId);
        List<QuizQuestion> questions = getQuizQuestions(quizId);
        
        // Calculate score
        int correctAnswers = 0;
        int totalPoints = 0;
        
        for (Object answerObj : answers) {
            // Handle the answer format from controller
            @SuppressWarnings("unchecked")
            Map<String, Object> answer = answerObj instanceof Map ? (Map<String, Object>) answerObj : null;
            if (answer == null) continue;
            
            Long questionId = answer.get("questionId") != null ?
                    ((Number) answer.get("questionId")).longValue() : null;
            Integer selectedOption = answer.get("selectedOption") != null ?
                    ((Number) answer.get("selectedOption")).intValue() : null;
            
            if (questionId == null || selectedOption == null) continue;
            
            QuizQuestion question = questions.stream()
                    .filter(q -> q.getId().equals(questionId))
                    .findFirst()
                    .orElse(null);
            
            if (question != null && question.getCorrectOptionIndex().equals(selectedOption)) {
                correctAnswers++;
                totalPoints += question.getPoints();
            }
        }
        
        QuizResult result = new QuizResult();
        result.setQuiz(quiz);
        result.setUserUid(userUid);
        result.setScore(totalPoints);
        result.setTotalQuestions(questions.size());
        result.setCorrectAnswers(correctAnswers);
        result.setTimeTaken(timeTaken);
        result.setSubmittedAt(LocalDateTime.now());
        
        log.info("User {} submitted quiz {} with score {}/{}", userUid, quizId, totalPoints, questions.size() * 10);
        return resultRepository.save(result);
    }

    @Transactional(readOnly = true)
    public List<QuizResult> getLeaderboard(Long quizId, int limit) {
        return resultRepository.findTopScorers(quizId, Pageable.ofSize(limit));
    }

    @Transactional(readOnly = true)
    public QuizResult getUserResult(Long quizId, String userUid) {
        return resultRepository.findByQuizIdAndUserUid(quizId, userUid)
                .orElse(null);
    }

    @Transactional(readOnly = true)
    public List<QuizResult> getUserResults(String userUid) {
        return resultRepository.findByUserUidOrderBySubmittedAtDesc(userUid);
    }

    // Admin methods
    @Transactional(readOnly = true)
    public Page<Quiz> getAllQuizzesAdmin(Pageable pageable) {
        return quizRepository.findAll(pageable);
    }

    @Transactional(readOnly = true)
    public List<QuizQuestion> getQuizQuestionsAdmin(Long quizId) {
        return questionRepository.findByQuizIdOrderByQuestionOrderAsc(quizId);
    }

    public Quiz createQuiz(QuizRequest request) {
        Quiz quiz = new Quiz();
        mapQuizRequest(request, quiz);
        
        log.info("Creating quiz: {}", request.getTitle());
        return quizRepository.save(quiz);
    }

    public Quiz updateQuiz(Long id, QuizRequest request) {
        Quiz quiz = getQuizById(id);
        mapQuizRequest(request, quiz);
        
        log.info("Updating quiz: {}", id);
        return quizRepository.save(quiz);
    }

    public void deleteQuiz(Long id) {
        Quiz quiz = getQuizById(id);
        // Delete questions and results
        questionRepository.deleteByQuizId(id);
        resultRepository.deleteByQuizId(id);
        quizRepository.delete(quiz);
        log.info("Deleted quiz: {}", id);
    }

    public Quiz toggleActive(Long id) {
        Quiz quiz = getQuizById(id);
        quiz.setIsActive(!quiz.getIsActive());
        return quizRepository.save(quiz);
    }

    public QuizQuestion addQuestion(Long quizId, QuestionRequest request) {
        Quiz quiz = getQuizById(quizId);
        
        QuizQuestion question = new QuizQuestion();
        question.setQuiz(quiz);
        mapQuestionRequest(request, question);
        
        log.info("Adding question to quiz: {}", quizId);
        return questionRepository.save(question);
    }

    public QuizQuestion updateQuestion(Long id, QuestionRequest request) {
        QuizQuestion question = questionRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Question not found: " + id));
        mapQuestionRequest(request, question);
        
        return questionRepository.save(question);
    }

    public void deleteQuestion(Long id) {
        QuizQuestion question = questionRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Question not found: " + id));
        questionRepository.delete(question);
        log.info("Deleted question: {}", id);
    }

    private void mapQuizRequest(QuizRequest request, Quiz quiz) {
        if (request.getTitle() != null) quiz.setTitle(request.getTitle());
        if (request.getTitleKannada() != null) quiz.setTitleKannada(request.getTitleKannada());
        if (request.getDescription() != null) quiz.setDescription(request.getDescription());
        if (request.getDescriptionKannada() != null) quiz.setDescriptionKannada(request.getDescriptionKannada());
        if (request.getCategory() != null) quiz.setCategory(request.getCategory());
        if (request.getDifficulty() != null) quiz.setDifficulty(request.getDifficulty());
        if (request.getTimeLimit() != null) quiz.setTimeLimit(request.getTimeLimit());
        if (request.getStartDate() != null) quiz.setStartDate(request.getStartDate());
        if (request.getEndDate() != null) quiz.setEndDate(request.getEndDate());
        if (request.getImageUrl() != null) quiz.setImageUrl(request.getImageUrl());
        if (request.getIsActive() != null) quiz.setIsActive(request.getIsActive());
    }

    private void mapQuestionRequest(QuestionRequest request, QuizQuestion question) {
        if (request.getQuestion() != null) question.setQuestion(request.getQuestion());
        if (request.getQuestionKannada() != null) question.setQuestionKannada(request.getQuestionKannada());
        if (request.getOptions() != null) question.setOptions(request.getOptions());
        if (request.getOptionsKannada() != null) question.setOptionsKannada(request.getOptionsKannada());
        if (request.getCorrectOptionIndex() != null) question.setCorrectOptionIndex(request.getCorrectOptionIndex());
        if (request.getExplanation() != null) question.setExplanation(request.getExplanation());
        if (request.getExplanationKannada() != null) question.setExplanationKannada(request.getExplanationKannada());
        if (request.getPoints() != null) question.setPoints(request.getPoints());
        if (request.getQuestionOrder() != null) question.setQuestionOrder(request.getQuestionOrder());
        if (request.getImageUrl() != null) question.setImageUrl(request.getImageUrl());
    }
}
