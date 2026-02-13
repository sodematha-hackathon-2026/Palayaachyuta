package com.sodematha.controller.admin;

import com.sodematha.dto.ApiResponse;
import com.sodematha.dto.PageResponse;
import com.sodematha.entity.ContactMessage;
import com.sodematha.service.ContactService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

/**
 * Admin controller for Contact message management
 */
@RestController
@RequestMapping("/api/admin/contact")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
@Tag(name = "Admin - Contact", description = "Admin contact message management endpoints")
public class AdminContactController {

    private final ContactService contactService;

    @GetMapping
    @Operation(summary = "Get all contact messages")
    public ResponseEntity<ApiResponse<PageResponse<ContactMessage>>> getAll(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size,
            @RequestParam(required = false) String status) {
        Page<ContactMessage> messages = contactService.getAllMessages(PageRequest.of(page, size), status);
        return ResponseEntity.ok(ApiResponse.success(PageResponse.from(messages)));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get contact message by ID")
    public ResponseEntity<ApiResponse<ContactMessage>> getById(@PathVariable Long id) {
        ContactMessage message = contactService.getMessageById(id);
        return ResponseEntity.ok(ApiResponse.success(message));
    }

    @GetMapping("/stats")
    @Operation(summary = "Get message statistics")
    public ResponseEntity<ApiResponse<Map<String, Long>>> getStats() {
        Map<String, Long> stats = contactService.getMessageStats();
        return ResponseEntity.ok(ApiResponse.success(stats));
    }

    @PatchMapping("/{id}/status")
    @Operation(summary = "Update message status")
    public ResponseEntity<ApiResponse<ContactMessage>> updateStatus(
            @PathVariable Long id,
            @RequestParam ContactMessage.ContactStatus status,
            Authentication authentication) {
        String adminUid = authentication.getName();
        ContactMessage message = contactService.updateMessageStatus(id, status, adminUid);
        return ResponseEntity.ok(ApiResponse.success(message));
    }

    @PatchMapping("/{id}/notes")
    @Operation(summary = "Add admin notes")
    public ResponseEntity<ApiResponse<ContactMessage>> addNotes(
            @PathVariable Long id,
            @RequestBody Map<String, String> payload) {
        String notes = payload.get("notes");
        ContactMessage message = contactService.addAdminNotes(id, notes);
        return ResponseEntity.ok(ApiResponse.success(message));
    }

    @PatchMapping("/{id}/reply")
    @Operation(summary = "Mark as replied")
    public ResponseEntity<ApiResponse<ContactMessage>> markReplied(
            @PathVariable Long id,
            Authentication authentication) {
        String adminUid = authentication.getName();
        ContactMessage message = contactService.markAsReplied(id, adminUid);
        return ResponseEntity.ok(ApiResponse.success(message));
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Delete contact message")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        contactService.deleteMessage(id);
        return ResponseEntity.noContent().build();
    }
}
