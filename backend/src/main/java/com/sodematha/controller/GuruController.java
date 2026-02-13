package com.sodematha.controller;

import com.sodematha.dto.ApiResponse;
import com.sodematha.entity.Guru;
import com.sodematha.service.GuruService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * REST API controller for Guru details (Parampare/lineage)
 */
@RestController
@RequestMapping("/api/guru-details")
@RequiredArgsConstructor
@Tag(name = "Guru", description = "Guru parampare endpoints")
public class GuruController {

    private final GuruService guruService;

    @GetMapping
    @Operation(summary = "Get all gurus", description = "Returns list of all gurus in parampare")
    public ResponseEntity<ApiResponse<List<Guru>>> getAll() {
        List<Guru> gurus = guruService.getAllGurus();
        return ResponseEntity.ok(ApiResponse.success(gurus));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get guru by ID", description = "Returns guru details")
    public ResponseEntity<ApiResponse<Guru>> getById(@PathVariable Long id) {
        Guru guru = guruService.getGuruById(id);
        return ResponseEntity.ok(ApiResponse.success(guru));
    }

    @GetMapping("/current")
    @Operation(summary = "Get current peetadhipathi", description = "Returns current head of the matha")
    public ResponseEntity<ApiResponse<Guru>> getCurrent() {
        Guru guru = guruService.getCurrentGuru();
        return ResponseEntity.ok(ApiResponse.success(guru));
    }
}
