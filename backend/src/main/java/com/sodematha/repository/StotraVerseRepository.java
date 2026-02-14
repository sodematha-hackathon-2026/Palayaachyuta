package com.sodematha.repository;

import com.sodematha.entity.StotraVerse;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * Repository for StotraVerse entity
 */
@Repository
public interface StotraVerseRepository extends JpaRepository<StotraVerse, Long> {

    // Find verses by stotra ID ordered by verse number
    List<StotraVerse> findByStotraIdOrderByVerseNumberAsc(Long stotraId);

    // Delete all verses for a stotra
    @Modifying
    @Query("DELETE FROM StotraVerse v WHERE v.stotra.id = :stotraId")
    void deleteByStotraId(@Param("stotraId") Long stotraId);

    // Count verses for a stotra
    long countByStotraId(Long stotraId);
}
