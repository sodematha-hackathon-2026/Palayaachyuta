package com.sodematha.controller;

import com.sodematha.dto.ApiResponse;
import com.sodematha.dto.PageResponse;
import com.sodematha.entity.Donation;
import com.sodematha.entity.DonationCategory;
import com.sodematha.service.DonationService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

/**
 * REST API controller for Donations
 */
@RestController
@RequestMapping("/api/donations")
@RequiredArgsConstructor
@Tag(name = "Donations", description = "Donation management endpoints")
public class DonationController {

    private final DonationService donationService;

    @GetMapping("/categories")
    @Operation(summary = "Get donation categories", description = "Returns list of donation categories/causes")
    public ResponseEntity<ApiResponse<List<DonationCategory>>> getCategories() {
        List<DonationCategory> categories = donationService.getCategories();
        return ResponseEntity.ok(ApiResponse.success(categories));
    }

    @PostMapping
    @Operation(summary = "Create donation", description = "Create a new donation")
    public ResponseEntity<ApiResponse<Donation>> createDonation(
            Authentication authentication,
            @Valid @RequestBody DonationRequest request) {
        String userUid = authentication != null ? authentication.getName() : null;
        Donation donation = donationService.createDonation(userUid, request);
        return ResponseEntity.ok(ApiResponse.success(donation));
    }

    @GetMapping("/my")
    @Operation(summary = "Get my donations", description = "Returns current user's donations")
    public ResponseEntity<ApiResponse<PageResponse<Donation>>> getMyDonations(
            Authentication authentication,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        String userUid = authentication.getName();
        Page<Donation> donations = donationService.getUserDonations(userUid, PageRequest.of(page, size));
        return ResponseEntity.ok(ApiResponse.success(PageResponse.from(donations)));
    }

    @GetMapping("/{id}/receipt")
    @Operation(summary = "Get donation receipt", description = "Returns receipt URL for a donation")
    public ResponseEntity<ApiResponse<Map<String, String>>> getReceipt(@PathVariable Long id) {
        String receiptUrl = donationService.getReceiptUrl(id);
        return ResponseEntity.ok(ApiResponse.success(Map.of("receiptUrl", receiptUrl)));
    }

    @PatchMapping("/{id}/payment")
    @Operation(summary = "Update payment status", description = "Update donation payment status")
    public ResponseEntity<ApiResponse<Donation>> updatePaymentStatus(
            @PathVariable Long id,
            @RequestBody Map<String, String> payload) {
        String paymentStatus = payload.get("paymentStatus");
        String paymentId = payload.get("paymentId");
        String orderId = payload.get("orderId");
        
        Donation donation = donationService.updatePaymentStatus(id, paymentStatus, paymentId, orderId);
        return ResponseEntity.ok(ApiResponse.success(donation));
    }

    // Request DTO for donation creation
    @lombok.Data
    public static class DonationRequest {
        @NotNull
        private Long categoryId;
        
        @NotNull
        @Positive
        private BigDecimal amount;
        
        @NotBlank
        private String donorName;
        
        private String donorEmail;
        
        @NotBlank
        private String donorPhone;
        
        private String donorPan;
        private String message;
        private Boolean isAnonymous = false;
    }
}
