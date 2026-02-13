package com.sodematha.controller.admin;

import com.sodematha.dto.ApiResponse;
import com.sodematha.dto.PageResponse;
import com.sodematha.entity.Branch;
import com.sodematha.service.BranchService;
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
 * Admin controller for Branch management
 */
@RestController
@RequestMapping("/api/admin/branches")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
@Tag(name = "Admin - Branches", description = "Admin branch management endpoints")
public class AdminBranchController {

    private final BranchService branchService;

    @GetMapping
    @Operation(summary = "Get all branches (admin)")
    public ResponseEntity<ApiResponse<PageResponse<Branch>>> getAll(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "50") int size) {
        Page<Branch> branches = branchService.getAllBranchesAdmin(PageRequest.of(page, size));
        return ResponseEntity.ok(ApiResponse.success(PageResponse.from(branches)));
    }

    @PostMapping
    @Operation(summary = "Create branch")
    public ResponseEntity<ApiResponse<Branch>> create(@Valid @RequestBody BranchRequest request) {
        Branch branch = branchService.createBranch(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.success(branch));
    }

    @PutMapping("/{id}")
    @Operation(summary = "Update branch")
    public ResponseEntity<ApiResponse<Branch>> update(
            @PathVariable Long id,
            @Valid @RequestBody BranchRequest request) {
        Branch branch = branchService.updateBranch(id, request);
        return ResponseEntity.ok(ApiResponse.success(branch));
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Delete branch")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        branchService.deleteBranch(id);
        return ResponseEntity.noContent().build();
    }

    @PatchMapping("/{id}/main")
    @Operation(summary = "Set as main branch")
    public ResponseEntity<ApiResponse<Branch>> setMain(@PathVariable Long id) {
        Branch branch = branchService.setMainBranch(id);
        return ResponseEntity.ok(ApiResponse.success(branch));
    }

    @PatchMapping("/{id}/toggle")
    @Operation(summary = "Toggle branch active status")
    public ResponseEntity<ApiResponse<Branch>> toggleActive(@PathVariable Long id) {
        Branch branch = branchService.toggleActive(id);
        return ResponseEntity.ok(ApiResponse.success(branch));
    }

    // Request DTO
    @lombok.Data
    public static class BranchRequest {
        private String name;
        private String nameKannada;
        private String address;
        private String addressKannada;
        private String city;
        private String state;
        private String pincode;
        private String contactPhone;
        private String contactEmail;
        private BigDecimal latitude;
        private BigDecimal longitude;
        private String timings;
        private String timingsKannada;
        private String imageUrl;
        private String description;
        private Boolean isMain = false;
        private Boolean isActive = true;
    }
}
