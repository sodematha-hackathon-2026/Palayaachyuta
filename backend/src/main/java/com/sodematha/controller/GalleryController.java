package com.sodematha.controller;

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
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * REST API controller for Gallery (photo albums)
 */
@RestController
@RequestMapping("/api/gallery")
@RequiredArgsConstructor
@Tag(name = "Gallery", description = "Photo gallery endpoints")
public class GalleryController {

    private final GalleryService galleryService;

    @GetMapping("/albums")
    @Operation(summary = "Get all albums", description = "Returns paginated list of photo albums")
    public ResponseEntity<ApiResponse<PageResponse<GalleryAlbum>>> getAlbums(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        Page<GalleryAlbum> albums = galleryService.getAlbums(PageRequest.of(page, size));
        return ResponseEntity.ok(ApiResponse.success(PageResponse.from(albums)));
    }

    @GetMapping("/albums/{id}")
    @Operation(summary = "Get album by ID", description = "Returns album details")
    public ResponseEntity<ApiResponse<GalleryAlbum>> getAlbum(@PathVariable Long id) {
        GalleryAlbum album = galleryService.getAlbumById(id);
        return ResponseEntity.ok(ApiResponse.success(album));
    }

    @GetMapping("/albums/{albumId}/photos")
    @Operation(summary = "Get photos in album", description = "Returns paginated photos for an album")
    public ResponseEntity<ApiResponse<PageResponse<GalleryPhoto>>> getPhotos(
            @PathVariable Long albumId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        Page<GalleryPhoto> photos = galleryService.getPhotosByAlbum(albumId, PageRequest.of(page, size));
        return ResponseEntity.ok(ApiResponse.success(PageResponse.from(photos)));
    }

    @GetMapping("/albums/latest")
    @Operation(summary = "Get latest photos", description = "Returns most recent photos across all albums")
    public ResponseEntity<ApiResponse<List<GalleryPhoto>>> getLatestPhotos(
            @RequestParam(defaultValue = "20") int limit) {
        List<GalleryPhoto> photos = galleryService.getLatestPhotos(limit);
        return ResponseEntity.ok(ApiResponse.success(photos));
    }
}
