package com.sodematha.repository;

import com.sodematha.entity.Announcement;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface AnnouncementRepository extends JpaRepository<Announcement, Long> {
    
    @Query("SELECT a FROM Announcement a WHERE a.isActive = true " +
           "AND a.publishedAt <= :now " +
           "AND (a.expiresAt IS NULL OR a.expiresAt > :now) " +
           "ORDER BY a.isPinned DESC, a.publishedAt DESC")
    Page<Announcement> findActiveAnnouncements(@Param("now") LocalDateTime now, Pageable pageable);
    
    @Query("SELECT a FROM Announcement a WHERE a.isActive = true " +
           "AND a.publishedAt <= :now " +
           "AND (a.expiresAt IS NULL OR a.expiresAt > :now) " +
           "ORDER BY a.isPinned DESC, a.publishedAt DESC")
    List<Announcement> findLatestAnnouncements(@Param("now") LocalDateTime now, Pageable pageable);
    
    Page<Announcement> findByIsActiveTrueOrderByPublishedAtDesc(Pageable pageable);
    
    Page<Announcement> findByCategoryAndIsActiveTrueOrderByPublishedAtDesc(String category, Pageable pageable);
    
    @Query(value = "SELECT * FROM announcements WHERE " +
            "search_vector @@ plainto_tsquery('english', :query) " +
            "AND is_active = true " +
            "ORDER BY ts_rank(search_vector, plainto_tsquery('english', :query)) DESC",
            nativeQuery = true)
    Page<Announcement> searchAnnouncements(@Param("query") String query, Pageable pageable);
}
