package com.sodematha.controller;

import com.sodematha.dto.ApiResponse;
import com.sodematha.entity.ContactMessage;
import com.sodematha.service.ContactService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import java.util.Map;

/**
 * REST API controller for Contact information and inquiries
 */
@RestController
@RequestMapping("/api/contact")
@RequiredArgsConstructor
@Tag(name = "Contact", description = "Contact information and inquiries endpoints")
public class ContactController {

    private final ContactService contactService;

    @GetMapping
    @Operation(summary = "Get contact info", description = "Returns temple contact information")
    public ResponseEntity<ApiResponse<ContactInfoResponse>> getContactInfo() {
        ContactInfoResponse info = contactService.getContactInfo();
        return ResponseEntity.ok(ApiResponse.success(info));
    }

    @PostMapping("/submit")
    @Operation(summary = "Submit inquiry", description = "Submit a contact form inquiry")
    public ResponseEntity<ApiResponse<Map<String, String>>> submitInquiry(
            @Valid @RequestBody ContactSubmitRequest request) {
        String ticketId = contactService.submitInquiry(request);
        return ResponseEntity.ok(ApiResponse.success(Map.of("ticketId", ticketId)));
    }

    // Response DTO for contact info
    @lombok.Data
    @lombok.Builder
    @lombok.NoArgsConstructor
    @lombok.AllArgsConstructor
    public static class ContactInfoResponse {
        private String address;
        private String[] phone;
        private String[] email;
        private String mapUrl;
        private SocialLinks socialLinks;

        @lombok.Data
        @lombok.Builder
        @lombok.NoArgsConstructor
        @lombok.AllArgsConstructor
        public static class SocialLinks {
            private String facebook;
            private String instagram;
            private String youtube;
            private String twitter;
        }
    }

    // Request DTO for contact submission
    @lombok.Data
    public static class ContactSubmitRequest {
        @NotBlank
        private String name;
        
        @NotBlank
        @Email
        private String email;
        
        private String phone;
        
        @NotBlank
        private String subject;
        
        @NotBlank
        private String message;
    }
}
