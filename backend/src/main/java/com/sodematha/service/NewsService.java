package com.sodematha.service;

import com.sodematha.controller.admin.AdminNewsController.AnnouncementRequest;
import com.sodematha.entity.Announcement;
import com.sodematha.exception.ResourceNotFoundException;
import com.sodematha.repository.AnnouncementRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

/**
 * Service for News/Announcements operations
 */
@Service
@RequiredArgsConstructor
@Slf4j
@Transactional
public class NewsService {

    private final AnnouncementRepository announcementRepository;

    // Public methods
    @Transactional(readOnly = true)
    public Page<Announcement> getActiveNews(Pageable pageable) {
        LocalDateTime now = LocalDateTime.now();
        return announcementRepository.findActiveAnnouncements(now, pageable);
    }

    @Transactional(readOnly = true)
    public Page<Announcement> getAllNews(Pageable pageable) {
        LocalDateTime now = LocalDateTime.now();
        return announcementRepository.findActiveAnnouncements(now, pageable);
    }

    @Transactional(readOnly = true)
    public List<Announcement> getLatestNews(int limit) {
        LocalDateTime now = LocalDateTime.now();
        return announcementRepository.findLatestAnnouncements(now, Pageable.ofSize(limit));
    }

    @Transactional(readOnly = true)
    public Announcement getNewsById(Long id) {
        return announcementRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("News not found: " + id));
    }

    @Transactional(readOnly = true)
    public Page<Announcement> getNewsByCategory(String category, Pageable pageable) {
        return announcementRepository.findByCategoryAndIsActiveTrueOrderByPublishedAtDesc(category, pageable);
    }

    // Admin methods
    @Transactional(readOnly = true)
    public Page<Announcement> getAllNewsAdmin(Pageable pageable) {
        return announcementRepository.findAll(pageable);
    }

    public Announcement createNews(AnnouncementRequest request) {
        Announcement news = new Announcement();
        mapRequestToEntity(request, news);
        
        // Set published time if not provided
        if (news.getPublishedAt() == null) {
            news.setPublishedAt(LocalDateTime.now());
        }
        
        log.info("Creating news: {}", request.getTitle());
        return announcementRepository.save(news);
    }

    public Announcement updateNews(Long id, AnnouncementRequest request) {
        Announcement news = getNewsById(id);
        mapRequestToEntity(request, news);
        
        log.info("Updating news: {}", id);
        return announcementRepository.save(news);
    }

    public void deleteNews(Long id) {
        Announcement news = getNewsById(id);
        announcementRepository.delete(news);
        log.info("Deleted news: {}", id);
    }

    public Announcement toggleActive(Long id) {
        Announcement news = getNewsById(id);
        news.setIsActive(!news.getIsActive());
        return announcementRepository.save(news);
    }

    private void mapRequestToEntity(AnnouncementRequest request, Announcement news) {
        if (request.getTitle() != null) news.setTitle(request.getTitle());
        if (request.getContent() != null) news.setContent(request.getContent());
        if (request.getImageUrl() != null) news.setImageUrl(request.getImageUrl());
        if (request.getPublishedAt() != null) news.setPublishedAt(request.getPublishedAt());
        if (request.getExpiresAt() != null) news.setExpiresAt(request.getExpiresAt());
        if (request.getIsActive() != null) news.setIsActive(request.getIsActive());
    }
}
