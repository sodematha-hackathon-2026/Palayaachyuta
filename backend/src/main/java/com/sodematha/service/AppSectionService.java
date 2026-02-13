package com.sodematha.service;

import com.sodematha.dto.AppSectionDTO;
import com.sodematha.dto.AppSectionRequest;
import com.sodematha.entity.AppSection;
import com.sodematha.repository.AppSectionRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

/**
 * Service for managing app sections
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class AppSectionService {

    private final AppSectionRepository appSectionRepository;

    /**
     * Get all app sections
     */
    public List<AppSectionDTO> getAllSections() {
        List<AppSection> sections = appSectionRepository.findAll();
        return sections.stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    /**
     * Get enabled sections only (for mobile app)
     */
    public Map<String, Boolean> getEnabledSections() {
        List<AppSection> sections = appSectionRepository.findAll();
        return sections.stream()
                .collect(Collectors.toMap(
                        AppSection::getSectionName,
                        AppSection::getIsEnabled
                ));
    }

    /**
     * Get section by ID
     */
    public AppSectionDTO getSectionById(Long id) {
        AppSection section = appSectionRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Section not found: " + id));
        return mapToDTO(section);
    }

    /**
     * Get section by name
     */
    public AppSectionDTO getSectionByName(String sectionName) {
        AppSection section = appSectionRepository.findBySectionName(sectionName)
                .orElseThrow(() -> new IllegalArgumentException("Section not found: " + sectionName));
        return mapToDTO(section);
    }

    /**
     * Create or update section
     */
    @Transactional
    public AppSectionDTO createOrUpdateSection(AppSectionRequest request, String updatedBy) {
        AppSection section = appSectionRepository.findBySectionName(request.getSectionName())
                .map(existing -> {
                    existing.setIsEnabled(request.getIsEnabled());
                    existing.setDescription(request.getDescription());
                    existing.setUpdatedBy(updatedBy);
                    log.info("Updating section: {} by {}", request.getSectionName(), updatedBy);
                    return existing;
                })
                .orElseGet(() -> {
                    log.info("Creating section: {} by {}", request.getSectionName(), updatedBy);
                    return AppSection.builder()
                            .sectionName(request.getSectionName())
                            .isEnabled(request.getIsEnabled())
                            .description(request.getDescription())
                            .updatedBy(updatedBy)
                            .build();
                });

        AppSection saved = appSectionRepository.save(section);
        return mapToDTO(saved);
    }

    /**
     * Toggle section enabled state
     */
    @Transactional
    public AppSectionDTO toggleSection(Long id, Boolean isEnabled, String updatedBy) {
        AppSection section = appSectionRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Section not found: " + id));
        
        section.setIsEnabled(isEnabled);
        section.setUpdatedBy(updatedBy);
        
        AppSection updated = appSectionRepository.save(section);
        log.info("Toggled section: {} to {} by {}", section.getSectionName(), isEnabled, updatedBy);
        return mapToDTO(updated);
    }

    /**
     * Toggle section by name
     */
    @Transactional
    public AppSectionDTO toggleSectionByName(String sectionName, Boolean isEnabled, String updatedBy) {
        AppSection section = appSectionRepository.findBySectionName(sectionName)
                .orElseThrow(() -> new IllegalArgumentException("Section not found: " + sectionName));
        
        section.setIsEnabled(isEnabled);
        section.setUpdatedBy(updatedBy);
        
        AppSection updated = appSectionRepository.save(section);
        log.info("Toggled section: {} to {} by {}", sectionName, isEnabled, updatedBy);
        return mapToDTO(updated);
    }

    /**
     * Delete section
     */
    @Transactional
    public void deleteSection(Long id) {
        if (!appSectionRepository.existsById(id)) {
            throw new IllegalArgumentException("Section not found: " + id);
        }
        appSectionRepository.deleteById(id);
        log.info("Deleted section: {}", id);
    }

    /**
     * Initialize default sections
     */
    @Transactional
    public void initializeDefaultSections() {
        String[] defaultSections = {
            "gallery", "artifacts", "panchanga", "stotras", 
            "sevas", "room_booking", "announcements", "donations"
        };

        for (String sectionName : defaultSections) {
            if (!appSectionRepository.existsBySectionName(sectionName)) {
                AppSection section = AppSection.builder()
                        .sectionName(sectionName)
                        .isEnabled(true)
                        .description("Default section: " + sectionName)
                        .updatedBy("system")
                        .build();
                appSectionRepository.save(section);
                log.info("Initialized default section: {}", sectionName);
            }
        }
    }

    // Helper method to map entity to DTO
    private AppSectionDTO mapToDTO(AppSection section) {
        return AppSectionDTO.builder()
                .id(section.getId())
                .sectionName(section.getSectionName())
                .isEnabled(section.getIsEnabled())
                .description(section.getDescription())
                .updatedBy(section.getUpdatedBy())
                .updatedAt(section.getUpdatedAt())
                .build();
    }
}
