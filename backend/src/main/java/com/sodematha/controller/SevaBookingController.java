package com.sodematha.controller;

import com.sodematha.dto.SevaBookingDTO;
import com.sodematha.dto.SevaBookingRequest;
import com.sodematha.service.SevaBookingService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;

/**
 * REST API controller for seva booking management
 */
@RestController
@RequestMapping("/api/bookings/sevas")
@RequiredArgsConstructor
@Tag(name = "Seva Bookings", description = "Seva booking management endpoints")
public class SevaBookingController {

    private final SevaBookingService sevaBookingService;

    @PostMapping
    @Operation(summary = "Create new seva booking")
    public ResponseEntity<SevaBookingDTO> createBooking(
            Authentication authentication,
            @Valid @RequestBody SevaBookingRequest request) {
        String userUid = authentication.getName();
        SevaBookingDTO booking = sevaBookingService.createBooking(userUid, request);
        return ResponseEntity.status(HttpStatus.CREATED).body(booking);
    }

    @GetMapping("/{bookingId}")
    @Operation(summary = "Get booking by ID")
    public ResponseEntity<SevaBookingDTO> getBooking(@PathVariable String bookingId) {
        SevaBookingDTO booking = sevaBookingService.getBooking(bookingId);
        return ResponseEntity.ok(booking);
    }

    @GetMapping("/my-bookings")
    @Operation(summary = "Get current user's bookings")
    public ResponseEntity<List<SevaBookingDTO>> getMyBookings(Authentication authentication) {
        String userUid = authentication.getName();
        List<SevaBookingDTO> bookings = sevaBookingService.getUserBookings(userUid);
        return ResponseEntity.ok(bookings);
    }

    @GetMapping("/by-date")
    @Operation(summary = "Get bookings by date (calendar view)")
    public ResponseEntity<List<SevaBookingDTO>> getBookingsByDate(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date) {
        List<SevaBookingDTO> bookings = sevaBookingService.getBookingsByDate(date);
        return ResponseEntity.ok(bookings);
    }

    @PatchMapping("/{bookingId}/cancel")
    @Operation(summary = "Cancel seva booking")
    public ResponseEntity<SevaBookingDTO> cancelBooking(
            @PathVariable String bookingId,
            @RequestBody(required = false) Map<String, String> payload) {
        String reason = payload != null ? payload.get("reason") : null;
        SevaBookingDTO booking = sevaBookingService.cancelBooking(bookingId, reason);
        return ResponseEntity.ok(booking);
    }

    @PatchMapping("/{bookingId}/payment")
    @Operation(summary = "Update payment status")
    public ResponseEntity<SevaBookingDTO> updatePaymentStatus(
            @PathVariable String bookingId,
            @RequestBody Map<String, String> payload) {
        String paymentStatus = payload.get("paymentStatus");
        String paymentId = payload.get("paymentId");
        String orderId = payload.get("orderId");
        
        SevaBookingDTO booking = sevaBookingService.updatePaymentStatus(
                bookingId, paymentStatus, paymentId, orderId);
        return ResponseEntity.ok(booking);
    }
}
