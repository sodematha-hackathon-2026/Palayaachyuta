package com.sodematha.controller.admin;

import com.sodematha.dto.ApiResponse;
import com.sodematha.dto.PageResponse;
import com.sodematha.entity.Announcement;
import com.sodematha.service.NewsService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;
import java.time.LocalDateTime;

/**
 * Admin controller for News/Announcements management
 */
@RestController
@RequestMapping("/api/admin/news")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
@Tag(name = "Admin - News", description = "Admin news/announcements management endpoints")
public class AdminNewsController {

    private final NewsService newsService;

    @GetMapping
    @Operation(summary = "Get all announcements (admin)")
    public ResponseEntity<ApiResponse<PageResponse<Announcement>>> getAll(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        Page<Announcement> newsPage = newsService.getAllNewsAdmin(PageRequest.of(page, size));
        return ResponseEntity.ok(ApiResponse.success(PageResponse.from(newsPage)));
    }

    @PostMapping
    @Operation(summary = "Create announcement")
    public ResponseEntity<ApiResponse<Announcement>> create(@Valid @RequestBody AnnouncementRequest request) {
        Announcement news = newsService.createNews(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.success(news));
    }

    @PutMapping("/{id}")
    @Operation(summary = "Update announcement")
    public ResponseEntity<ApiResponse<Announcement>> update(
            @PathVariable Long id,
            @Valid @RequestBody AnnouncementRequest request) {
        Announcement news = newsService.updateNews(id, request);
        return ResponseEntity.ok(ApiResponse.success(news));
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Delete announcement")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        newsService.deleteNews(id);
        return ResponseEntity.noContent().build();
    }

    @PatchMapping("/{id}/toggle")
    @Operation(summary = "Toggle active status")
    public ResponseEntity<ApiResponse<Announcement>> toggleActive(@PathVariable Long id) {
        Announcement news = newsService.toggleActive(id);
        return ResponseEntity.ok(ApiResponse.success(news));
    }

    // Request DTO
    @lombok.Data
    public static class AnnouncementRequest {
        private String title;
        private String titleKannada;
        private String content;
        private String contentKannada;
        private String imageUrl;
        private String category;
        private Boolean isPinned = false;
        @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME)
        private LocalDateTime publishedAt;
        @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME)
        private LocalDateTime expiresAt;
        private Boolean isActive = true;
    }
}
