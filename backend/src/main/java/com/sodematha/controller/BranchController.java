package com.sodematha.controller;

import com.sodematha.dto.ApiResponse;
import com.sodematha.dto.PageResponse;
import com.sodematha.entity.Branch;
import com.sodematha.service.BranchService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;

/**
 * REST API controller for Branch directory (temple locations)
 */
@RestController
@RequestMapping("/api/branches")
@RequiredArgsConstructor
@Tag(name = "Branches", description = "Branch directory endpoints")
public class BranchController {

    private final BranchService branchService;

    @GetMapping
    @Operation(summary = "Get all branches", description = "Returns paginated list of all branches")
    public ResponseEntity<ApiResponse<PageResponse<Branch>>> getAll(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "50") int size) {
        Page<Branch> branches = branchService.getAllBranches(PageRequest.of(page, size));
        return ResponseEntity.ok(ApiResponse.success(PageResponse.from(branches)));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get branch by ID", description = "Returns branch details")
    public ResponseEntity<ApiResponse<Branch>> getById(@PathVariable Long id) {
        Branch branch = branchService.getBranchById(id);
        return ResponseEntity.ok(ApiResponse.success(branch));
    }

    @GetMapping("/nearby")
    @Operation(summary = "Get nearby branches", description = "Returns branches near given coordinates")
    public ResponseEntity<ApiResponse<List<Branch>>> getNearby(
            @RequestParam BigDecimal lat,
            @RequestParam BigDecimal lng,
            @RequestParam(defaultValue = "50") double radius) {
        List<Branch> branches = branchService.getNearbyBranches(lat, lng, radius);
        return ResponseEntity.ok(ApiResponse.success(branches));
    }

    @GetMapping("/search")
    @Operation(summary = "Search branches", description = "Search branches by name or city")
    public ResponseEntity<ApiResponse<List<Branch>>> search(@RequestParam String q) {
        List<Branch> branches = branchService.searchBranches(q);
        return ResponseEntity.ok(ApiResponse.success(branches));
    }

    @GetMapping("/state/{state}")
    @Operation(summary = "Get branches by state", description = "Returns branches in a specific state")
    public ResponseEntity<ApiResponse<List<Branch>>> getByState(@PathVariable String state) {
        List<Branch> branches = branchService.getBranchesByState(state);
        return ResponseEntity.ok(ApiResponse.success(branches));
    }

    @GetMapping("/main")
    @Operation(summary = "Get main branch", description = "Returns the main matha location")
    public ResponseEntity<ApiResponse<Branch>> getMain() {
        Branch branch = branchService.getMainBranch();
        return ResponseEntity.ok(ApiResponse.success(branch));
    }
}
