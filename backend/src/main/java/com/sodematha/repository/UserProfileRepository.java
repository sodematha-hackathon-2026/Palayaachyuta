package com.sodematha.repository;

import com.sodematha.entity.UserProfile;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface UserProfileRepository extends JpaRepository<UserProfile, Long> {
    
    Optional<UserProfile> findByUid(String uid);
    
    Optional<UserProfile> findByEmail(String email);
    
    Optional<UserProfile> findByPhoneNumber(String phoneNumber);
    
    boolean existsByUid(String uid);
    
    boolean existsByEmail(String email);
}
