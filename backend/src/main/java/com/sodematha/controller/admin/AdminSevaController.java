package com.sodematha.controller.admin;

import com.sodematha.dto.ApiResponse;
import com.sodematha.dto.PageResponse;
import com.sodematha.entity.Seva;
import com.sodematha.service.SevaService;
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
import java.math.BigDecimal;

/**
 * Admin controller for Seva management
 */
@RestController
@RequestMapping("/api/admin/sevas")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
@Tag(name = "Admin - Sevas", description = "Admin seva management endpoints")
public class AdminSevaController {

    private final SevaService sevaService;

    @GetMapping
    @Operation(summary = "Get all sevas (admin)")
    public ResponseEntity<ApiResponse<PageResponse<Seva>>> getAll(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        Page<Seva> sevas = sevaService.getAllSevasAdmin(PageRequest.of(page, size));
        return ResponseEntity.ok(ApiResponse.success(PageResponse.from(sevas)));
    }

    @PostMapping
    @Operation(summary = "Create seva")
    public ResponseEntity<ApiResponse<Seva>> create(@Valid @RequestBody SevaRequest request) {
        Seva seva = sevaService.createSeva(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.success(seva));
    }

    @PutMapping("/{id}")
    @Operation(summary = "Update seva")
    public ResponseEntity<ApiResponse<Seva>> update(
            @PathVariable Long id,
            @Valid @RequestBody SevaRequest request) {
        Seva seva = sevaService.updateSeva(id, request);
        return ResponseEntity.ok(ApiResponse.success(seva));
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Delete seva")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        sevaService.deleteSeva(id);
        return ResponseEntity.noContent().build();
    }

    @PatchMapping("/{id}/toggle")
    @Operation(summary = "Toggle seva active status")
    public ResponseEntity<ApiResponse<Seva>> toggleActive(@PathVariable Long id) {
        Seva seva = sevaService.toggleActive(id);
        return ResponseEntity.ok(ApiResponse.success(seva));
    }

    @PatchMapping("/{id}/order")
    @Operation(summary = "Update display order")
    public ResponseEntity<Void> updateOrder(
            @PathVariable Long id,
            @RequestParam Integer displayOrder) {
        sevaService.updateDisplayOrder(id, displayOrder);
        return ResponseEntity.ok().build();
    }

    // Request DTO
    @lombok.Data
    public static class SevaRequest {
        private String name;
        private String nameKannada;
        private String description;
        private String descriptionKannada;
        private String category;
        private BigDecimal price;
        private String duration;
        private String imageUrl;
        private Integer maxBookingsPerDay;
        private Integer advanceBookingDays = 30;
        private Integer displayOrder = 0;
        private Boolean isActive = true;
    }
}
