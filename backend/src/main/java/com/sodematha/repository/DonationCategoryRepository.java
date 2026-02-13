package com.sodematha.repository;

import com.sodematha.entity.DonationCategory;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface DonationCategoryRepository extends JpaRepository<DonationCategory, Long> {
    
    List<DonationCategory> findByIsActiveTrueOrderByDisplayOrderAsc();
}
