package com.sodematha.repository;

import com.sodematha.entity.Guru;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface GuruRepository extends JpaRepository<Guru, Long> {
    
    List<Guru> findByIsActiveTrueOrderByDisplayOrderAsc();
    
    Optional<Guru> findByIsCurrentTrueAndIsActiveTrue();
    
    List<Guru> findByIsActiveTrue();
    
    List<Guru> findAllByOrderByDisplayOrderAsc();
}
