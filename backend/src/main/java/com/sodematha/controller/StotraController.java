package com.sodematha.controller;

import com.sodematha.dto.StotraDTO;
import com.sodematha.service.StotraService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

/**
 * Public API Controller for Stotras
 * Used by mobile app to fetch stotras
 */
@RestController
@RequestMapping("/api/stotras")
@RequiredArgsConstructor
@Slf4j
@CrossOrigin(origins = "*")
public class StotraController {

    private final StotraService stotraService;

    /**
     * Get all active stotras
     * GET /api/stotras
     */
    @GetMapping
    public ResponseEntity<List<StotraDTO>> getAllStotras() {
        log.debug("Fetching all active stotras");
        List<StotraDTO> stotras = stotraService.getAllActiveStotras();
        return ResponseEntity.ok(stotras);
    }

    /**
     * Get stotra by ID
     * GET /api/stotras/{id}
     */
    @GetMapping("/{id}")
    public ResponseEntity<StotraDTO> getStotraById(@PathVariable String id) {
        log.debug("Fetching stotra: {}", id);
        StotraDTO stotra = stotraService.getStotraByStotraId(id);
        return ResponseEntity.ok(stotra);
    }

    /**
     * Get stotras by category
     * GET /api/stotras/category/{category}
     */
    @GetMapping("/category/{category}")
    public ResponseEntity<List<StotraDTO>> getStotrasByCategory(@PathVariable String category) {
        log.debug("Fetching stotras by category: {}", category);
        List<StotraDTO> stotras = stotraService.getStotrasByCategory(category);
        return ResponseEntity.ok(stotras);
    }

    /**
     * Get stotras by subcategory
     * GET /api/stotras/subcategory/{subcategory}
     */
    @GetMapping("/subcategory/{subcategory}")
    public ResponseEntity<List<StotraDTO>> getStotrasBySubcategory(@PathVariable String subcategory) {
        log.debug("Fetching stotras by subcategory: {}", subcategory);
        List<StotraDTO> stotras = stotraService.getStotrasBySubcategory(subcategory);
        return ResponseEntity.ok(stotras);
    }

    /**
     * Get featured stotras
     * GET /api/stotras/featured
     */
    @GetMapping("/featured")
    public ResponseEntity<List<StotraDTO>> getFeaturedStotras() {
        log.debug("Fetching featured stotras");
        List<StotraDTO> stotras = stotraService.getFeaturedStotras();
        return ResponseEntity.ok(stotras);
    }

    /**
     * Search stotras
     * GET /api/stotras/search?q={query}
     */
    @GetMapping("/search")
    public ResponseEntity<List<StotraDTO>> searchStotras(@RequestParam("q") String query) {
        log.debug("Searching stotras: {}", query);
        List<StotraDTO> stotras = stotraService.searchStotras(query);
        return ResponseEntity.ok(stotras);
    }

    /**
     * Get stotras updated after timestamp (for sync)
     * GET /api/stotras/sync?since={timestamp}
     */
    @GetMapping("/sync")
    public ResponseEntity<List<StotraDTO>> getUpdatedStotras(
            @RequestParam("since") @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime since) {
        log.debug("Fetching stotras updated since: {}", since);
        List<StotraDTO> stotras = stotraService.getStotrasUpdatedAfter(since);
        return ResponseEntity.ok(stotras);
    }

    /**
     * Get available categories
     * GET /api/stotras/categories
     */
    @GetMapping("/categories")
    public ResponseEntity<List<String>> getCategories() {
        log.debug("Fetching stotra categories");
        List<String> categories = stotraService.getCategories();
        return ResponseEntity.ok(categories);
    }

    /**
     * Get available subcategories
     * GET /api/stotras/subcategories
     */
    @GetMapping("/subcategories")
    public ResponseEntity<List<String>> getSubcategories() {
        log.debug("Fetching stotra subcategories");
        List<String> subcategories = stotraService.getSubcategories();
        return ResponseEntity.ok(subcategories);
    }

    /**
     * Record play event
     * POST /api/stotras/{id}/play
     */
    @PostMapping("/{id}/play")
    public ResponseEntity<Map<String, String>> recordPlay(@PathVariable String id) {
        log.debug("Recording play for stotra: {}", id);
        stotraService.recordPlay(id);
        return ResponseEntity.ok(Map.of("status", "success", "message", "Play recorded"));
    }

    /**
     * Record download event
     * POST /api/stotras/{id}/download
     */
    @PostMapping("/{id}/download")
    public ResponseEntity<Map<String, String>> recordDownload(@PathVariable String id) {
        log.debug("Recording download for stotra: {}", id);
        stotraService.recordDownload(id);
        return ResponseEntity.ok(Map.of("status", "success", "message", "Download recorded"));
    }
}
