package com.sodematha.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.Map;

/**
 * DTO for user profile stored in Firestore
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class UserProfileDTO {
    
    private String uid; // Firebase UID
    private String email;
    private String displayName;
    private String phoneNumber;
    private String photoUrl;
    
    // Additional profile fields
    private String address;
    private String city;
    private String state;
    private String country;
    private String postalCode;
    
    // Preferences
    private String language; // en, kn, hi
    private Boolean notificationsEnabled;
    
    // Timestamps
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    
    // Additional metadata
    private Map<String, Object> metadata;
}
