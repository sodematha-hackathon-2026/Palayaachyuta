package com.sodematha.controller.admin;

import com.sodematha.dto.ApiResponse;
import com.sodematha.dto.PageResponse;
import com.sodematha.entity.Room;
import com.sodematha.service.RoomService;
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
 * Admin controller for Room management
 */
@RestController
@RequestMapping("/api/admin/rooms")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
@Tag(name = "Admin - Rooms", description = "Admin room management endpoints")
public class AdminRoomController {

    private final RoomService roomService;

    @GetMapping
    @Operation(summary = "Get all rooms (admin)")
    public ResponseEntity<ApiResponse<PageResponse<Room>>> getAll(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        Page<Room> rooms = roomService.getAllRoomsAdmin(PageRequest.of(page, size));
        return ResponseEntity.ok(ApiResponse.success(PageResponse.from(rooms)));
    }

    @PostMapping
    @Operation(summary = "Create room")
    public ResponseEntity<ApiResponse<Room>> create(@Valid @RequestBody RoomRequest request) {
        Room room = roomService.createRoom(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.success(room));
    }

    @PutMapping("/{id}")
    @Operation(summary = "Update room")
    public ResponseEntity<ApiResponse<Room>> update(
            @PathVariable Long id,
            @Valid @RequestBody RoomRequest request) {
        Room room = roomService.updateRoom(id, request);
        return ResponseEntity.ok(ApiResponse.success(room));
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Delete room")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        roomService.deleteRoom(id);
        return ResponseEntity.noContent().build();
    }

    @PatchMapping("/{id}/toggle")
    @Operation(summary = "Toggle room availability")
    public ResponseEntity<ApiResponse<Room>> toggleAvailable(@PathVariable Long id) {
        Room room = roomService.toggleAvailable(id);
        return ResponseEntity.ok(ApiResponse.success(room));
    }

    @PatchMapping("/{id}/order")
    @Operation(summary = "Update display order")
    public ResponseEntity<Void> updateOrder(
            @PathVariable Long id,
            @RequestParam Integer displayOrder) {
        roomService.updateDisplayOrder(id, displayOrder);
        return ResponseEntity.ok().build();
    }

    // Request DTO
    @lombok.Data
    public static class RoomRequest {
        private Room.RoomType roomType;
        private String name;
        private String description;
        private BigDecimal pricePerNight;
        private Integer capacity;
        private Integer totalRooms;
        private String amenities; // JSON array
        private String imageUrls; // JSON array
        private Integer displayOrder = 0;
        private Boolean isAvailable = true;
    }
}
