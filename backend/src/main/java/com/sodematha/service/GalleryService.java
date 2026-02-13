package com.sodematha.service;

import com.sodematha.controller.admin.AdminGalleryController.AlbumRequest;
import com.sodematha.controller.admin.AdminGalleryController.PhotoUpdateRequest;
import com.sodematha.entity.GalleryAlbum;
import com.sodematha.entity.GalleryPhoto;
import com.sodematha.exception.ResourceNotFoundException;
import com.sodematha.repository.GalleryAlbumRepository;
import com.sodematha.repository.GalleryPhotoRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

/**
 * Service for Gallery operations
 */
@Service
@RequiredArgsConstructor
@Slf4j
@Transactional
public class GalleryService {

    private final GalleryAlbumRepository albumRepository;
    private final GalleryPhotoRepository photoRepository;
    private final FirebaseStorageService storageService;

    // Public methods
    @Transactional(readOnly = true)
    public List<GalleryAlbum> getActiveAlbums() {
        return albumRepository.findByIsActiveTrueOrderByDisplayOrderAsc();
    }

    @Transactional(readOnly = true)
    public Page<GalleryAlbum> getAlbums(Pageable pageable) {
        return albumRepository.findByIsActiveTrueOrderByDisplayOrderAsc(pageable);
    }

    @Transactional(readOnly = true)
    public GalleryAlbum getAlbumById(Long id) {
        return albumRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Album not found: " + id));
    }

    @Transactional(readOnly = true)
    public Page<GalleryPhoto> getAlbumPhotos(Long albumId, Pageable pageable) {
        return photoRepository.findByAlbumIdAndIsActiveTrueOrderByDisplayOrderAsc(albumId, pageable);
    }

    @Transactional(readOnly = true)
    public Page<GalleryPhoto> getPhotosByAlbum(Long albumId, Pageable pageable) {
        return photoRepository.findByAlbumIdAndIsActiveTrueOrderByDisplayOrderAsc(albumId, pageable);
    }

    @Transactional(readOnly = true)
    public List<GalleryPhoto> getLatestPhotos(int limit) {
        return photoRepository.findLatestPhotos(PageRequest.of(0, limit));
    }

    // Admin methods
    @Transactional(readOnly = true)
    public Page<GalleryAlbum> getAllAlbumsAdmin(Pageable pageable) {
        return albumRepository.findAll(pageable);
    }

    public GalleryAlbum createAlbum(AlbumRequest request) {
        GalleryAlbum album = new GalleryAlbum();
        album.setName(request.getName());
        album.setNameKannada(request.getNameKannada());
        album.setDescription(request.getDescription());
        album.setCoverImageUrl(request.getCoverImageUrl());
        album.setDisplayOrder(request.getDisplayOrder() != null ? request.getDisplayOrder() : 0);
        album.setIsActive(request.getIsActive() != null ? request.getIsActive() : true);
        
        log.info("Creating gallery album: {}", request.getName());
        return albumRepository.save(album);
    }

    public GalleryAlbum updateAlbum(Long id, AlbumRequest request) {
        GalleryAlbum album = getAlbumById(id);
        
        if (request.getName() != null) album.setName(request.getName());
        if (request.getNameKannada() != null) album.setNameKannada(request.getNameKannada());
        if (request.getDescription() != null) album.setDescription(request.getDescription());
        if (request.getCoverImageUrl() != null) album.setCoverImageUrl(request.getCoverImageUrl());
        if (request.getDisplayOrder() != null) album.setDisplayOrder(request.getDisplayOrder());
        if (request.getIsActive() != null) album.setIsActive(request.getIsActive());
        
        log.info("Updating gallery album: {}", id);
        return albumRepository.save(album);
    }

    public void deleteAlbum(Long id) {
        GalleryAlbum album = getAlbumById(id);
        // Also delete all photos in album
        photoRepository.deleteByAlbumId(id);
        albumRepository.delete(album);
        log.info("Deleted gallery album and photos: {}", id);
    }

    // Photo operations
    public GalleryPhoto uploadPhoto(Long albumId, MultipartFile file, String caption, String captionKannada) {
        GalleryAlbum album = getAlbumById(albumId);
        
        String imageUrl = storageService.uploadFile(file, "gallery/" + albumId);
        
        GalleryPhoto photo = new GalleryPhoto();
        photo.setAlbum(album);
        photo.setImageUrl(imageUrl);
        photo.setCaption(caption);
        photo.setCaptionKannada(captionKannada);
        photo.setDisplayOrder(0);
        photo.setIsActive(true);
        
        // Update album photo count
        album.setPhotoCount(album.getPhotoCount() + 1);
        albumRepository.save(album);
        
        log.info("Uploaded photo to album: {}", albumId);
        return photoRepository.save(photo);
    }

    public GalleryPhoto updatePhoto(Long id, PhotoUpdateRequest request) {
        GalleryPhoto photo = photoRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Photo not found: " + id));
        
        if (request.getCaption() != null) photo.setCaption(request.getCaption());
        if (request.getCaptionKannada() != null) photo.setCaptionKannada(request.getCaptionKannada());
        if (request.getDisplayOrder() != null) photo.setDisplayOrder(request.getDisplayOrder());
        if (request.getIsActive() != null) photo.setIsActive(request.getIsActive());
        
        return photoRepository.save(photo);
    }

    public void deletePhoto(Long id) {
        GalleryPhoto photo = photoRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Photo not found: " + id));
        
        Long albumId = photo.getAlbum().getId();
        photoRepository.delete(photo);
        
        // Update album photo count
        GalleryAlbum album = getAlbumById(albumId);
        album.setPhotoCount(Math.max(0, album.getPhotoCount() - 1));
        albumRepository.save(album);
        
        log.info("Deleted photo: {}", id);
    }

    public void updatePhotoOrder(Long id, Integer displayOrder) {
        GalleryPhoto photo = photoRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Photo not found: " + id));
        photo.setDisplayOrder(displayOrder);
        photoRepository.save(photo);
    }
}
