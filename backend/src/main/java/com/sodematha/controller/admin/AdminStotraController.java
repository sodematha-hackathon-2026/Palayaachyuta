package com.sodematha.controller.admin;

import com.sodematha.dto.StotraDTO;
import com.sodematha.service.StotraService;
import com.sodematha.service.StotraService.StotraRequest;
import com.sodematha.service.StotraService.StotraStats;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

/**
 * Admin API Controller for Stotra CRUD operations
 */
@RestController
@RequestMapping("/api/admin/stotras")
@RequiredArgsConstructor
@Slf4j
@CrossOrigin(origins = "*")
public class AdminStotraController {

    private final StotraService stotraService;

    /**
     * Get all stotras with pagination (includes inactive)
     * GET /api/admin/stotras?page=0&size=20
     */
    @GetMapping
    public ResponseEntity<Page<StotraDTO>> getAllStotras(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size,
            @RequestParam(required = false) String sort) {
        
        Sort sorting = Sort.by(Sort.Direction.ASC, "displayOrder").and(Sort.by(Sort.Direction.ASC, "id"));
        if (sort != null && !sort.isEmpty()) {
            String[] parts = sort.split(",");
            Sort.Direction direction = parts.length > 1 && parts[1].equalsIgnoreCase("desc") 
                ? Sort.Direction.DESC : Sort.Direction.ASC;
            sorting = Sort.by(direction, parts[0]);
        }
        
        Pageable pageable = PageRequest.of(page, size, sorting);
        log.debug("Admin: Fetching all stotras, page: {}, size: {}", page, size);
        
        Page<StotraDTO> stotras = stotraService.getAllStotrasAdmin(pageable);
        return ResponseEntity.ok(stotras);
    }

    /**
     * Search stotras (includes inactive)
     * GET /api/admin/stotras/search?q={query}
     */
    @GetMapping("/search")
    public ResponseEntity<Page<StotraDTO>> searchStotras(
            @RequestParam("q") String query,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        
        Pageable pageable = PageRequest.of(page, size);
        log.debug("Admin: Searching stotras: {}", query);
        
        Page<StotraDTO> stotras = stotraService.searchStotrasAdmin(query, pageable);
        return ResponseEntity.ok(stotras);
    }

    /**
     * Get stotra by database ID
     * GET /api/admin/stotras/{id}
     */
    @GetMapping("/{id}")
    public ResponseEntity<StotraDTO> getStotraById(@PathVariable Long id) {
        log.debug("Admin: Fetching stotra: {}", id);
        StotraDTO stotra = stotraService.getStotraById(id);
        return ResponseEntity.ok(stotra);
    }

    /**
     * Create new stotra
     * POST /api/admin/stotras
     */
    @PostMapping
    public ResponseEntity<StotraDTO> createStotra(@RequestBody StotraRequest request) {
        log.info("Admin: Creating stotra: {}", request.getTitle());
        StotraDTO stotra = stotraService.createStotra(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(stotra);
    }

    /**
     * Update stotra
     * PUT /api/admin/stotras/{id}
     */
    @PutMapping("/{id}")
    public ResponseEntity<StotraDTO> updateStotra(
            @PathVariable Long id,
            @RequestBody StotraRequest request) {
        log.info("Admin: Updating stotra: {}", id);
        StotraDTO stotra = stotraService.updateStotra(id, request);
        return ResponseEntity.ok(stotra);
    }

    /**
     * Delete stotra
     * DELETE /api/admin/stotras/{id}
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, String>> deleteStotra(@PathVariable Long id) {
        log.info("Admin: Deleting stotra: {}", id);
        stotraService.deleteStotra(id);
        return ResponseEntity.ok(Map.of("status", "success", "message", "Stotra deleted"));
    }

    /**
     * Toggle stotra active status
     * POST /api/admin/stotras/{id}/toggle-active
     */
    @PostMapping("/{id}/toggle-active")
    public ResponseEntity<StotraDTO> toggleActive(@PathVariable Long id) {
        log.info("Admin: Toggling active status for stotra: {}", id);
        StotraDTO stotra = stotraService.toggleActive(id);
        return ResponseEntity.ok(stotra);
    }

    /**
     * Toggle stotra featured status
     * POST /api/admin/stotras/{id}/toggle-featured
     */
    @PostMapping("/{id}/toggle-featured")
    public ResponseEntity<StotraDTO> toggleFeatured(@PathVariable String id) {
        log.info("Admin: Toggling featured status for stotra: {}", id);
        StotraDTO stotra = stotraService.toggleFeatured(Long.parseLong(id));
        return ResponseEntity.ok(stotra);
    }

    /**
     * Update display order
     * PUT /api/admin/stotras/{id}/order
     */
    @PutMapping("/{id}/order")
    public ResponseEntity<Map<String, String>> updateDisplayOrder(
            @PathVariable Long id,
            @RequestBody Map<String, Integer> body) {
        Integer order = body.get("displayOrder");
        log.info("Admin: Setting display order {} for stotra: {}", order, id);
        stotraService.updateDisplayOrder(id, order);
        return ResponseEntity.ok(Map.of("status", "success"));
    }

    /**
     * Get statistics
     * GET /api/admin/stotras/stats
     */
    @GetMapping("/stats")
    public ResponseEntity<StotraStats> getStats() {
        log.debug("Admin: Fetching stotra statistics");
        StotraStats stats = stotraService.getStats();
        return ResponseEntity.ok(stats);
    }

    /**
     * Bulk update display orders
     * PUT /api/admin/stotras/bulk-order
     */
    @PutMapping("/bulk-order")
    public ResponseEntity<Map<String, String>> bulkUpdateDisplayOrder(
            @RequestBody Map<Long, Integer> orders) {
        log.info("Admin: Bulk updating display orders for {} stotras", orders.size());
        orders.forEach(stotraService::updateDisplayOrder);
        return ResponseEntity.ok(Map.of("status", "success", "updated", String.valueOf(orders.size())));
    }
}
