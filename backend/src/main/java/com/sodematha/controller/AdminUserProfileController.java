package com.sodematha.controller;

import com.sodematha.dto.UserProfileDTO;
import com.sodematha.service.UserProfileService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * Admin REST API controller for user profile management
 */
@RestController
@RequestMapping("/api/admin/users")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
@Tag(name = "Admin - User Management", description = "Admin endpoints for user profile management")
public class AdminUserProfileController {

    private final UserProfileService userProfileService;

    @GetMapping
    @Operation(summary = "Get all user profiles")
    public ResponseEntity<List<UserProfileDTO>> getAllProfiles(
            @RequestParam(defaultValue = "100") int limit) {
        List<UserProfileDTO> profiles = userProfileService.getAllProfiles(limit);
        return ResponseEntity.ok(profiles);
    }

    @GetMapping("/search")
    @Operation(summary = "Search users by email")
    public ResponseEntity<List<UserProfileDTO>> searchByEmail(
            @RequestParam String email,
            @RequestParam(defaultValue = "50") int limit) {
        List<UserProfileDTO> profiles = userProfileService.searchByEmail(email, limit);
        return ResponseEntity.ok(profiles);
    }

    @GetMapping("/{uid}")
    @Operation(summary = "Get user profile by UID")
    public ResponseEntity<UserProfileDTO> getUserProfile(@PathVariable String uid) {
        UserProfileDTO profile = userProfileService.getUserProfile(uid);
        return ResponseEntity.ok(profile);
    }

    @DeleteMapping("/{uid}")
    @Operation(summary = "Delete user profile")
    public ResponseEntity<Void> deleteUserProfile(@PathVariable String uid) {
        userProfileService.deleteProfile(uid);
        return ResponseEntity.noContent().build();
    }
}
