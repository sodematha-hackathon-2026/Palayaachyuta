package com.sodematha.controller.admin;

import com.sodematha.dto.ApiResponse;
import com.sodematha.entity.Guru;
import com.sodematha.service.GuruService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;
import java.util.List;

/**
 * Admin controller for Guru management
 */
@RestController
@RequestMapping("/api/admin/guru-details")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
@Tag(name = "Admin - Guru", description = "Admin guru management endpoints")
public class AdminGuruController {

    private final GuruService guruService;

    @GetMapping
    @Operation(summary = "Get all gurus (admin)")
    public ResponseEntity<ApiResponse<List<Guru>>> getAll() {
        List<Guru> gurus = guruService.getAllGurusAdmin();
        return ResponseEntity.ok(ApiResponse.success(gurus));
    }

    @PostMapping
    @Operation(summary = "Create guru")
    public ResponseEntity<ApiResponse<Guru>> create(@Valid @RequestBody GuruRequest request) {
        Guru guru = guruService.createGuru(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.success(guru));
    }

    @PutMapping("/{id}")
    @Operation(summary = "Update guru")
    public ResponseEntity<ApiResponse<Guru>> update(
            @PathVariable Long id,
            @Valid @RequestBody GuruRequest request) {
        Guru guru = guruService.updateGuru(id, request);
        return ResponseEntity.ok(ApiResponse.success(guru));
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Delete guru")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        guruService.deleteGuru(id);
        return ResponseEntity.noContent().build();
    }

    @PatchMapping("/{id}/current")
    @Operation(summary = "Set as current peetadhipathi")
    public ResponseEntity<ApiResponse<Guru>> setCurrent(@PathVariable Long id) {
        Guru guru = guruService.setCurrentGuru(id);
        return ResponseEntity.ok(ApiResponse.success(guru));
    }

    @PatchMapping("/{id}/order")
    @Operation(summary = "Update display order")
    public ResponseEntity<Void> updateOrder(
            @PathVariable Long id,
            @RequestParam Integer displayOrder) {
        guruService.updateDisplayOrder(id, displayOrder);
        return ResponseEntity.ok().build();
    }

    // Request DTO
    @lombok.Data
    public static class GuruRequest {
        private String name;
        private String nameKannada;
        private String nameSanskrit;
        private String title;
        private String titleKannada;
        private String description;
        private String descriptionKannada;
        private String imageUrl;
        private String periodFrom;
        private String periodTo;
        private String birthDate;
        private String samadhiDate;
        private Boolean isCurrent = false;
        private Integer displayOrder = 0;
        private Boolean isActive = true;
    }
}
