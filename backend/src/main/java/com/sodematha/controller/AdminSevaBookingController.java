package com.sodematha.controller;

import com.sodematha.dto.SevaBookingDTO;
import com.sodematha.service.SevaBookingService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;

/**
 * Admin REST API controller for seva booking management
 */
@RestController
@RequestMapping("/api/admin/bookings/sevas")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
@Tag(name = "Admin - Seva Bookings", description = "Admin endpoints for seva booking management")
public class AdminSevaBookingController {

    private final SevaBookingService sevaBookingService;

    @GetMapping
    @Operation(summary = "Get all seva bookings")
    public ResponseEntity<List<SevaBookingDTO>> getAllBookings(
            @RequestParam(required = false) String status,
            @RequestParam(defaultValue = "100") int limit) {
        List<SevaBookingDTO> bookings = sevaBookingService.getAllBookings(status, limit);
        return ResponseEntity.ok(bookings);
    }

    @GetMapping("/{bookingId}")
    @Operation(summary = "Get booking by ID")
    public ResponseEntity<SevaBookingDTO> getBooking(@PathVariable String bookingId) {
        SevaBookingDTO booking = sevaBookingService.getBooking(bookingId);
        return ResponseEntity.ok(booking);
    }

    @GetMapping("/user/{userUid}")
    @Operation(summary = "Get bookings by user UID")
    public ResponseEntity<List<SevaBookingDTO>> getUserBookings(@PathVariable String userUid) {
        List<SevaBookingDTO> bookings = sevaBookingService.getUserBookings(userUid);
        return ResponseEntity.ok(bookings);
    }

    @GetMapping("/by-date")
    @Operation(summary = "Get bookings by date")
    public ResponseEntity<List<SevaBookingDTO>> getBookingsByDate(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date) {
        List<SevaBookingDTO> bookings = sevaBookingService.getBookingsByDate(date);
        return ResponseEntity.ok(bookings);
    }

    @PatchMapping("/{bookingId}/status")
    @Operation(summary = "Update booking status")
    public ResponseEntity<SevaBookingDTO> updateBookingStatus(
            @PathVariable String bookingId,
            @RequestBody Map<String, String> payload) {
        String status = payload.get("status");
        String reason = payload.get("reason");
        SevaBookingDTO booking = sevaBookingService.updateBookingStatus(bookingId, status, reason);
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

    @PatchMapping("/{bookingId}/complete")
    @Operation(summary = "Mark seva as completed")
    public ResponseEntity<SevaBookingDTO> completeSeva(
            @PathVariable String bookingId,
            @RequestBody(required = false) Map<String, String> payload) {
        String prasadDetails = payload != null ? payload.get("prasadDetails") : null;
        SevaBookingDTO booking = sevaBookingService.completeSeva(bookingId, prasadDetails);
        return ResponseEntity.ok(booking);
    }

    @DeleteMapping("/{bookingId}")
    @Operation(summary = "Cancel seva booking (admin)")
    public ResponseEntity<SevaBookingDTO> cancelBooking(
            @PathVariable String bookingId,
            @RequestBody(required = false) Map<String, String> payload) {
        String reason = payload != null ? payload.get("reason") : "Cancelled by admin";
        SevaBookingDTO booking = sevaBookingService.cancelBooking(bookingId, reason);
        return ResponseEntity.ok(booking);
    }
}
