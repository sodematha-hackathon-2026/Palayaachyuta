package com.sodematha.repository;

import com.sodematha.entity.History;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface HistoryRepository extends JpaRepository<History, Long> {
    
    Page<History> findByIsActiveTrueOrderByDisplayOrderAsc(Pageable pageable);
    
    List<History> findByIsActiveTrueOrderByDisplayOrderAsc();
    
    List<History> findByCategoryAndIsActiveTrueOrderByDisplayOrderAsc(String category);
    
    @Query("SELECT DISTINCT h.category FROM History h WHERE h.isActive = true")
    List<String> findAllCategories();
}
