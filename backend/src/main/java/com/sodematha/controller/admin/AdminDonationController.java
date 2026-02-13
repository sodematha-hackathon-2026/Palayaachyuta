package com.sodematha.controller.admin;

import com.sodematha.dto.ApiResponse;
import com.sodematha.dto.PageResponse;
import com.sodematha.entity.Donation;
import com.sodematha.entity.DonationCategory;
import com.sodematha.entity.RoomBooking;
import com.sodematha.service.DonationService;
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
import java.util.List;
import java.util.Map;

/**
 * Admin controller for Donation management
 */
@RestController
@RequestMapping("/api/admin/donations")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
@Tag(name = "Admin - Donations", description = "Admin donation management endpoints")
public class AdminDonationController {

    private final DonationService donationService;

    // Donation management
    @GetMapping
    @Operation(summary = "Get all donations (admin)")
    public ResponseEntity<ApiResponse<PageResponse<Donation>>> getAll(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size,
            @RequestParam(required = false) String status) {
        Page<Donation> donations = donationService.getAllDonationsAdmin(PageRequest.of(page, size), status);
        return ResponseEntity.ok(ApiResponse.success(PageResponse.from(donations)));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get donation by ID")
    public ResponseEntity<ApiResponse<Donation>> getById(@PathVariable Long id) {
        Donation donation = donationService.getDonationById(id);
        return ResponseEntity.ok(ApiResponse.success(donation));
    }

    @GetMapping("/stats")
    @Operation(summary = "Get donation statistics")
    public ResponseEntity<ApiResponse<Map<String, Object>>> getStats() {
        Map<String, Object> stats = donationService.getDonationStats();
        return ResponseEntity.ok(ApiResponse.success(stats));
    }

    // Category management
    @GetMapping("/categories/all")
    @Operation(summary = "Get all categories (admin)")
    public ResponseEntity<ApiResponse<List<DonationCategory>>> getAllCategories() {
        List<DonationCategory> categories = donationService.getAllCategoriesAdmin();
        return ResponseEntity.ok(ApiResponse.success(categories));
    }

    @PostMapping("/categories")
    @Operation(summary = "Create donation category")
    public ResponseEntity<ApiResponse<DonationCategory>> createCategory(
            @Valid @RequestBody CategoryRequest request) {
        DonationCategory category = donationService.createCategory(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.success(category));
    }

    @PutMapping("/categories/{id}")
    @Operation(summary = "Update donation category")
    public ResponseEntity<ApiResponse<DonationCategory>> updateCategory(
            @PathVariable Long id,
            @Valid @RequestBody CategoryRequest request) {
        DonationCategory category = donationService.updateCategory(id, request);
        return ResponseEntity.ok(ApiResponse.success(category));
    }

    @DeleteMapping("/categories/{id}")
    @Operation(summary = "Delete donation category")
    public ResponseEntity<Void> deleteCategory(@PathVariable Long id) {
        donationService.deleteCategory(id);
        return ResponseEntity.noContent().build();
    }

    @PatchMapping("/categories/{id}/toggle")
    @Operation(summary = "Toggle category active status")
    public ResponseEntity<ApiResponse<DonationCategory>> toggleCategory(@PathVariable Long id) {
        DonationCategory category = donationService.toggleCategoryActive(id);
        return ResponseEntity.ok(ApiResponse.success(category));
    }

    // Request DTO
    @lombok.Data
    public static class CategoryRequest {
        private String name;
        private String nameKannada;
        private String description;
        private String descriptionKannada;
        private BigDecimal minAmount;
        private String suggestedAmounts; // JSON array
        private String imageUrl;
        private Integer displayOrder = 0;
        private Boolean isActive = true;
    }
}
