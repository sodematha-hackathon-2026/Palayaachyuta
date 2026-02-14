package com.sodematha.repository;

import com.sodematha.entity.Stotra;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

/**
 * Repository for Stotra entity
 */
@Repository
public interface StotraRepository extends JpaRepository<Stotra, Long> {

    // Find by stotraId (string ID for mobile compatibility)
    Optional<Stotra> findByStotraId(String stotraId);

    // Check if stotraId exists
    boolean existsByStotraId(String stotraId);

    // Get all active stotras ordered by display order
    List<Stotra> findByIsActiveTrueOrderByDisplayOrderAscIdAsc();

    // Get all active stotras with pagination
    Page<Stotra> findByIsActiveTrue(Pageable pageable);

    // Get stotras by category
    List<Stotra> findByCategoryAndIsActiveTrueOrderByDisplayOrderAsc(String category);

    // Get stotras by subcategory
    List<Stotra> findBySubcategoryAndIsActiveTrueOrderByDisplayOrderAsc(String subcategory);

    // Get featured stotras
    List<Stotra> findByFeaturedTrueAndIsActiveTrueOrderByDisplayOrderAsc();

    // Search stotras by title (case-insensitive)
    @Query("SELECT s FROM Stotra s WHERE s.isActive = true AND " +
           "(LOWER(s.title) LIKE LOWER(CONCAT('%', :query, '%')) OR " +
           "LOWER(s.titleKannada) LIKE LOWER(CONCAT('%', :query, '%')) OR " +
           "LOWER(s.titleSanskrit) LIKE LOWER(CONCAT('%', :query, '%')) OR " +
           "LOWER(s.author) LIKE LOWER(CONCAT('%', :query, '%')))")
    List<Stotra> searchStotras(@Param("query") String query);

    // Get stotras updated after a certain time (for sync)
    List<Stotra> findByUpdatedAtAfterOrderByUpdatedAtDesc(LocalDateTime timestamp);

    // Count active stotras
    long countByIsActiveTrue();

    // Count by category
    long countByCategoryAndIsActiveTrue(String category);

    // Get distinct categories
    @Query("SELECT DISTINCT s.category FROM Stotra s WHERE s.isActive = true")
    List<String> findDistinctCategories();

    // Get distinct subcategories
    @Query("SELECT DISTINCT s.subcategory FROM Stotra s WHERE s.isActive = true AND s.subcategory IS NOT NULL")
    List<String> findDistinctSubcategories();

    // Increment play count
    @Modifying
    @Query("UPDATE Stotra s SET s.playCount = s.playCount + 1 WHERE s.id = :id")
    void incrementPlayCount(@Param("id") Long id);

    // Increment download count
    @Modifying
    @Query("UPDATE Stotra s SET s.downloadCount = s.downloadCount + 1 WHERE s.id = :id")
    void incrementDownloadCount(@Param("id") Long id);

    // Get max stotraId number for auto-generation (native query for PostgreSQL regex)
    @Query(value = "SELECT MAX(CAST(stotra_id AS INTEGER)) FROM stotras WHERE stotra_id ~ '^[0-9]+$'", nativeQuery = true)
    Integer findMaxNumericStotraId();

    // Admin queries with pagination
    Page<Stotra> findAllByOrderByDisplayOrderAscIdAsc(Pageable pageable);

    // Search for admin (includes inactive)
    @Query("SELECT s FROM Stotra s WHERE " +
           "LOWER(s.title) LIKE LOWER(CONCAT('%', :query, '%')) OR " +
           "LOWER(s.titleKannada) LIKE LOWER(CONCAT('%', :query, '%')) OR " +
           "LOWER(s.author) LIKE LOWER(CONCAT('%', :query, '%'))")
    Page<Stotra> searchAllStotras(@Param("query") String query, Pageable pageable);
}
