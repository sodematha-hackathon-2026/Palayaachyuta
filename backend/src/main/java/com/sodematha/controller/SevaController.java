package com.sodematha.controller;

import com.sodematha.dto.ApiResponse;
import com.sodematha.entity.Seva;
import com.sodematha.service.SevaService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * REST API controller for Sevas (temple services)
 */
@RestController
@RequestMapping("/api/sevas")
@RequiredArgsConstructor
@Tag(name = "Sevas", description = "Temple seva endpoints")
public class SevaController {

    private final SevaService sevaService;

    @GetMapping
    @Operation(summary = "Get all sevas", description = "Returns list of all available sevas")
    public ResponseEntity<ApiResponse<List<Seva>>> getAll() {
        List<Seva> sevas = sevaService.getAllSevas();
        return ResponseEntity.ok(ApiResponse.success(sevas));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get seva by ID", description = "Returns seva details")
    public ResponseEntity<ApiResponse<Seva>> getById(@PathVariable Long id) {
        Seva seva = sevaService.getSevaById(id);
        return ResponseEntity.ok(ApiResponse.success(seva));
    }

    @GetMapping("/category/{category}")
    @Operation(summary = "Get sevas by category", description = "Returns sevas for a specific category")
    public ResponseEntity<ApiResponse<List<Seva>>> getByCategory(@PathVariable String category) {
        List<Seva> sevas = sevaService.getSevasByCategory(category);
        return ResponseEntity.ok(ApiResponse.success(sevas));
    }
}
