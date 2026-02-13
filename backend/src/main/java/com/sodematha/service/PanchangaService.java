package com.sodematha.service;

import com.sodematha.controller.admin.AdminPanchangaController.PanchangaRequest;
import com.sodematha.entity.Panchanga;
import com.sodematha.exception.ResourceNotFoundException;
import com.sodematha.repository.PanchangaRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

/**
 * Service for Panchanga operations
 */
@Service
@RequiredArgsConstructor
@Slf4j
@Transactional
public class PanchangaService {

    private final PanchangaRepository panchangaRepository;

    // Public methods
    @Transactional(readOnly = true)
    public Panchanga getTodayPanchanga() {
        return panchangaRepository.findByPanchangaDate(LocalDate.now())
                .orElseThrow(() -> new ResourceNotFoundException("Panchanga not found for today"));
    }

    @Transactional(readOnly = true)
    public Panchanga getPanchangaByDate(LocalDate date) {
        return panchangaRepository.findByPanchangaDate(date)
                .orElseThrow(() -> new ResourceNotFoundException("Panchanga not found for date: " + date));
    }

    @Transactional(readOnly = true)
    public List<Panchanga> getPanchangaRange(LocalDate startDate, LocalDate endDate) {
        return panchangaRepository.findByPanchangaDateBetweenOrderByPanchangaDateAsc(startDate, endDate);
    }

    @Transactional(readOnly = true)
    public List<Panchanga> getPanchangaForMonth(int year, int month) {
        LocalDate startDate = LocalDate.of(year, month, 1);
        LocalDate endDate = startDate.plusMonths(1).minusDays(1);
        return panchangaRepository.findByPanchangaDateBetweenOrderByPanchangaDateAsc(startDate, endDate);
    }

    @Transactional(readOnly = true)
    public List<Panchanga> getUpcomingFestivals(int days) {
        LocalDate today = LocalDate.now();
        LocalDate endDate = today.plusDays(days);
        return panchangaRepository.findUpcomingFestivals(today, endDate);
    }

    // Admin methods
    @Transactional(readOnly = true)
    public Page<Panchanga> getAllPanchanga(Pageable pageable) {
        return panchangaRepository.findAll(pageable);
    }

    public Panchanga createPanchanga(PanchangaRequest request) {
        // Check if entry already exists for date
        if (panchangaRepository.findByPanchangaDate(request.getPanchangaDate()).isPresent()) {
            throw new IllegalArgumentException("Panchanga entry already exists for date: " + request.getPanchangaDate());
        }
        
        Panchanga panchanga = new Panchanga();
        mapRequestToEntity(request, panchanga);
        
        log.info("Creating panchanga for date: {}", request.getPanchangaDate());
        return panchangaRepository.save(panchanga);
    }

    public Panchanga updatePanchanga(Long id, PanchangaRequest request) {
        Panchanga panchanga = panchangaRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Panchanga not found: " + id));
        mapRequestToEntity(request, panchanga);
        
        log.info("Updating panchanga: {}", id);
        return panchangaRepository.save(panchanga);
    }

    public void deletePanchanga(Long id) {
        Panchanga panchanga = panchangaRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Panchanga not found: " + id));
        panchangaRepository.delete(panchanga);
        log.info("Deleted panchanga: {}", id);
    }

    public int bulkCreatePanchanga(List<PanchangaRequest> requests) {
        int count = 0;
        for (PanchangaRequest request : requests) {
            try {
                if (panchangaRepository.findByPanchangaDate(request.getPanchangaDate()).isEmpty()) {
                    Panchanga panchanga = new Panchanga();
                    mapRequestToEntity(request, panchanga);
                    panchangaRepository.save(panchanga);
                    count++;
                }
            } catch (Exception e) {
                log.warn("Failed to create panchanga for date {}: {}", request.getPanchangaDate(), e.getMessage());
            }
        }
        log.info("Bulk created {} panchanga entries", count);
        return count;
    }

    private void mapRequestToEntity(PanchangaRequest request, Panchanga panchanga) {
        if (request.getPanchangaDate() != null) panchanga.setPanchangaDate(request.getPanchangaDate());
        if (request.getTithi() != null) panchanga.setTithi(request.getTithi());
        if (request.getNakshatra() != null) panchanga.setNakshatra(request.getNakshatra());
        if (request.getYoga() != null) panchanga.setYoga(request.getYoga());
        if (request.getKarana() != null) panchanga.setKarana(request.getKarana());
        if (request.getSunrise() != null) panchanga.setSunrise(request.getSunrise());
        if (request.getSunset() != null) panchanga.setSunset(request.getSunset());
        if (request.getMoonrise() != null) panchanga.setMoonrise(request.getMoonrise());
        if (request.getMoonset() != null) panchanga.setMoonset(request.getMoonset());
        if (request.getRahuKalaStart() != null) panchanga.setRahuKalaStart(request.getRahuKalaStart());
        if (request.getRahuKalaEnd() != null) panchanga.setRahuKalaEnd(request.getRahuKalaEnd());
        if (request.getFestivalName() != null) panchanga.setFestivalName(request.getFestivalName());
        if (request.getFestivalDescription() != null) panchanga.setFestivalDescription(request.getFestivalDescription());
        if (request.getIsAuspiciousDay() != null) panchanga.setIsAuspiciousDay(request.getIsAuspiciousDay());
    }
}
