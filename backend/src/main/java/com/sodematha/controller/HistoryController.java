package com.sodematha.controller;

import com.sodematha.dto.ApiResponse;
import com.sodematha.dto.PageResponse;
import com.sodematha.entity.History;
import com.sodematha.service.HistoryService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * REST API controller for History content
 */
@RestController
@RequestMapping("/api/history")
@RequiredArgsConstructor
@Tag(name = "History", description = "Matha history endpoints")
public class HistoryController {

    private final HistoryService historyService;

    @GetMapping
    @Operation(summary = "Get all history entries", description = "Returns paginated history content")
    public ResponseEntity<ApiResponse<PageResponse<History>>> getAll(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        Page<History> historyPage = historyService.getAllHistory(PageRequest.of(page, size));
        return ResponseEntity.ok(ApiResponse.success(PageResponse.from(historyPage)));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get history by ID", description = "Returns history entry details")
    public ResponseEntity<ApiResponse<History>> getById(@PathVariable Long id) {
        History history = historyService.getHistoryById(id);
        return ResponseEntity.ok(ApiResponse.success(history));
    }

    @GetMapping("/category/{category}")
    @Operation(summary = "Get history by category", description = "Returns history entries for a category")
    public ResponseEntity<ApiResponse<List<History>>> getByCategory(@PathVariable String category) {
        List<History> historyList = historyService.getHistoryByCategory(category);
        return ResponseEntity.ok(ApiResponse.success(historyList));
    }

    @GetMapping("/categories")
    @Operation(summary = "Get history categories", description = "Returns list of available categories")
    public ResponseEntity<ApiResponse<List<String>>> getCategories() {
        List<String> categories = historyService.getAllCategories();
        return ResponseEntity.ok(ApiResponse.success(categories));
    }
}
