package com.sodematha.controller;

import com.sodematha.dto.ApiResponse;
import com.sodematha.service.AppSectionService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.time.LocalDateTime;
import java.util.Map;

/**
 * Public endpoints
 */
@RestController
@RequestMapping("/api/public")
@RequiredArgsConstructor
@Tag(name = "Public", description = "Public endpoints")
public class PublicController {

    private final AppSectionService appSectionService;

    @GetMapping("/health")
    @Operation(summary = "Health check", description = "Returns server health status")
    public ResponseEntity<Map<String,Object>> health() {
        return ResponseEntity.ok(Map.of(
            "status", "UP",
            "timestamp", LocalDateTime.now(),
            "service", "Sode Matha Backend",
            "version", "1.0.0"
        ));
    }

    @GetMapping("/sections")
    @Operation(summary = "Get enabled sections", description = "Returns section configuration for mobile app")
    public ResponseEntity<ApiResponse<Map<String, Boolean>>> getEnabledSections() {
        Map<String, Boolean> sections = appSectionService.getEnabledSections();
        return ResponseEntity.ok(ApiResponse.success(sections));
    }
}
