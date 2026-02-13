package com.sodematha.controller.admin;

import com.sodematha.dto.ApiResponse;
import com.sodematha.dto.AppSectionDTO;
import com.sodematha.dto.AppSectionRequest;
import com.sodematha.dto.AppSectionToggleRequest;
import com.sodematha.service.AppSectionService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * Admin controller for managing app sections
 */
@RestController
@RequestMapping("/api/admin/sections")
@RequiredArgsConstructor
@Tag(name = "Admin - App Sections", description = "Manage app section toggle/configuration")
@SecurityRequirement(name = "Bearer Authentication")
public class AdminAppSectionController {

    private final AppSectionService appSectionService;

    @GetMapping
    @Operation(summary = "Get all sections", description = "Retrieve all app sections")
    public ResponseEntity<ApiResponse<List<AppSectionDTO>>> getAllSections() {
        List<AppSectionDTO> sections = appSectionService.getAllSections();
        return ResponseEntity.ok(ApiResponse.success(sections));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get section by ID")
    public ResponseEntity<ApiResponse<AppSectionDTO>> getSectionById(@PathVariable Long id) {
        AppSectionDTO section = appSectionService.getSectionById(id);
        return ResponseEntity.ok(ApiResponse.success(section));
    }

    @GetMapping("/name/{sectionName}")
    @Operation(summary = "Get section by name")
    public ResponseEntity<ApiResponse<AppSectionDTO>> getSectionByName(@PathVariable String sectionName) {
        AppSectionDTO section = appSectionService.getSectionByName(sectionName);
        return ResponseEntity.ok(ApiResponse.success(section));
    }

    @PostMapping
    @Operation(summary = "Create or update section", description = "Create new section or update existing one")
    public ResponseEntity<ApiResponse<AppSectionDTO>> createOrUpdateSection(
            @Valid @RequestBody AppSectionRequest request,
            Authentication authentication) {
        
        String updatedBy = (String) authentication.getPrincipal(); // Firebase UID
        AppSectionDTO section = appSectionService.createOrUpdateSection(request, updatedBy);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success("Section saved successfully", section));
    }

    @PatchMapping("/{id}/toggle")
    @Operation(summary = "Toggle section enabled state", description = "Enable or disable a section by ID")
    public ResponseEntity<ApiResponse<AppSectionDTO>> toggleSection(
            @PathVariable Long id,
            @Valid @RequestBody AppSectionToggleRequest request,
            Authentication authentication) {
        
        String updatedBy = (String) authentication.getPrincipal();
        AppSectionDTO section = appSectionService.toggleSection(id, request.getIsEnabled(), updatedBy);
        return ResponseEntity.ok(ApiResponse.success("Section toggled successfully", section));
    }

    @PatchMapping("/name/{sectionName}/toggle")
    @Operation(summary = "Toggle section by name", description = "Enable or disable a section by name")
    public ResponseEntity<ApiResponse<AppSectionDTO>> toggleSectionByName(
            @PathVariable String sectionName,
            @Valid @RequestBody AppSectionToggleRequest request,
            Authentication authentication) {
        
        String updatedBy = (String) authentication.getPrincipal();
        AppSectionDTO section = appSectionService.toggleSectionByName(sectionName, request.getIsEnabled(), updatedBy);
        return ResponseEntity.ok(ApiResponse.success("Section toggled successfully", section));
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Delete section", description = "Remove a section configuration")
    public ResponseEntity<ApiResponse<Void>> deleteSection(@PathVariable Long id) {
        appSectionService.deleteSection(id);
        return ResponseEntity.ok(ApiResponse.success("Section deleted successfully", null));
    }

    @PostMapping("/initialize")
    @Operation(summary = "Initialize default sections", description = "Create default app sections if not exist")
    public ResponseEntity<ApiResponse<Void>> initializeDefaultSections() {
        appSectionService.initializeDefaultSections();
        return ResponseEntity.ok(ApiResponse.success("Default sections initialized", null));
    }
}
