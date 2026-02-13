package com.sodematha.repository;

import com.sodematha.entity.Quiz;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface QuizRepository extends JpaRepository<Quiz, Long> {
    
    Page<Quiz> findByIsActiveTrueOrderByCreatedAtDesc(Pageable pageable);
    
    @Query("SELECT q FROM Quiz q WHERE q.isActive = true " +
           "AND (q.startDate IS NULL OR q.startDate <= :today) " +
           "AND (q.endDate IS NULL OR q.endDate >= :today)")
    List<Quiz> findActiveQuizzes(@Param("today") LocalDate today);
    
    List<Quiz> findByCategoryAndIsActiveTrue(String category);
}
