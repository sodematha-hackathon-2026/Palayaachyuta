package com.sodematha.controller;

import com.sodematha.dto.StotraDTO;
import com.sodematha.service.StotraService;
import com.sodematha.service.StotraService.StotraRequest;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.context.annotation.Profile;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

/**
 * Development-only controller for seeding data and CRUD testing
 * Only active when profile is 'dev' or 'local'
 */
@RestController
@RequestMapping("/api/dev")
@RequiredArgsConstructor
@Slf4j
@CrossOrigin(origins = "*")
@Profile({"dev", "local", "default"})
public class DevSeedController {

    private final StotraService stotraService;

    // ==================== STOTRA CRUD ENDPOINTS ====================

    /**
     * List all stotras with pagination
     * GET /api/dev/stotras?page=0&size=20
     */
    @GetMapping("/stotras")
    public ResponseEntity<Page<StotraDTO>> getAllStotras(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        log.info("DEV: Fetching all stotras, page: {}, size: {}", page, size);
        Pageable pageable = PageRequest.of(page, size, Sort.by(Sort.Direction.ASC, "id"));
        Page<StotraDTO> stotras = stotraService.getAllStotrasAdmin(pageable);
        return ResponseEntity.ok(stotras);
    }

    /**
     * Get stotra by ID
     * GET /api/dev/stotras/{id}
     */
    @GetMapping("/stotras/{id}")
    public ResponseEntity<StotraDTO> getStotraById(@PathVariable Long id) {
        log.info("DEV: Fetching stotra: {}", id);
        StotraDTO stotra = stotraService.getStotraById(id);
        return ResponseEntity.ok(stotra);
    }

    /**
     * Create new stotra
     * POST /api/dev/stotras
     */
    @PostMapping("/stotras")
    public ResponseEntity<StotraDTO> createStotra(@RequestBody StotraRequest request) {
        log.info("DEV: Creating stotra: {}", request.getTitle());
        StotraDTO stotra = stotraService.createStotra(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(stotra);
    }

    /**
     * Update stotra
     * PUT /api/dev/stotras/{id}
     */
    @PutMapping("/stotras/{id}")
    public ResponseEntity<StotraDTO> updateStotra(
            @PathVariable Long id,
            @RequestBody StotraRequest request) {
        log.info("DEV: Updating stotra: {}", id);
        StotraDTO stotra = stotraService.updateStotra(id, request);
        return ResponseEntity.ok(stotra);
    }

    /**
     * Delete stotra
     * DELETE /api/dev/stotras/{id}
     */
    @DeleteMapping("/stotras/{id}")
    public ResponseEntity<Map<String, String>> deleteStotra(@PathVariable Long id) {
        log.info("DEV: Deleting stotra: {}", id);
        stotraService.deleteStotra(id);
        return ResponseEntity.ok(Map.of("status", "success", "message", "Stotra deleted successfully"));
    }

    /**
     * Seed stotra - development only (legacy endpoint)
     * POST /api/dev/seed-stotra
     */
    @PostMapping("/seed-stotra")
    public ResponseEntity<StotraDTO> seedStotra(@RequestBody StotraRequest request) {
        log.info("DEV: Seeding stotra: {}", request.getTitle());
        try {
            StotraDTO stotra = stotraService.createStotra(request);
            return ResponseEntity.status(HttpStatus.CREATED).body(stotra);
        } catch (IllegalArgumentException e) {
            log.warn("DEV: Stotra already exists: {}", request.getTitle());
            // Return existing stotra if duplicate
            return ResponseEntity.ok(null);
        }
    }
}
