package com.sodematha.controller;

import com.sodematha.dto.ApiResponse;
import com.sodematha.dto.PageResponse;
import com.sodematha.entity.Announcement;
import com.sodematha.service.NewsService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * REST API controller for News/Announcements
 */
@RestController
@RequestMapping("/api/news")
@RequiredArgsConstructor
@Tag(name = "News", description = "News and announcements endpoints")
public class NewsController {

    private final NewsService newsService;

    @GetMapping
    @Operation(summary = "Get all announcements", description = "Returns paginated announcements")
    public ResponseEntity<ApiResponse<PageResponse<Announcement>>> getAll(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        Page<Announcement> newsPage = newsService.getAllNews(PageRequest.of(page, size));
        return ResponseEntity.ok(ApiResponse.success(PageResponse.from(newsPage)));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get announcement by ID", description = "Returns announcement details")
    public ResponseEntity<ApiResponse<Announcement>> getById(@PathVariable Long id) {
        Announcement news = newsService.getNewsById(id);
        return ResponseEntity.ok(ApiResponse.success(news));
    }

    @GetMapping("/latest")
    @Operation(summary = "Get latest announcements", description = "Returns most recent/pinned announcements")
    public ResponseEntity<ApiResponse<List<Announcement>>> getLatest(
            @RequestParam(defaultValue = "5") int limit) {
        List<Announcement> newsList = newsService.getLatestNews(limit);
        return ResponseEntity.ok(ApiResponse.success(newsList));
    }

    @GetMapping("/category/{category}")
    @Operation(summary = "Get announcements by category", description = "Returns announcements for a category")
    public ResponseEntity<ApiResponse<PageResponse<Announcement>>> getByCategory(
            @PathVariable String category,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        Page<Announcement> newsPage = newsService.getNewsByCategory(category, PageRequest.of(page, size));
        return ResponseEntity.ok(ApiResponse.success(PageResponse.from(newsPage)));
    }
}
