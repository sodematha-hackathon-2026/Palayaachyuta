package com.sodematha.controller;

import com.sodematha.dto.ApiResponse;
import com.sodematha.service.PaymentService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import java.math.BigDecimal;
import java.util.Map;

/**
 * REST API controller for Payments (Razorpay integration)
 */
@RestController
@RequestMapping("/api/payments")
@RequiredArgsConstructor
@Tag(name = "Payments", description = "Payment processing endpoints")
public class PaymentController {

    private final PaymentService paymentService;

    @PostMapping("/create-order")
    @Operation(summary = "Create payment order", description = "Create a Razorpay payment order")
    public ResponseEntity<ApiResponse<PaymentOrderResponse>> createOrder(
            @Valid @RequestBody PaymentOrderRequest request) {
        PaymentOrderResponse response = paymentService.createOrder(request);
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    @PostMapping("/verify")
    @Operation(summary = "Verify payment", description = "Verify Razorpay payment signature")
    public ResponseEntity<ApiResponse<PaymentVerifyResponse>> verifyPayment(
            @Valid @RequestBody PaymentVerifyRequest request) {
        PaymentVerifyResponse response = paymentService.verifyPayment(request);
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    @GetMapping("/status/{orderId}")
    @Operation(summary = "Get payment status", description = "Get status of a payment order")
    public ResponseEntity<ApiResponse<PaymentStatusResponse>> getStatus(@PathVariable String orderId) {
        PaymentStatusResponse status = paymentService.getPaymentStatus(orderId);
        return ResponseEntity.ok(ApiResponse.success(status));
    }

    @PostMapping("/refund")
    @Operation(summary = "Request refund", description = "Request a payment refund")
    public ResponseEntity<ApiResponse<Map<String, String>>> requestRefund(
            @RequestBody RefundRequest request) {
        Map<String, String> response = paymentService.requestRefund(request.getPaymentId(), request.getReason());
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    // Request/Response DTOs
    @lombok.Data
    public static class PaymentOrderRequest {
        @NotNull
        @Positive
        private BigDecimal amount;
        
        private String currency = "INR";
        
        @NotBlank
        private String type; // ROOM_BOOKING, SEVA_BOOKING, DONATION
        
        @NotBlank
        private String referenceId;
        
        private Map<String, String> notes;
    }

    @lombok.Data
    @lombok.Builder
    @lombok.NoArgsConstructor
    @lombok.AllArgsConstructor
    public static class PaymentOrderResponse {
        private String orderId;
        private BigDecimal amount;
        private String currency;
        private String status;
        private String receipt;
        private String razorpayKeyId;
    }

    @lombok.Data
    public static class PaymentVerifyRequest {
        @NotBlank
        private String razorpayOrderId;
        
        @NotBlank
        private String razorpayPaymentId;
        
        @NotBlank
        private String razorpaySignature;
        
        private String bookingId; // Optional: reference to seva booking
    }

    @lombok.Data
    @lombok.Builder
    @lombok.NoArgsConstructor
    @lombok.AllArgsConstructor
    public static class PaymentVerifyResponse {
        private boolean verified;
        private String paymentId;
        private String orderId;
        private String status;
        private String message;
    }

    @lombok.Data
    @lombok.Builder
    @lombok.NoArgsConstructor
    @lombok.AllArgsConstructor
    public static class PaymentStatusResponse {
        private String orderId;
        private String paymentId;
        private String status;
        private BigDecimal amount;
        private String currency;
        private String createdAt;
    }

    @lombok.Data
    public static class RefundRequest {
        @NotBlank
        private String paymentId;
        
        private String reason;
    }
}
