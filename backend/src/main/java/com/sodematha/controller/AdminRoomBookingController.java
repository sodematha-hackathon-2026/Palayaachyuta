package com.sodematha.controller;

import com.sodematha.dto.RoomBookingDTO;
import com.sodematha.service.RoomBookingService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

/**
 * Admin REST API controller for room booking management
 */
@RestController
@RequestMapping("/api/admin/bookings/rooms")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
@Tag(name = "Admin - Room Bookings", description = "Admin endpoints for room booking management")
public class AdminRoomBookingController {

    private final RoomBookingService roomBookingService;

    @GetMapping
    @Operation(summary = "Get all room bookings")
    public ResponseEntity<List<RoomBookingDTO>> getAllBookings(
            @RequestParam(required = false) String status,
            @RequestParam(defaultValue = "100") int limit) {
        List<RoomBookingDTO> bookings = roomBookingService.getAllBookings(status, limit);
        return ResponseEntity.ok(bookings);
    }

    @GetMapping("/{bookingId}")
    @Operation(summary = "Get booking by ID")
    public ResponseEntity<RoomBookingDTO> getBooking(@PathVariable String bookingId) {
        RoomBookingDTO booking = roomBookingService.getBooking(bookingId);
        return ResponseEntity.ok(booking);
    }

    @GetMapping("/user/{userUid}")
    @Operation(summary = "Get bookings by user UID")
    public ResponseEntity<List<RoomBookingDTO>> getUserBookings(@PathVariable String userUid) {
        List<RoomBookingDTO> bookings = roomBookingService.getUserBookings(userUid);
        return ResponseEntity.ok(bookings);
    }

    @PatchMapping("/{bookingId}/status")
    @Operation(summary = "Update booking status")
    public ResponseEntity<RoomBookingDTO> updateBookingStatus(
            @PathVariable String bookingId,
            @RequestBody Map<String, String> payload) {
        String status = payload.get("status");
        String reason = payload.get("reason");
        RoomBookingDTO booking = roomBookingService.updateBookingStatus(bookingId, status, reason);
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

    @DeleteMapping("/{bookingId}")
    @Operation(summary = "Cancel booking (admin)")
    public ResponseEntity<RoomBookingDTO> cancelBooking(
            @PathVariable String bookingId,
            @RequestBody(required = false) Map<String, String> payload) {
        String reason = payload != null ? payload.get("reason") : "Cancelled by admin";
        RoomBookingDTO booking = roomBookingService.cancelBooking(bookingId, reason);
        return ResponseEntity.ok(booking);
    }
}
