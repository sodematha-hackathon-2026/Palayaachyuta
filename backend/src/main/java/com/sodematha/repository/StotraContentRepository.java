package com.sodematha.repository;

import com.sodematha.entity.StotraContent;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

@Repository
public interface StotraContentRepository extends JpaRepository<StotraContent, Long> {
    
    Page<StotraContent> findByIsActiveTrueOrderByDisplayOrderAscCreatedAtDesc(Pageable pageable);
    
    Page<StotraContent> findByCategoryAndIsActiveTrueOrderByDisplayOrderAscCreatedAtDesc(
            String category, Pageable pageable);
    
    Page<StotraContent> findByIsFeaturedTrueAndIsActiveTrueOrderByDisplayOrderAsc(Pageable pageable);
    
    @Query(value = "SELECT * FROM stotras_content WHERE " +
            "search_vector @@ plainto_tsquery('english', :query) " +
            "AND is_active = true " +
            "ORDER BY ts_rank(search_vector, plainto_tsquery('english', :query)) DESC",
            nativeQuery = true)
    Page<StotraContent> searchStotras(@Param("query") String query, Pageable pageable);
}
