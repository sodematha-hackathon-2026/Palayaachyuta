package com.sodematha.service;

import com.sodematha.dto.ArtifactDTO;
import com.sodematha.dto.ArtifactRequest;
import com.sodematha.dto.PageResponse;
import com.sodematha.entity.Artifact;
import com.sodematha.repository.ArtifactRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/**
 * Service for managing artifacts
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class ArtifactService {

    private final ArtifactRepository artifactRepository;

    /**
     * Get all artifacts with pagination (for controller - returns Page<Artifact>)
     */
    public Page<Artifact> getAllArtifacts(Pageable pageable, String language) {
        if (language != null && !language.isEmpty()) {
            return artifactRepository.findByLanguageAndIsActiveTrue(language, pageable);
        }
        return artifactRepository.findByIsActiveTrue(pageable);
    }

    /**
     * Get all artifacts with pagination (legacy - returns PageResponse<ArtifactDTO>)
     */
    public PageResponse<ArtifactDTO> getAllArtifacts(int page, int size, String category) {
        Pageable pageable = PageRequest.of(page, size, Sort.by("createdAt").descending());
        
        Page<Artifact> artifactPage;
        if (category != null && !category.isEmpty()) {
            artifactPage = artifactRepository.findByCategoryAndIsActiveTrue(category, pageable);
        } else {
            artifactPage = artifactRepository.findByIsActiveTrue(pageable);
        }
        
        return mapToPageResponse(artifactPage);
    }

    /**
     * Get artifact by ID (returns entity for controller)
     */
    public Artifact getArtifactById(Long id) {
        return artifactRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Artifact not found: " + id));
    }

    /**
     * Get artifact DTO by ID
     */
    public ArtifactDTO getArtifactDTOById(Long id) {
        Artifact artifact = getArtifactById(id);
        return mapToDTO(artifact);
    }

    /**
     * Get artifacts by category with pagination
     */
    public Page<Artifact> getArtifactsByCategory(String category, Pageable pageable) {
        return artifactRepository.findByCategoryAndIsActiveTrue(category, pageable);
    }

    /**
     * Search artifacts (for controller - returns Page<Artifact>)
     */
    public Page<Artifact> searchArtifacts(String query, Pageable pageable) {
        return artifactRepository.searchArtifacts(query, pageable);
    }

    /**
     * Create new artifact
     */
    @Transactional
    public Artifact createArtifact(ArtifactRequest request, String createdBy) {
        Artifact artifact = Artifact.builder()
                .title(request.getTitle())
                .description(request.getDescription())
                .category(request.getCategory())
                .imageUrl(request.getImageUrl())
                .audioUrl(request.getAudioUrl())
                .videoUrl(request.getVideoUrl())
                .language(request.getLanguage())
                .tags(request.getTags())
                .isActive(request.getIsActive() != null ? request.getIsActive() : true)
                .createdBy(createdBy)
                .build();
        
        Artifact saved = artifactRepository.save(artifact);
        log.info("Created artifact: {} by {}", saved.getId(), createdBy);
        return saved;
    }

    /**
     * Update artifact
     */
    @Transactional
    public Artifact updateArtifact(Long id, ArtifactRequest request) {
        Artifact artifact = artifactRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Artifact not found: " + id));
        
        artifact.setTitle(request.getTitle());
        artifact.setDescription(request.getDescription());
        artifact.setCategory(request.getCategory());
        artifact.setImageUrl(request.getImageUrl());
        artifact.setAudioUrl(request.getAudioUrl());
        artifact.setVideoUrl(request.getVideoUrl());
        artifact.setLanguage(request.getLanguage());
        artifact.setTags(request.getTags());
        
        if (request.getIsActive() != null) {
            artifact.setIsActive(request.getIsActive());
        }
        
        Artifact updated = artifactRepository.save(artifact);
        log.info("Updated artifact: {}", id);
        return updated;
    }

    /**
     * Delete artifact (soft delete)
     */
    @Transactional
    public void deleteArtifact(Long id) {
        Artifact artifact = artifactRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Artifact not found: " + id));
        
        artifact.setIsActive(false);
        artifactRepository.save(artifact);
        log.info("Soft deleted artifact: {}", id);
    }

    /**
     * Search artifacts
     */
    public PageResponse<ArtifactDTO> searchArtifacts(String query, int page, int size) {
        Pageable pageable = PageRequest.of(page, size);
        Page<Artifact> results = artifactRepository.searchArtifacts(query, pageable);
        return mapToPageResponse(results);
    }

    /**
     * Increment view count
     */
    @Transactional
    public void incrementViewCount(Long id) {
        Artifact artifact = artifactRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Artifact not found: " + id));
        
        artifact.setViewCount(artifact.getViewCount() + 1);
        artifactRepository.save(artifact);
    }

    private ArtifactDTO mapToDTO(Artifact artifact) {
        return ArtifactDTO.builder()
                .id(artifact.getId())
                .title(artifact.getTitle())
                .description(artifact.getDescription())
                .category(artifact.getCategory())
                .imageUrl(artifact.getImageUrl())
                .audioUrl(artifact.getAudioUrl())
                .videoUrl(artifact.getVideoUrl())
                .language(artifact.getLanguage())
                .tags(artifact.getTags())
                .viewCount(artifact.getViewCount())
                .downloadCount(artifact.getDownloadCount())
                .isActive(artifact.getIsActive())
                .createdAt(artifact.getCreatedAt())
                .updatedAt(artifact.getUpdatedAt())
                .createdBy(artifact.getCreatedBy())
                .build();
    }

    private PageResponse<ArtifactDTO> mapToPageResponse(Page<Artifact> page) {
        return PageResponse.<ArtifactDTO>builder()
                .content(page.getContent().stream().map(this::mapToDTO).toList())
                .pageNumber(page.getNumber())
                .pageSize(page.getSize())
                .totalElements(page.getTotalElements())
                .totalPages(page.getTotalPages())
                .first(page.isFirst())
                .last(page.isLast())
                .build();
    }
}
