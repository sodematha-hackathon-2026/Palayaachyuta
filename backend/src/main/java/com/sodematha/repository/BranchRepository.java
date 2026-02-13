package com.sodematha.repository;

import com.sodematha.entity.Branch;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

@Repository
public interface BranchRepository extends JpaRepository<Branch, Long> {
    
    Page<Branch> findByIsActiveTrue(Pageable pageable);
    
    Page<Branch> findByIsActiveTrueOrderByIsMainDescNameAsc(Pageable pageable);
    
    List<Branch> findByIsActiveTrueOrderByIsMainDescNameAsc();
    
    List<Branch> findByStateAndIsActiveTrueOrderByCity(String state);
    
    List<Branch> findByStateAndIsActiveTrueOrderByNameAsc(String state);
    
    List<Branch> findByCityAndIsActiveTrue(String city);
    
    Optional<Branch> findByIsMainTrueAndIsActiveTrue();
    
    @Query("SELECT b FROM Branch b WHERE b.isActive = true " +
           "AND (LOWER(b.name) LIKE LOWER(CONCAT('%', :query, '%')) " +
           "OR LOWER(b.city) LIKE LOWER(CONCAT('%', :query, '%')))")
    List<Branch> searchByNameOrCity(@Param("query") String query);
    
    @Query(value = "SELECT *, " +
           "(6371 * acos(cos(radians(:lat)) * cos(radians(latitude)) * " +
           "cos(radians(longitude) - radians(:lng)) + sin(radians(:lat)) * " +
           "sin(radians(latitude)))) AS distance " +
           "FROM branches WHERE is_active = true " +
           "HAVING distance < :radius ORDER BY distance",
           nativeQuery = true)
    List<Branch> findNearbyBranches(
            @Param("lat") BigDecimal latitude,
            @Param("lng") BigDecimal longitude,
            @Param("radius") double radiusKm);
}
