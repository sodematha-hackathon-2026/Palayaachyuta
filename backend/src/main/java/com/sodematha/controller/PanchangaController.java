package com.sodematha.controller;

import com.sodematha.dto.ApiResponse;
import com.sodematha.entity.Panchanga;
import com.sodematha.service.PanchangaService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

/**
 * REST API controller for Panchanga (Hindu calendar) data
 */
@RestController
@RequestMapping("/api/panchanga")
@RequiredArgsConstructor
@Tag(name = "Panchanga", description = "Hindu calendar endpoints")
public class PanchangaController {

    private final PanchangaService panchangaService;

    @GetMapping("/today")
    @Operation(summary = "Get today's panchanga", description = "Returns panchanga data for current date")
    public ResponseEntity<ApiResponse<Panchanga>> getToday() {
        Panchanga panchanga = panchangaService.getTodayPanchanga();
        return ResponseEntity.ok(ApiResponse.success(panchanga));
    }

    @GetMapping("/{date}")
    @Operation(summary = "Get panchanga by date", description = "Returns panchanga data for specified date")
    public ResponseEntity<ApiResponse<Panchanga>> getByDate(
            @PathVariable @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date) {
        Panchanga panchanga = panchangaService.getPanchangaByDate(date);
        return ResponseEntity.ok(ApiResponse.success(panchanga));
    }

    @GetMapping("/month/{year}/{month}")
    @Operation(summary = "Get panchanga for month", description = "Returns panchanga data for entire month")
    public ResponseEntity<ApiResponse<List<Panchanga>>> getMonth(
            @PathVariable int year,
            @PathVariable int month) {
        List<Panchanga> panchangaList = panchangaService.getPanchangaForMonth(year, month);
        return ResponseEntity.ok(ApiResponse.success(panchangaList));
    }

    @GetMapping("/festivals")
    @Operation(summary = "Get upcoming festivals", description = "Returns upcoming festival days")
    public ResponseEntity<ApiResponse<List<Panchanga>>> getFestivals(
            @RequestParam(defaultValue = "30") int days) {
        List<Panchanga> festivals = panchangaService.getUpcomingFestivals(days);
        return ResponseEntity.ok(ApiResponse.success(festivals));
    }
}
