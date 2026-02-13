package com.sodematha.repository;

import com.sodematha.entity.QuizResult;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface QuizResultRepository extends JpaRepository<QuizResult, Long> {
    
    List<QuizResult> findByUserUidOrderBySubmittedAtDesc(String userUid);
    
    Optional<QuizResult> findByQuizIdAndUserUid(Long quizId, String userUid);
    
    @Query("SELECT qr FROM QuizResult qr WHERE qr.quiz.id = :quizId " +
           "ORDER BY qr.score DESC, qr.timeTaken ASC")
    List<QuizResult> findTopScorers(@Param("quizId") Long quizId, Pageable pageable);
    
    @Query("SELECT qr FROM QuizResult qr ORDER BY qr.score DESC, qr.timeTaken ASC")
    List<QuizResult> findGlobalLeaderboard(Pageable pageable);
    
    boolean existsByQuizIdAndUserUid(Long quizId, String userUid);
    
    @Modifying
    @Query("DELETE FROM QuizResult q WHERE q.quiz.id = :quizId")
    void deleteByQuizId(Long quizId);
}
