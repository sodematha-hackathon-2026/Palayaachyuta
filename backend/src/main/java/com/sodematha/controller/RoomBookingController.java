package com.sodematha.controller;

import com.sodematha.dto.RoomBookingDTO;
import com.sodematha.dto.RoomBookingRequest;
import com.sodematha.service.RoomBookingService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;
import java.util.List;
import java.util.Map;

/**
 * REST API controller for room booking management
 */
@RestController
@RequestMapping("/api/bookings/rooms")
@RequiredArgsConstructor
@Tag(name = "Room Bookings", description = "Room booking management endpoints")
public class RoomBookingController {

    private final RoomBookingService roomBookingService;

    @PostMapping
    @Operation(summary = "Create new room booking")
    public ResponseEntity<RoomBookingDTO> createBooking(
            Authentication authentication,
            @Valid @RequestBody RoomBookingRequest request) {
        String userUid = authentication.getName();
        RoomBookingDTO booking = roomBookingService.createBooking(userUid, request);
        return ResponseEntity.status(HttpStatus.CREATED).body(booking);
    }

    @GetMapping("/{bookingId}")
    @Operation(summary = "Get booking by ID")
    public ResponseEntity<RoomBookingDTO> getBooking(@PathVariable String bookingId) {
        RoomBookingDTO booking = roomBookingService.getBooking(bookingId);
        return ResponseEntity.ok(booking);
    }

    @GetMapping("/my-bookings")
    @Operation(summary = "Get current user's bookings")
    public ResponseEntity<List<RoomBookingDTO>> getMyBookings(Authentication authentication) {
        String userUid = authentication.getName();
        List<RoomBookingDTO> bookings = roomBookingService.getUserBookings(userUid);
        return ResponseEntity.ok(bookings);
    }

    @PatchMapping("/{bookingId}/cancel")
    @Operation(summary = "Cancel booking")
    public ResponseEntity<RoomBookingDTO> cancelBooking(
            @PathVariable String bookingId,
            @RequestBody(required = false) Map<String, String> payload) {
        String reason = payload != null ? payload.get("reason") : null;
        RoomBookingDTO booking = roomBookingService.cancelBooking(bookingId, reason);
        return ResponseEntity.ok(booking);
    }

    @PatchMapping("/{bookingId}/payment")
    @Operation(summary = "Update payment status")
    public ResponseEntity<RoomBookingDTO> updatePaymentStatus(
            @PathVariable String bookingId,
            @RequestBody Map<String, String> payload) {
        String paymentStatus = payload.get("paymentStatus");
        String paymentId = payload.get("paymentId");
        String orderId = payload.get("orderId");
        
        RoomBookingDTO booking = roomBookingService.updatePaymentStatus(
                bookingId, paymentStatus, paymentId, orderId);
        return ResponseEntity.ok(booking);
    }
}
