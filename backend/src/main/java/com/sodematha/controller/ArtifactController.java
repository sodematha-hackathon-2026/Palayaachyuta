package com.sodematha.controller;

import com.sodematha.dto.ApiResponse;
import com.sodematha.dto.PageResponse;
import com.sodematha.entity.Artifact;
import com.sodematha.service.ArtifactService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

/**
 * REST API controller for Artifacts (public access)
 */
@RestController
@RequestMapping("/api/artifacts")
@RequiredArgsConstructor
@Tag(name = "Artifacts", description = "Historical artifacts endpoints")
public class ArtifactController {

    private final ArtifactService artifactService;

    @GetMapping
    @Operation(summary = "Get all artifacts", description = "Returns paginated list of artifacts")
    public ResponseEntity<ApiResponse<PageResponse<Artifact>>> getAll(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size,
            @RequestParam(required = false) String language) {
        Page<Artifact> artifacts = artifactService.getAllArtifacts(PageRequest.of(page, size), language);
        return ResponseEntity.ok(ApiResponse.success(PageResponse.from(artifacts)));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get artifact by ID", description = "Returns artifact details")
    public ResponseEntity<ApiResponse<Artifact>> getById(@PathVariable Long id) {
        Artifact artifact = artifactService.getArtifactById(id);
        return ResponseEntity.ok(ApiResponse.success(artifact));
    }

    @GetMapping("/category/{category}")
    @Operation(summary = "Get artifacts by category", description = "Returns artifacts for a specific category")
    public ResponseEntity<ApiResponse<PageResponse<Artifact>>> getByCategory(
            @PathVariable String category,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        Page<Artifact> artifacts = artifactService.getArtifactsByCategory(category, PageRequest.of(page, size));
        return ResponseEntity.ok(ApiResponse.success(PageResponse.from(artifacts)));
    }

    @PostMapping("/{id}/view")
    @Operation(summary = "Increment view count", description = "Increments artifact view count")
    public ResponseEntity<Void> incrementView(@PathVariable Long id) {
        artifactService.incrementViewCount(id);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/search")
    @Operation(summary = "Search artifacts", description = "Full-text search across artifacts")
    public ResponseEntity<ApiResponse<PageResponse<Artifact>>> search(
            @RequestParam String q,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        Page<Artifact> artifacts = artifactService.searchArtifacts(q, PageRequest.of(page, size));
        return ResponseEntity.ok(ApiResponse.success(PageResponse.from(artifacts)));
    }
}
