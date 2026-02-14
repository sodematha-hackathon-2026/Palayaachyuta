package com.sodematha.service;

import com.sodematha.dto.StotraDTO;
import com.sodematha.entity.Stotra;
import com.sodematha.entity.StotraVerse;
import com.sodematha.exception.ResourceNotFoundException;
import com.sodematha.repository.StotraRepository;
import com.sodematha.repository.StotraVerseRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

/**
 * Service for Stotra operations
 */
@Service
@RequiredArgsConstructor
@Slf4j
@Transactional
public class StotraService {

    private final StotraRepository stotraRepository;
    private final StotraVerseRepository stotraVerseRepository;

    // ==================== Public API Methods ====================

    /**
     * Get all active stotras (for mobile app)
     */
    @Transactional(readOnly = true)
    public List<StotraDTO> getAllActiveStotras() {
        return stotraRepository.findByIsActiveTrueOrderByDisplayOrderAscIdAsc()
                .stream()
                .map(StotraDTO::fromEntity)
                .collect(Collectors.toList());
    }

    /**
     * Get stotra by stotraId (string ID)
     */
    @Transactional(readOnly = true)
    public StotraDTO getStotraByStotraId(String stotraId) {
        Stotra stotra = stotraRepository.findByStotraId(stotraId)
                .orElseThrow(() -> new ResourceNotFoundException("Stotra not found: " + stotraId));
        
        if (!stotra.getIsActive()) {
            throw new ResourceNotFoundException("Stotra not found: " + stotraId);
        }
        
        return StotraDTO.fromEntity(stotra);
    }

    /**
     * Get stotras by category
     */
    @Transactional(readOnly = true)
    public List<StotraDTO> getStotrasByCategory(String category) {
        return stotraRepository.findByCategoryAndIsActiveTrueOrderByDisplayOrderAsc(category)
                .stream()
                .map(StotraDTO::fromEntity)
                .collect(Collectors.toList());
    }

    /**
     * Get stotras by subcategory
     */
    @Transactional(readOnly = true)
    public List<StotraDTO> getStotrasBySubcategory(String subcategory) {
        return stotraRepository.findBySubcategoryAndIsActiveTrueOrderByDisplayOrderAsc(subcategory)
                .stream()
                .map(StotraDTO::fromEntity)
                .collect(Collectors.toList());
    }

    /**
     * Get featured stotras
     */
    @Transactional(readOnly = true)
    public List<StotraDTO> getFeaturedStotras() {
        return stotraRepository.findByFeaturedTrueAndIsActiveTrueOrderByDisplayOrderAsc()
                .stream()
                .map(StotraDTO::fromEntity)
                .collect(Collectors.toList());
    }

    /**
     * Search stotras
     */
    @Transactional(readOnly = true)
    public List<StotraDTO> searchStotras(String query) {
        return stotraRepository.searchStotras(query)
                .stream()
                .map(StotraDTO::fromEntity)
                .collect(Collectors.toList());
    }

    /**
     * Get stotras updated after timestamp (for sync)
     */
    @Transactional(readOnly = true)
    public List<StotraDTO> getStotrasUpdatedAfter(LocalDateTime timestamp) {
        return stotraRepository.findByUpdatedAtAfterOrderByUpdatedAtDesc(timestamp)
                .stream()
                .map(StotraDTO::fromEntity)
                .collect(Collectors.toList());
    }

    /**
     * Get categories
     */
    @Transactional(readOnly = true)
    public List<String> getCategories() {
        return stotraRepository.findDistinctCategories();
    }

    /**
     * Get subcategories
     */
    @Transactional(readOnly = true)
    public List<String> getSubcategories() {
        return stotraRepository.findDistinctSubcategories();
    }

    /**
     * Record play event
     */
    public void recordPlay(String stotraId) {
        Stotra stotra = stotraRepository.findByStotraId(stotraId)
                .orElseThrow(() -> new ResourceNotFoundException("Stotra not found: " + stotraId));
        stotraRepository.incrementPlayCount(stotra.getId());
    }

    /**
     * Record download event
     */
    public void recordDownload(String stotraId) {
        Stotra stotra = stotraRepository.findByStotraId(stotraId)
                .orElseThrow(() -> new ResourceNotFoundException("Stotra not found: " + stotraId));
        stotraRepository.incrementDownloadCount(stotra.getId());
    }

    // ==================== Admin API Methods ====================

