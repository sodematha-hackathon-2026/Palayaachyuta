package com.sodematha.repository;

import com.sodematha.entity.Seva;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface SevaRepository extends JpaRepository<Seva, Long> {
    
    List<Seva> findByIsActiveTrueOrderByDisplayOrderAsc();
    
    List<Seva> findByCategoryAndIsActiveTrueOrderByDisplayOrderAsc(String category);
    
    List<Seva> findByIsActiveTrue();
}
