package com.sodematha.controller;

import com.sodematha.dto.*;
import com.sodematha.service.AnalyticsService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;

/**
 * REST API controller for analytics and reporting
 */
@RestController
@RequestMapping("/api/admin/analytics")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
@Tag(name = "Admin - Analytics & Reporting", description = "Analytics and reporting endpoints for admins")
public class AnalyticsController {

    private final AnalyticsService analyticsService;

    @GetMapping("/dashboard")
    @Operation(summary = "Get dashboard analytics overview", 
               description = "Returns comprehensive dashboard metrics including users, bookings, revenue, and trends")
    public ResponseEntity<DashboardAnalyticsDTO> getDashboardAnalytics() {
        DashboardAnalyticsDTO analytics = analyticsService.getDashboardAnalytics();
        return ResponseEntity.ok(analytics);
    }

    @GetMapping("/bookings")
    @Operation(summary = "Get booking analytics for date range",
               description = "Returns detailed booking analytics including counts, revenue, and trends for the specified date range")
    public ResponseEntity<BookingAnalyticsDTO> getBookingAnalytics(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate startDate,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate endDate) {
        BookingAnalyticsDTO analytics = analyticsService.getBookingAnalytics(startDate, endDate);
        return ResponseEntity.ok(analytics);
    }

    @GetMapping("/bookings/current-month")
    @Operation(summary = "Get booking analytics for current month",
               description = "Returns booking analytics for the current calendar month")
    public ResponseEntity<BookingAnalyticsDTO> getCurrentMonthBookingAnalytics() {
        LocalDate now = LocalDate.now();
        LocalDate startOfMonth = now.withDayOfMonth(1);
        LocalDate endOfMonth = now.withDayOfMonth(now.lengthOfMonth());
        
        BookingAnalyticsDTO analytics = analyticsService.getBookingAnalytics(startOfMonth, endOfMonth);
        return ResponseEntity.ok(analytics);
    }

    @GetMapping("/bookings/last-month")
    @Operation(summary = "Get booking analytics for last month",
               description = "Returns booking analytics for the previous calendar month")
    public ResponseEntity<BookingAnalyticsDTO> getLastMonthBookingAnalytics() {
        LocalDate lastMonth = LocalDate.now().minusMonths(1);
        LocalDate startOfMonth = lastMonth.withDayOfMonth(1);
        LocalDate endOfMonth = lastMonth.withDayOfMonth(lastMonth.lengthOfMonth());
        
        BookingAnalyticsDTO analytics = analyticsService.getBookingAnalytics(startOfMonth, endOfMonth);
        return ResponseEntity.ok(analytics);
    }

    @GetMapping("/bookings/last-30-days")
    @Operation(summary = "Get booking analytics for last 30 days",
               description = "Returns booking analytics for the last 30 days")
    public ResponseEntity<BookingAnalyticsDTO> getLast30DaysBookingAnalytics() {
        LocalDate endDate = LocalDate.now();
        LocalDate startDate = endDate.minusDays(30);
        
        BookingAnalyticsDTO analytics = analyticsService.getBookingAnalytics(startDate, endDate);
        return ResponseEntity.ok(analytics);
    }

    @GetMapping("/revenue")
    @Operation(summary = "Get revenue analytics for date range",
               description = "Returns detailed revenue analytics including breakdown by type, payment status, and trends")
    public ResponseEntity<RevenueAnalyticsDTO> getRevenueAnalytics(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate startDate,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate endDate) {
        RevenueAnalyticsDTO analytics = analyticsService.getRevenueAnalytics(startDate, endDate);
        return ResponseEntity.ok(analytics);
    }

