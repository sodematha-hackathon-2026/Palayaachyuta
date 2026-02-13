package com.sodematha.controller.admin;

import com.sodematha.dto.ApiResponse;
import com.sodematha.dto.PageResponse;
import com.sodematha.entity.History;
import com.sodematha.service.HistoryService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;

/**
 * Admin controller for History management
 */
@RestController
@RequestMapping("/api/admin/history")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
@Tag(name = "Admin - History", description = "Admin history management endpoints")
public class AdminHistoryController {

    private final HistoryService historyService;

    @GetMapping
    @Operation(summary = "Get all history entries (admin)")
    public ResponseEntity<ApiResponse<PageResponse<History>>> getAll(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        Page<History> historyPage = historyService.getAllHistoryAdmin(PageRequest.of(page, size));
        return ResponseEntity.ok(ApiResponse.success(PageResponse.from(historyPage)));
    }

    @PostMapping
    @Operation(summary = "Create history entry")
    public ResponseEntity<ApiResponse<History>> create(@Valid @RequestBody HistoryRequest request) {
        History history = historyService.createHistory(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.success(history));
    }

    @PutMapping("/{id}")
    @Operation(summary = "Update history entry")
    public ResponseEntity<ApiResponse<History>> update(
            @PathVariable Long id,
            @Valid @RequestBody HistoryRequest request) {
        History history = historyService.updateHistory(id, request);
        return ResponseEntity.ok(ApiResponse.success(history));
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Delete history entry")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        historyService.deleteHistory(id);
        return ResponseEntity.noContent().build();
    }

    @PatchMapping("/{id}/order")
    @Operation(summary = "Update display order")
    public ResponseEntity<Void> updateOrder(
            @PathVariable Long id,
            @RequestParam Integer displayOrder) {
        historyService.updateDisplayOrder(id, displayOrder);
        return ResponseEntity.ok().build();
    }

    // Request DTO
    @lombok.Data
    public static class HistoryRequest {
        private String title;
        private String titleKannada;
        private String content;
        private String contentKannada;
        private String category;
        private String imageUrl;
        private Integer displayOrder = 0;
        private Boolean isActive = true;
    }
}
