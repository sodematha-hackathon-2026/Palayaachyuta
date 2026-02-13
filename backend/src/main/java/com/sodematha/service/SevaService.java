package com.sodematha.service;

import com.sodematha.controller.admin.AdminSevaController.SevaRequest;
import com.sodematha.entity.Seva;
import com.sodematha.exception.ResourceNotFoundException;
import com.sodematha.repository.SevaRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

/**
 * Service for Seva operations
 */
@Service
@RequiredArgsConstructor
@Slf4j
@Transactional
public class SevaService {

    private final SevaRepository sevaRepository;

    // Public methods
    @Transactional(readOnly = true)
    public List<Seva> getActiveSevas() {
        return sevaRepository.findByIsActiveTrueOrderByDisplayOrderAsc();
    }

    @Transactional(readOnly = true)
    public List<Seva> getAllSevas() {
        return sevaRepository.findByIsActiveTrueOrderByDisplayOrderAsc();
    }

    @Transactional(readOnly = true)
    public Seva getSevaById(Long id) {
        return sevaRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Seva not found: " + id));
    }

    @Transactional(readOnly = true)
    public List<Seva> getSevasByCategory(String category) {
        return sevaRepository.findByCategoryAndIsActiveTrueOrderByDisplayOrderAsc(category);
    }

    // Admin methods
    @Transactional(readOnly = true)
    public Page<Seva> getAllSevasAdmin(Pageable pageable) {
        return sevaRepository.findAll(pageable);
    }

    public Seva createSeva(SevaRequest request) {
        Seva seva = new Seva();
        mapRequestToEntity(request, seva);
        
        log.info("Creating seva: {}", request.getName());
        return sevaRepository.save(seva);
    }

    public Seva updateSeva(Long id, SevaRequest request) {
        Seva seva = getSevaById(id);
        mapRequestToEntity(request, seva);
        
        log.info("Updating seva: {}", id);
        return sevaRepository.save(seva);
    }

    public void deleteSeva(Long id) {
        Seva seva = getSevaById(id);
        sevaRepository.delete(seva);
        log.info("Deleted seva: {}", id);
    }

    public Seva toggleActive(Long id) {
        Seva seva = getSevaById(id);
        seva.setIsActive(!seva.getIsActive());
        return sevaRepository.save(seva);
    }

    public void updateDisplayOrder(Long id, Integer displayOrder) {
        Seva seva = getSevaById(id);
        seva.setDisplayOrder(displayOrder);
        sevaRepository.save(seva);
    }

    private void mapRequestToEntity(SevaRequest request, Seva seva) {
        if (request.getName() != null) seva.setName(request.getName());
        if (request.getNameKannada() != null) seva.setNameKannada(request.getNameKannada());
        if (request.getDescription() != null) seva.setDescription(request.getDescription());
        if (request.getDescriptionKannada() != null) seva.setDescriptionKannada(request.getDescriptionKannada());
        if (request.getCategory() != null) seva.setCategory(request.getCategory());
        if (request.getPrice() != null) seva.setPrice(request.getPrice());
        if (request.getDuration() != null) seva.setDuration(request.getDuration());
        if (request.getImageUrl() != null) seva.setImageUrl(request.getImageUrl());
        if (request.getMaxBookingsPerDay() != null) seva.setMaxBookingsPerDay(request.getMaxBookingsPerDay());
        if (request.getAdvanceBookingDays() != null) seva.setAdvanceBookingDays(request.getAdvanceBookingDays());
        if (request.getDisplayOrder() != null) seva.setDisplayOrder(request.getDisplayOrder());
        if (request.getIsActive() != null) seva.setIsActive(request.getIsActive());
    }
}
