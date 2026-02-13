package com.sodematha.service;

import com.sodematha.controller.admin.AdminGuruController.GuruRequest;
import com.sodematha.entity.Guru;
import com.sodematha.exception.ResourceNotFoundException;
import com.sodematha.repository.GuruRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

/**
 * Service for Guru operations
 */
@Service
@RequiredArgsConstructor
@Slf4j
@Transactional
public class GuruService {

    private final GuruRepository guruRepository;

    // Public methods
    @Transactional(readOnly = true)
    public List<Guru> getParampare() {
        return guruRepository.findByIsActiveTrueOrderByDisplayOrderAsc();
    }

    @Transactional(readOnly = true)
    public List<Guru> getAllGurus() {
        return guruRepository.findByIsActiveTrueOrderByDisplayOrderAsc();
    }

    @Transactional(readOnly = true)
    public Guru getCurrentGuru() {
        return guruRepository.findByIsCurrentTrueAndIsActiveTrue()
                .orElseThrow(() -> new ResourceNotFoundException("Current peetadhipathi not found"));
    }

    @Transactional(readOnly = true)
    public Guru getGuruById(Long id) {
        return guruRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Guru not found: " + id));
    }

    // Admin methods
    @Transactional(readOnly = true)
    public List<Guru> getAllGurusAdmin() {
        return guruRepository.findAllByOrderByDisplayOrderAsc();
    }

    public Guru createGuru(GuruRequest request) {
        Guru guru = new Guru();
        mapRequestToEntity(request, guru);
        
        // If setting as current, unset previous current
        if (Boolean.TRUE.equals(request.getIsCurrent())) {
            guruRepository.findByIsCurrentTrueAndIsActiveTrue()
                    .ifPresent(current -> {
                        current.setIsCurrent(false);
                        guruRepository.save(current);
                    });
        }
        
        log.info("Creating guru: {}", request.getName());
        return guruRepository.save(guru);
    }

    public Guru updateGuru(Long id, GuruRequest request) {
        Guru guru = getGuruById(id);
        mapRequestToEntity(request, guru);
        
        // Handle current status change
        if (Boolean.TRUE.equals(request.getIsCurrent()) && !guru.getIsCurrent()) {
            guruRepository.findByIsCurrentTrueAndIsActiveTrue()
                    .ifPresent(current -> {
                        if (!current.getId().equals(id)) {
                            current.setIsCurrent(false);
                            guruRepository.save(current);
                        }
                    });
        }
        
        log.info("Updating guru: {}", id);
        return guruRepository.save(guru);
    }

    public void deleteGuru(Long id) {
        Guru guru = getGuruById(id);
        guruRepository.delete(guru);
        log.info("Deleted guru: {}", id);
    }

    public Guru setCurrentGuru(Long id) {
        // Unset previous current
        guruRepository.findByIsCurrentTrueAndIsActiveTrue()
                .ifPresent(current -> {
                    current.setIsCurrent(false);
                    guruRepository.save(current);
                });
        
        // Set new current
        Guru guru = getGuruById(id);
        guru.setIsCurrent(true);
        log.info("Set current peetadhipathi: {}", id);
        return guruRepository.save(guru);
    }

    public void updateDisplayOrder(Long id, Integer displayOrder) {
        Guru guru = getGuruById(id);
        guru.setDisplayOrder(displayOrder);
        guruRepository.save(guru);
    }

    private void mapRequestToEntity(GuruRequest request, Guru guru) {
        if (request.getName() != null) guru.setName(request.getName());
        if (request.getNameKannada() != null) guru.setNameKannada(request.getNameKannada());
        if (request.getNameSanskrit() != null) guru.setNameSanskrit(request.getNameSanskrit());
        if (request.getTitle() != null) guru.setTitle(request.getTitle());
        if (request.getTitleKannada() != null) guru.setTitleKannada(request.getTitleKannada());
        if (request.getDescription() != null) guru.setDescription(request.getDescription());
        if (request.getDescriptionKannada() != null) guru.setDescriptionKannada(request.getDescriptionKannada());
        if (request.getImageUrl() != null) guru.setImageUrl(request.getImageUrl());
        if (request.getPeriodFrom() != null) guru.setPeriodFrom(request.getPeriodFrom());
        if (request.getPeriodTo() != null) guru.setPeriodTo(request.getPeriodTo());
        if (request.getBirthDate() != null) guru.setBirthDate(request.getBirthDate());
        if (request.getSamadhiDate() != null) guru.setSamadhiDate(request.getSamadhiDate());
        if (request.getIsCurrent() != null) guru.setIsCurrent(request.getIsCurrent());
        if (request.getDisplayOrder() != null) guru.setDisplayOrder(request.getDisplayOrder());
        if (request.getIsActive() != null) guru.setIsActive(request.getIsActive());
    }
}
