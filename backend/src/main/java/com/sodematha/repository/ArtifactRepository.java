package com.sodematha.repository;

import com.sodematha.entity.Artifact;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

@Repository
public interface ArtifactRepository extends JpaRepository<Artifact, Long> {
    
    Page<Artifact> findByIsActiveTrue(Pageable pageable);
    
    Page<Artifact> findByCategoryAndIsActiveTrue(String category, Pageable pageable);
    
    Page<Artifact> findByLanguageAndIsActiveTrue(String language, Pageable pageable);
    
    @Query(value = "SELECT * FROM artifacts WHERE " +
            "search_vector @@ plainto_tsquery('english', :query) " +
            "AND is_active = true " +
            "ORDER BY ts_rank(search_vector, plainto_tsquery('english', :query)) DESC",
            nativeQuery = true)
    Page<Artifact> searchArtifacts(@Param("query") String query, Pageable pageable);
}