    /**
     * Get all stotras for admin (includes inactive)
     */
    @Transactional(readOnly = true)
    public Page<StotraDTO> getAllStotrasAdmin(Pageable pageable) {
        return stotraRepository.findAllByOrderByDisplayOrderAscIdAsc(pageable)
                .map(StotraDTO::fromEntity);
    }

    /**
     * Search all stotras for admin
     */
    @Transactional(readOnly = true)
    public Page<StotraDTO> searchStotrasAdmin(String query, Pageable pageable) {
        return stotraRepository.searchAllStotras(query, pageable)
                .map(StotraDTO::fromEntity);
    }

    /**
     * Get stotra by database ID (admin)
     */
    @Transactional(readOnly = true)
    public StotraDTO getStotraById(Long id) {
        Stotra stotra = stotraRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Stotra not found: " + id));
        return StotraDTO.fromEntity(stotra);
    }

    /**
     * Create new stotra
     */
    public StotraDTO createStotra(StotraRequest request) {
        // Generate stotraId if not provided
        String stotraId = request.getStotraId();
        if (stotraId == null || stotraId.isEmpty()) {
            Integer maxId = stotraRepository.findMaxNumericStotraId();
            stotraId = String.valueOf((maxId != null ? maxId : 0) + 1);
        }

        // Check for duplicate stotraId
        if (stotraRepository.existsByStotraId(stotraId)) {
            throw new IllegalArgumentException("Stotra with ID " + stotraId + " already exists");
        }

        Stotra stotra = Stotra.builder()
                .stotraId(stotraId)
                .title(request.getTitle())
                .titleKannada(request.getTitleKannada())
                .titleSanskrit(request.getTitleSanskrit())
                .author(request.getAuthor())
                .category(request.getCategory() != null ? request.getCategory() : "stotra")
                .subcategory(request.getSubcategory())
                .duration(request.getDuration())
                .audioUrl(request.getAudioUrl())
                .source(request.getSource() != null ? request.getSource() : "local")
                .audioSource(request.getAudioSource())
                .description(request.getDescription())
                .benefits(request.getBenefits())
                .featured(request.getFeatured() != null ? request.getFeatured() : false)
                .isActive(request.getIsActive() != null ? request.getIsActive() : true)
                .displayOrder(request.getDisplayOrder() != null ? request.getDisplayOrder() : 0)
                .createdBy(request.getCreatedBy())
                .build();

        stotra = stotraRepository.save(stotra);

        // Add verses
        if (request.getVerses() != null && !request.getVerses().isEmpty()) {
            for (VerseRequest verseReq : request.getVerses()) {
                StotraVerse verse = StotraVerse.builder()
                        .stotra(stotra)
                        .verseNumber(verseReq.getNumber())
                        .kannadaText(verseReq.getKannada())
                        .englishText(verseReq.getEnglish())
                        .sanskritText(verseReq.getSanskrit())
                        .startTimeSeconds(verseReq.getStartTime())
                        .endTimeSeconds(verseReq.getEndTime())
                        .build();
                stotra.addVerse(verse);
            }
            stotra = stotraRepository.save(stotra);
        }

        log.info("Created stotra: {} - {}", stotra.getStotraId(), stotra.getTitle());
        return StotraDTO.fromEntity(stotra);
    }

