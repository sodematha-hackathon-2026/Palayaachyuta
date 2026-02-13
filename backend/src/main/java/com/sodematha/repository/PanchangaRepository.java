package com.sodematha.repository;

import com.sodematha.entity.Panchanga;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
public interface PanchangaRepository extends JpaRepository<Panchanga, Long> {
    
    Optional<Panchanga> findByPanchangaDate(LocalDate date);
    
    List<Panchanga> findByPanchangaDateBetweenOrderByPanchangaDateAsc(
            LocalDate startDate, LocalDate endDate);
    
    @Query("SELECT p FROM Panchanga p WHERE p.festivalName IS NOT NULL " +
           "AND p.panchangaDate >= :fromDate ORDER BY p.panchangaDate ASC")
    List<Panchanga> findUpcomingFestivals(LocalDate fromDate);
    
    @Query("SELECT p FROM Panchanga p WHERE p.festivalName IS NOT NULL " +
           "AND p.panchangaDate BETWEEN :fromDate AND :toDate ORDER BY p.panchangaDate ASC")
    List<Panchanga> findUpcomingFestivals(LocalDate fromDate, LocalDate toDate);
}
