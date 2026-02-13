package com.sodematha.service;

import com.sodematha.controller.admin.AdminHistoryController.HistoryRequest;
import com.sodematha.entity.History;
import com.sodematha.exception.ResourceNotFoundException;
import com.sodematha.repository.HistoryRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

/**
 * Service for History operations
 */
@Service
@RequiredArgsConstructor
@Slf4j
@Transactional
public class HistoryService {

    private final HistoryRepository historyRepository;

    // Public methods
    @Transactional(readOnly = true)
    public List<History> getActiveHistory() {
        return historyRepository.findByIsActiveTrueOrderByDisplayOrderAsc();
    }

    @Transactional(readOnly = true)
    public Page<History> getAllHistory(Pageable pageable) {
        return historyRepository.findByIsActiveTrueOrderByDisplayOrderAsc(pageable);
    }

    @Transactional(readOnly = true)
    public History getHistoryById(Long id) {
        return historyRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("History entry not found: " + id));
    }

    @Transactional(readOnly = true)
    public List<History> getHistoryByCategory(String category) {
        return historyRepository.findByCategoryAndIsActiveTrueOrderByDisplayOrderAsc(category);
    }

    @Transactional(readOnly = true)
    public List<String> getAllCategories() {
        return historyRepository.findAllCategories();
    }

    // Admin methods
    @Transactional(readOnly = true)
    public Page<History> getAllHistoryAdmin(Pageable pageable) {
        return historyRepository.findAll(pageable);
    }

    public History createHistory(HistoryRequest request) {
        History history = new History();
        mapRequestToEntity(request, history);
        
        log.info("Creating history entry: {}", request.getTitle());
        return historyRepository.save(history);
    }

    public History updateHistory(Long id, HistoryRequest request) {
        History history = getHistoryById(id);
        mapRequestToEntity(request, history);
        
        log.info("Updating history entry: {}", id);
        return historyRepository.save(history);
    }

    public void deleteHistory(Long id) {
        History history = getHistoryById(id);
        historyRepository.delete(history);
        log.info("Deleted history entry: {}", id);
    }

    public void updateDisplayOrder(Long id, Integer displayOrder) {
        History history = getHistoryById(id);
        history.setDisplayOrder(displayOrder);
        historyRepository.save(history);
    }

    private void mapRequestToEntity(HistoryRequest request, History history) {
        if (request.getTitle() != null) history.setTitle(request.getTitle());
        if (request.getTitleKannada() != null) history.setTitleKannada(request.getTitleKannada());
        if (request.getContent() != null) history.setContent(request.getContent());
        if (request.getContentKannada() != null) history.setContentKannada(request.getContentKannada());
        if (request.getCategory() != null) history.setCategory(request.getCategory());
        if (request.getImageUrl() != null) history.setImageUrl(request.getImageUrl());
        if (request.getDisplayOrder() != null) history.setDisplayOrder(request.getDisplayOrder());
        if (request.getIsActive() != null) history.setIsActive(request.getIsActive());
    }
}