    /**
     * Update stotra
     */
    public StotraDTO updateStotra(Long id, StotraRequest request) {
        Stotra stotra = stotraRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Stotra not found: " + id));

        // Update fields if provided
        if (request.getTitle() != null) stotra.setTitle(request.getTitle());
        if (request.getTitleKannada() != null) stotra.setTitleKannada(request.getTitleKannada());
        if (request.getTitleSanskrit() != null) stotra.setTitleSanskrit(request.getTitleSanskrit());
        if (request.getAuthor() != null) stotra.setAuthor(request.getAuthor());
        if (request.getCategory() != null) stotra.setCategory(request.getCategory());
        if (request.getSubcategory() != null) stotra.setSubcategory(request.getSubcategory());
        if (request.getDuration() != null) stotra.setDuration(request.getDuration());
        if (request.getAudioUrl() != null) stotra.setAudioUrl(request.getAudioUrl());
        if (request.getSource() != null) stotra.setSource(request.getSource());
        if (request.getAudioSource() != null) stotra.setAudioSource(request.getAudioSource());
        if (request.getDescription() != null) stotra.setDescription(request.getDescription());
        if (request.getBenefits() != null) stotra.setBenefits(request.getBenefits());
        if (request.getFeatured() != null) stotra.setFeatured(request.getFeatured());
        if (request.getIsActive() != null) stotra.setIsActive(request.getIsActive());
        if (request.getDisplayOrder() != null) stotra.setDisplayOrder(request.getDisplayOrder());
        if (request.getUpdatedBy() != null) stotra.setUpdatedBy(request.getUpdatedBy());

        // Update verses if provided
        if (request.getVerses() != null) {
            stotra.clearVerses();
            for (VerseRequest verseReq : request.getVerses()) {
                StotraVerse verse = StotraVerse.builder()
                        .stotra(stotra)
                        .verseNumber(verseReq.getNumber())
                        .kannadaText(verseReq.getKannada())
                        .englishText(verseReq.getEnglish())
                        .sanskritText(verseReq.getSanskrit())
                        .startTimeSeconds(verseReq.getStartTime())
                        .endTimeSeconds(verseReq.getEndTime())
                        .build();
                stotra.addVerse(verse);
            }
        }

        stotra = stotraRepository.save(stotra);
        log.info("Updated stotra: {} - {}", stotra.getStotraId(), stotra.getTitle());
        return StotraDTO.fromEntity(stotra);
    }

    /**
     * Delete stotra
     */
    public void deleteStotra(Long id) {
        Stotra stotra = stotraRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Stotra not found: " + id));
        
        stotraRepository.delete(stotra);
        log.info("Deleted stotra: {} - {}", stotra.getStotraId(), stotra.getTitle());
    }

    /**
     * Toggle stotra active status
     */
    public StotraDTO toggleActive(Long id) {
        Stotra stotra = stotraRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Stotra not found: " + id));
        
        stotra.setIsActive(!stotra.getIsActive());
        stotra = stotraRepository.save(stotra);
        
        log.info("Toggled stotra {} active status to: {}", id, stotra.getIsActive());
        return StotraDTO.fromEntity(stotra);
    }

    /**
     * Toggle stotra featured status
     */
    public StotraDTO toggleFeatured(Long id) {
        Stotra stotra = stotraRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Stotra not found: " + id));
        
        stotra.setFeatured(!stotra.getFeatured());
        stotra = stotraRepository.save(stotra);
        
        log.info("Toggled stotra {} featured status to: {}", id, stotra.getFeatured());
        return StotraDTO.fromEntity(stotra);
    }

    /**
     * Update display order
     */
    public void updateDisplayOrder(Long id, Integer displayOrder) {
        Stotra stotra = stotraRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Stotra not found: " + id));
        
        stotra.setDisplayOrder(displayOrder);
        stotraRepository.save(stotra);
    }

    /**
     * Get statistics
     */
    @Transactional(readOnly = true)
    public StotraStats getStats() {
        long totalActive = stotraRepository.countByIsActiveTrue();
        long totalStotras = stotraRepository.countByCategoryAndIsActiveTrue("stotra");
        long totalSongs = stotraRepository.countByCategoryAndIsActiveTrue("song");
        
        return StotraStats.builder()
                .totalActive(totalActive)
                .totalStotras(totalStotras)
                .totalSongs(totalSongs)
                .build();
    }

    // ==================== Request/Response DTOs ====================

    @lombok.Data
    @lombok.Builder
    @lombok.NoArgsConstructor
    @lombok.AllArgsConstructor
    public static class StotraRequest {
        private String stotraId;
        private String title;
        private String titleKannada;
        private String titleSanskrit;
        private String author;
        private String category;
        private String subcategory;
        private String duration;
        private String audioUrl;
        private String source;
        private String audioSource;
        private String description;
        private String benefits;
        private Boolean featured;
        private Boolean isActive;
        private Integer displayOrder;
        private String createdBy;
        private String updatedBy;
        private List<VerseRequest> verses;
    }

    @lombok.Data
    @lombok.Builder
    @lombok.NoArgsConstructor
    @lombok.AllArgsConstructor
    public static class VerseRequest {
        private Integer number;
        private String kannada;
        private String english;
        private String sanskrit;
        private Double startTime;
        private Double endTime;
    }

    @lombok.Data
    @lombok.Builder
    @lombok.NoArgsConstructor
    @lombok.AllArgsConstructor
    public static class StotraStats {
        private long totalActive;
        private long totalStotras;
        private long totalSongs;
    }
}
