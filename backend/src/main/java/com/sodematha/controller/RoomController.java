package com.sodematha.controller;

import com.sodematha.dto.ApiResponse;
import com.sodematha.entity.Room;
import com.sodematha.service.RoomService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;

/**
 * REST API controller for Rooms (accommodation)
 */
@RestController
@RequestMapping("/api/rooms")
@RequiredArgsConstructor
@Tag(name = "Rooms", description = "Accommodation room endpoints")
public class RoomController {

    private final RoomService roomService;

    @GetMapping
    @Operation(summary = "Get all rooms", description = "Returns list of all room types")
    public ResponseEntity<ApiResponse<List<Room>>> getAll() {
        List<Room> rooms = roomService.getAllRooms();
        return ResponseEntity.ok(ApiResponse.success(rooms));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get room by ID", description = "Returns room details")
    public ResponseEntity<ApiResponse<Room>> getById(@PathVariable Long id) {
        Room room = roomService.getRoomById(id);
        return ResponseEntity.ok(ApiResponse.success(room));
    }

    @GetMapping("/{id}/availability/{date}")
    @Operation(summary = "Check room availability", description = "Check room availability for a date range")
    public ResponseEntity<ApiResponse<List<RoomAvailabilityResponse>>> checkAvailability(
            @PathVariable Long id,
            @PathVariable @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate checkOut) {
        List<RoomAvailabilityResponse> availability = roomService.checkAvailability(id, date, checkOut);
        return ResponseEntity.ok(ApiResponse.success(availability));
    }

    // Response DTO for room availability
    @lombok.Data
    @lombok.Builder
    @lombok.NoArgsConstructor
    @lombok.AllArgsConstructor
    public static class RoomAvailabilityResponse {
        private Long roomId;
        private LocalDate date;
        private boolean isAvailable;
        private int availableRooms;
    }
}
