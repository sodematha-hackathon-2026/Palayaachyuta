package com.sodematha.controller.admin;

import com.sodematha.dto.ApiResponse;
import com.sodematha.dto.PageResponse;
import com.sodematha.entity.Panchanga;
import com.sodematha.service.PanchangaService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;
import java.time.LocalDate;
import java.time.LocalTime;

/**
 * Admin controller for Panchanga management
 */
@RestController
@RequestMapping("/api/admin/panchanga")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
@Tag(name = "Admin - Panchanga", description = "Admin panchanga management endpoints")
public class AdminPanchangaController {

    private final PanchangaService panchangaService;

    @GetMapping
    @Operation(summary = "Get all panchanga entries")
    public ResponseEntity<ApiResponse<PageResponse<Panchanga>>> getAll(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "31") int size) {
        Page<Panchanga> panchangaPage = panchangaService.getAllPanchanga(PageRequest.of(page, size));
        return ResponseEntity.ok(ApiResponse.success(PageResponse.from(panchangaPage)));
    }

    @PostMapping
    @Operation(summary = "Create panchanga entry")
    public ResponseEntity<ApiResponse<Panchanga>> create(@Valid @RequestBody PanchangaRequest request) {
        Panchanga panchanga = panchangaService.createPanchanga(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.success(panchanga));
    }

    @PutMapping("/{id}")
    @Operation(summary = "Update panchanga entry")
    public ResponseEntity<ApiResponse<Panchanga>> update(
            @PathVariable Long id,
            @Valid @RequestBody PanchangaRequest request) {
        Panchanga panchanga = panchangaService.updatePanchanga(id, request);
        return ResponseEntity.ok(ApiResponse.success(panchanga));
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Delete panchanga entry")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        panchangaService.deletePanchanga(id);
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/bulk")
    @Operation(summary = "Bulk create panchanga entries")
    public ResponseEntity<ApiResponse<Integer>> bulkCreate(
            @Valid @RequestBody java.util.List<PanchangaRequest> requests) {
        int count = panchangaService.bulkCreatePanchanga(requests);
        return ResponseEntity.ok(ApiResponse.success(count));
    }

    // Request DTO
    @lombok.Data
    public static class PanchangaRequest {
        @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
        private LocalDate panchangaDate;
        private String tithi;
        private String nakshatra;
        private String yoga;
        private String karana;
        @DateTimeFormat(iso = DateTimeFormat.ISO.TIME)
        private LocalTime sunrise;
        @DateTimeFormat(iso = DateTimeFormat.ISO.TIME)
        private LocalTime sunset;
        @DateTimeFormat(iso = DateTimeFormat.ISO.TIME)
        private LocalTime moonrise;
        @DateTimeFormat(iso = DateTimeFormat.ISO.TIME)
        private LocalTime moonset;
        @DateTimeFormat(iso = DateTimeFormat.ISO.TIME)
        private LocalTime rahuKalaStart;
        @DateTimeFormat(iso = DateTimeFormat.ISO.TIME)
        private LocalTime rahuKalaEnd;
        private String festivalName;
        private String festivalDescription;
        private Boolean isAuspiciousDay = false;
    }
}
