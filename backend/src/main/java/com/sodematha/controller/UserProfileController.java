package com.sodematha.controller;

import com.sodematha.dto.UserProfileDTO;
import com.sodematha.dto.UserProfileRequest;
import com.sodematha.service.UserProfileService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;
import java.util.List;

/**
 * REST API controller for user profile management
 */
@RestController
@RequestMapping("/api/user/profile")
@RequiredArgsConstructor
@Tag(name = "User Profile", description = "User profile management endpoints")
public class UserProfileController {

    private final UserProfileService userProfileService;

    @GetMapping
    @Operation(summary = "Get current user profile")
    public ResponseEntity<UserProfileDTO> getCurrentUserProfile(Authentication authentication) {
        String uid = authentication.getName(); // Firebase UID from security context
        UserProfileDTO profile = userProfileService.getUserProfile(uid);
        return ResponseEntity.ok(profile);
    }

    @GetMapping("/{uid}")
    @Operation(summary = "Get user profile by UID")
    public ResponseEntity<UserProfileDTO> getUserProfile(@PathVariable String uid) {
        UserProfileDTO profile = userProfileService.getUserProfile(uid);
        return ResponseEntity.ok(profile);
    }

    @PostMapping
    @Operation(summary = "Create or update user profile")
    public ResponseEntity<UserProfileDTO> createOrUpdateProfile(
            Authentication authentication,
            @Valid @RequestBody UserProfileRequest request) {
        String uid = authentication.getName();
        UserProfileDTO profile = userProfileService.createOrUpdateProfile(uid, request);
        return ResponseEntity.status(HttpStatus.CREATED).body(profile);
    }

    @PutMapping
    @Operation(summary = "Update current user profile")
    public ResponseEntity<UserProfileDTO> updateCurrentUserProfile(
            Authentication authentication,
            @Valid @RequestBody UserProfileRequest request) {
        String uid = authentication.getName();
        UserProfileDTO profile = userProfileService.createOrUpdateProfile(uid, request);
        return ResponseEntity.ok(profile);
    }

    @DeleteMapping
    @Operation(summary = "Delete current user profile")
    public ResponseEntity<Void> deleteCurrentUserProfile(Authentication authentication) {
        String uid = authentication.getName();
        userProfileService.deleteProfile(uid);
        return ResponseEntity.noContent().build();
    }
}