    @GetMapping("/revenue/current-month")
    @Operation(summary = "Get revenue analytics for current month",
               description = "Returns revenue analytics for the current calendar month")
    public ResponseEntity<RevenueAnalyticsDTO> getCurrentMonthRevenueAnalytics() {
        LocalDate now = LocalDate.now();
        LocalDate startOfMonth = now.withDayOfMonth(1);
        LocalDate endOfMonth = now.withDayOfMonth(now.lengthOfMonth());
        
        RevenueAnalyticsDTO analytics = analyticsService.getRevenueAnalytics(startOfMonth, endOfMonth);
        return ResponseEntity.ok(analytics);
    }

    @GetMapping("/revenue/last-month")
    @Operation(summary = "Get revenue analytics for last month",
               description = "Returns revenue analytics for the previous calendar month")
    public ResponseEntity<RevenueAnalyticsDTO> getLastMonthRevenueAnalytics() {
        LocalDate lastMonth = LocalDate.now().minusMonths(1);
        LocalDate startOfMonth = lastMonth.withDayOfMonth(1);
        LocalDate endOfMonth = lastMonth.withDayOfMonth(lastMonth.lengthOfMonth());
        
        RevenueAnalyticsDTO analytics = analyticsService.getRevenueAnalytics(startOfMonth, endOfMonth);
        return ResponseEntity.ok(analytics);
    }

    @GetMapping("/revenue/last-30-days")
    @Operation(summary = "Get revenue analytics for last 30 days",
               description = "Returns revenue analytics for the last 30 days")
    public ResponseEntity<RevenueAnalyticsDTO> getLast30DaysRevenueAnalytics() {
        LocalDate endDate = LocalDate.now();
        LocalDate startDate = endDate.minusDays(30);
        
        RevenueAnalyticsDTO analytics = analyticsService.getRevenueAnalytics(startDate, endDate);
        return ResponseEntity.ok(analytics);
    }

    @GetMapping("/users")
    @Operation(summary = "Get user analytics for date range",
               description = "Returns user analytics including registration trends, geographic distribution, and engagement metrics")
    public ResponseEntity<UserAnalyticsDTO> getUserAnalytics(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate startDate,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate endDate) {
        UserAnalyticsDTO analytics = analyticsService.getUserAnalytics(startDate, endDate);
        return ResponseEntity.ok(analytics);
    }

    @GetMapping("/users/current-month")
    @Operation(summary = "Get user analytics for current month",
               description = "Returns user analytics for the current calendar month")
    public ResponseEntity<UserAnalyticsDTO> getCurrentMonthUserAnalytics() {
        LocalDate now = LocalDate.now();
        LocalDate startOfMonth = now.withDayOfMonth(1);
        LocalDate endOfMonth = now.withDayOfMonth(now.lengthOfMonth());
        
        UserAnalyticsDTO analytics = analyticsService.getUserAnalytics(startOfMonth, endOfMonth);
        return ResponseEntity.ok(analytics);
    }

    @GetMapping("/users/last-month")
    @Operation(summary = "Get user analytics for last month",
               description = "Returns user analytics for the previous calendar month")
    public ResponseEntity<UserAnalyticsDTO> getLastMonthUserAnalytics() {
        LocalDate lastMonth = LocalDate.now().minusMonths(1);
        LocalDate startOfMonth = lastMonth.withDayOfMonth(1);
        LocalDate endOfMonth = lastMonth.withDayOfMonth(lastMonth.lengthOfMonth());
        
        UserAnalyticsDTO analytics = analyticsService.getUserAnalytics(startOfMonth, endOfMonth);
        return ResponseEntity.ok(analytics);
    }

    @GetMapping("/users/last-30-days")
    @Operation(summary = "Get user analytics for last 30 days",
               description = "Returns user analytics for the last 30 days")
    public ResponseEntity<UserAnalyticsDTO> getLast30DaysUserAnalytics() {
        LocalDate endDate = LocalDate.now();
        LocalDate startDate = endDate.minusDays(30);
        
        UserAnalyticsDTO analytics = analyticsService.getUserAnalytics(startDate, endDate);
        return ResponseEntity.ok(analytics);
    }
}
