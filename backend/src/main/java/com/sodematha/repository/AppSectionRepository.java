package com.sodematha.repository;

import com.sodematha.entity.AppSection;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface AppSectionRepository extends JpaRepository<AppSection, Long> {
    
    Optional<AppSection> findBySectionName(String sectionName);
    
    boolean existsBySectionName(String sectionName);
}
