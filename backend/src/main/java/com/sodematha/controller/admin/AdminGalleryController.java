package com.sodematha.controller.admin;

import com.sodematha.dto.ApiResponse;
import com.sodematha.dto.PageResponse;
import com.sodematha.entity.GalleryAlbum;
import com.sodematha.entity.GalleryPhoto;
import com.sodematha.service.GalleryService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import jakarta.validation.Valid;

/**
 * Admin controller for Gallery management
 */
@RestController
@RequestMapping("/api/admin/gallery")
@RequiredArgsConstructor
// TODO: Restore @PreAuthorize("hasRole('ADMIN')") in production
// @PreAuthorize("hasRole('ADMIN')")
@Tag(name = "Admin - Gallery", description = "Admin gallery management endpoints")
public class AdminGalleryController {

    private final GalleryService galleryService;

    // Album CRUD
    @GetMapping("/albums")
    @Operation(summary = "Get all albums (admin)")
    public ResponseEntity<ApiResponse<PageResponse<GalleryAlbum>>> getAlbums(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        Page<GalleryAlbum> albums = galleryService.getAllAlbumsAdmin(PageRequest.of(page, size));
        return ResponseEntity.ok(ApiResponse.success(PageResponse.from(albums)));
    }

    @PostMapping("/albums")
    @Operation(summary = "Create album")
    public ResponseEntity<ApiResponse<GalleryAlbum>> createAlbum(
            @Valid @RequestBody AlbumRequest request) {
        GalleryAlbum album = galleryService.createAlbum(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.success(album));
    }

    @PutMapping("/albums/{id}")
    @Operation(summary = "Update album")
    public ResponseEntity<ApiResponse<GalleryAlbum>> updateAlbum(
            @PathVariable Long id,
            @Valid @RequestBody AlbumRequest request) {
        GalleryAlbum album = galleryService.updateAlbum(id, request);
        return ResponseEntity.ok(ApiResponse.success(album));
    }

    @DeleteMapping("/albums/{id}")
    @Operation(summary = "Delete album")
    public ResponseEntity<Void> deleteAlbum(@PathVariable Long id) {
        galleryService.deleteAlbum(id);
        return ResponseEntity.noContent().build();
    }

    // Photo management
    @PostMapping(value = "/albums/{albumId}/photos", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @Operation(summary = "Upload photo to album")
    public ResponseEntity<ApiResponse<GalleryPhoto>> uploadPhoto(
            @PathVariable Long albumId,
            @RequestParam("file") MultipartFile file,
            @RequestParam(required = false) String caption,
            @RequestParam(required = false) String captionKannada) {
        GalleryPhoto photo = galleryService.uploadPhoto(albumId, file, caption, captionKannada);
        return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.success(photo));
    }

    @PutMapping("/photos/{id}")
    @Operation(summary = "Update photo")
    public ResponseEntity<ApiResponse<GalleryPhoto>> updatePhoto(
            @PathVariable Long id,
            @Valid @RequestBody PhotoUpdateRequest request) {
        GalleryPhoto photo = galleryService.updatePhoto(id, request);
        return ResponseEntity.ok(ApiResponse.success(photo));
    }

    @DeleteMapping("/photos/{id}")
    @Operation(summary = "Delete photo")
    public ResponseEntity<Void> deletePhoto(@PathVariable Long id) {
        galleryService.deletePhoto(id);
        return ResponseEntity.noContent().build();
    }

    @PatchMapping("/photos/{id}/order")
    @Operation(summary = "Update photo display order")
    public ResponseEntity<Void> updatePhotoOrder(
            @PathVariable Long id,
            @RequestParam Integer displayOrder) {
        galleryService.updatePhotoOrder(id, displayOrder);
        return ResponseEntity.ok().build();
    }

    // Request DTOs
    @lombok.Data
    public static class AlbumRequest {
        private String name;
        private String nameKannada;
        private String description;
        private String coverImageUrl;
        private Integer displayOrder;
        private Boolean isActive = true;
    }

    @lombok.Data
    public static class PhotoUpdateRequest {
        private String caption;
        private String captionKannada;
        private Integer displayOrder;
        private Boolean isActive;
    }
}
