package com.sodematha.controller.admin;

import com.sodematha.dto.ApiResponse;
import com.sodematha.dto.ArtifactDTO;
import com.sodematha.dto.ArtifactRequest;
import com.sodematha.dto.PageResponse;
import com.sodematha.service.ArtifactService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

/**
 * Admin controller for managing artifacts
 */
@RestController
@RequestMapping("/api/admin/artifacts")
@RequiredArgsConstructor
@Tag(name = "Admin - Artifacts", description = "Artifact management APIs")
@SecurityRequirement(name = "Bearer Authentication")
public class AdminArtifactController {

    private final ArtifactService artifactService;

    @GetMapping
    @Operation(summary = "Get all artifacts", description = "Retrieve paginated list of artifacts")
    public ResponseEntity<ApiResponse<PageResponse<ArtifactDTO>>> getAllArtifacts(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size,
            @RequestParam(required = false) String category) {
        
        PageResponse<ArtifactDTO> artifacts = artifactService.getAllArtifacts(page, size, category);
        return ResponseEntity.ok(ApiResponse.success(artifacts));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get artifact by ID")
    public ResponseEntity<ApiResponse<ArtifactDTO>> getArtifactById(@PathVariable Long id) {
        ArtifactDTO artifact = artifactService.getArtifactById(id);
        return ResponseEntity.ok(ApiResponse.success(artifact));
    }

    @PostMapping
    @Operation(summary = "Create new artifact")
    public ResponseEntity<ApiResponse<ArtifactDTO>> createArtifact(
            @Valid @RequestBody ArtifactRequest request,
            Authentication authentication) {
        
        String createdBy = (String) authentication.getPrincipal(); // Firebase UID
        ArtifactDTO created = artifactService.createArtifact(request, createdBy);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success("Artifact created successfully", created));
    }

    @PutMapping("/{id}")
    @Operation(summary = "Update artifact")
    public ResponseEntity<ApiResponse<ArtifactDTO>> updateArtifact(
            @PathVariable Long id,
            @Valid @RequestBody ArtifactRequest request) {
        
        ArtifactDTO updated = artifactService.updateArtifact(id, request);
        return ResponseEntity.ok(ApiResponse.success("Artifact updated successfully", updated));
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Delete artifact (soft delete)")
    public ResponseEntity<ApiResponse<Void>> deleteArtifact(@PathVariable Long id) {
        artifactService.deleteArtifact(id);
        return ResponseEntity.ok(ApiResponse.success("Artifact deleted successfully", null));
    }

    @GetMapping("/search")
    @Operation(summary = "Search artifacts", description = "Full-text search across artifacts")
    public ResponseEntity<ApiResponse<PageResponse<ArtifactDTO>>> searchArtifacts(
            @RequestParam String q,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        
        PageResponse<ArtifactDTO> results = artifactService.searchArtifacts(q, page, size);
        return ResponseEntity.ok(ApiResponse.success(results));
    }
}
