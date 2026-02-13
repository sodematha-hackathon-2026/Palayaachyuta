package com.sodematha.service;

import com.google.cloud.firestore.*;
import com.sodematha.dto.UserProfileDTO;
import com.sodematha.dto.UserProfileRequest;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.*;
import java.util.concurrent.ExecutionException;

/**
 * Service for managing user profiles in Firestore
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class UserProfileService {

    private final Firestore firestore;
    private static final String COLLECTION_USERS = "users";

    /**
     * Get user profile by UID
     */
    public UserProfileDTO getUserProfile(String uid) {
        try {
            DocumentReference docRef = firestore.collection(COLLECTION_USERS).document(uid);
            DocumentSnapshot document = docRef.get().get();
            
            if (!document.exists()) {
                throw new IllegalArgumentException("User profile not found: " + uid);
            }
            
            return mapToDTO(uid, document.getData());
        } catch (InterruptedException | ExecutionException e) {
            log.error("Error fetching user profile: {}", uid, e);
            throw new RuntimeException("Failed to fetch user profile", e);
        }
    }

    /**
     * Create or update user profile
     */
    public UserProfileDTO createOrUpdateProfile(String uid, UserProfileRequest request) {
        try {
            DocumentReference docRef = firestore.collection(COLLECTION_USERS).document(uid);
            
            Map<String, Object> userData = new HashMap<>();
            userData.put("uid", uid);
            userData.put("email", request.getEmail());
            userData.put("updatedAt", LocalDateTime.now().toString());
            
            if (request.getDisplayName() != null) {
                userData.put("displayName", request.getDisplayName());
            }
            if (request.getPhoneNumber() != null) {
                userData.put("phoneNumber", request.getPhoneNumber());
            }
            if (request.getAddress() != null) {
                userData.put("address", request.getAddress());
            }
            if (request.getCity() != null) {
                userData.put("city", request.getCity());
            }
            if (request.getState() != null) {
                userData.put("state", request.getState());
            }
            if (request.getCountry() != null) {
                userData.put("country", request.getCountry());
            }
            if (request.getPostalCode() != null) {
                userData.put("postalCode", request.getPostalCode());
            }
            if (request.getLanguage() != null) {
                userData.put("language", request.getLanguage());
            }
            if (request.getNotificationsEnabled() != null) {
                userData.put("notificationsEnabled", request.getNotificationsEnabled());
            }
            
            // Check if document exists
            DocumentSnapshot existing = docRef.get().get();
            if (!existing.exists()) {
                userData.put("createdAt", LocalDateTime.now().toString());
                log.info("Creating new user profile: {}", uid);
            } else {
                log.info("Updating user profile: {}", uid);
            }
            
            docRef.set(userData, SetOptions.merge()).get();
            
            return getUserProfile(uid);
        } catch (InterruptedException | ExecutionException e) {
            log.error("Error creating/updating user profile: {}", uid, e);
            throw new RuntimeException("Failed to save user profile", e);
        }
    }

    /**
     * Delete user profile
     */
    public void deleteProfile(String uid) {
        try {
            firestore.collection(COLLECTION_USERS).document(uid).delete().get();
            log.info("Deleted user profile: {}", uid);
        } catch (InterruptedException | ExecutionException e) {
            log.error("Error deleting user profile: {}", uid, e);
            throw new RuntimeException("Failed to delete user profile", e);
        }
    }

    /**
     * Get all user profiles (admin only)
     */
    public List<UserProfileDTO> getAllProfiles(int limit) {
        try {
            Query query = firestore.collection(COLLECTION_USERS)
                    .orderBy("createdAt", Query.Direction.DESCENDING)
                    .limit(limit);
            
            QuerySnapshot querySnapshot = query.get().get();
            List<UserProfileDTO> profiles = new ArrayList<>();
            
            for (DocumentSnapshot doc : querySnapshot.getDocuments()) {
                profiles.add(mapToDTO(doc.getId(), doc.getData()));
            }
            
            return profiles;
        } catch (InterruptedException | ExecutionException e) {
            log.error("Error fetching all user profiles", e);
            throw new RuntimeException("Failed to fetch user profiles", e);
        }
    }

    /**
     * Search users by email
     */
    public List<UserProfileDTO> searchByEmail(String emailQuery, int limit) {
        try {
            Query query = firestore.collection(COLLECTION_USERS)
                    .whereGreaterThanOrEqualTo("email", emailQuery)
                    .whereLessThanOrEqualTo("email", emailQuery + "\uf8ff")
                    .limit(limit);
            
            QuerySnapshot querySnapshot = query.get().get();
            List<UserProfileDTO> profiles = new ArrayList<>();
            
            for (DocumentSnapshot doc : querySnapshot.getDocuments()) {
                profiles.add(mapToDTO(doc.getId(), doc.getData()));
            }
            
            return profiles;
        } catch (InterruptedException | ExecutionException e) {
            log.error("Error searching users by email: {}", emailQuery, e);
            throw new RuntimeException("Failed to search users", e);
        }
    }

    // Helper method to map Firestore data to DTO
    @SuppressWarnings("unchecked")
    private UserProfileDTO mapToDTO(String uid, Map<String, Object> data) {
        if (data == null) {
            return null;
        }
        
        return UserProfileDTO.builder()
                .uid(uid)
                .email((String) data.get("email"))
                .displayName((String) data.get("displayName"))
                .phoneNumber((String) data.get("phoneNumber"))
                .photoUrl((String) data.get("photoUrl"))
                .address((String) data.get("address"))
                .city((String) data.get("city"))
                .state((String) data.get("state"))
                .country((String) data.get("country"))
                .postalCode((String) data.get("postalCode"))
                .language((String) data.get("language"))
                .notificationsEnabled((Boolean) data.get("notificationsEnabled"))
                .createdAt(parseDateTime((String) data.get("createdAt")))
                .updatedAt(parseDateTime((String) data.get("updatedAt")))
                .metadata((Map<String, Object>) data.get("metadata"))
                .build();
    }

    private LocalDateTime parseDateTime(String dateStr) {
        if (dateStr == null) return null;
        try {
            return LocalDateTime.parse(dateStr);
        } catch (Exception e) {
            return null;
        }
    }
}
