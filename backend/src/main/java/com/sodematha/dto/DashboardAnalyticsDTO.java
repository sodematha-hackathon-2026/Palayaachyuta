package com.sodematha.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Map;

/**
 * DTO for dashboard analytics overview
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class DashboardAnalyticsDTO {
    
    // User metrics
    private Long totalUsers;
    private Long newUsersToday;
    private Long newUsersThisWeek;
    private Long newUsersThisMonth;
    private Long activeUsers;
    
    // Booking metrics
    private Long totalBookings;
    private Long totalRoomBookings;
    private Long totalSevaBookings;
    private Long pendingBookings;
    private Long confirmedBookings;
    private Long completedBookings;
    private Long cancelledBookings;
    
    // Revenue metrics
    private Double totalRevenue;
    private Double revenueToday;
    private Double revenueThisWeek;
    private Double revenueThisMonth;
    private Double revenueThisYear;
    
    // Content metrics
    private Long totalStotras;
    private Long totalAnnouncements;
    private Long totalGalleryItems;
    private Long totalArtifacts;
    
    // Trends (last 7 days)
    private Map<String, Long> bookingTrends; // date -> count
    private Map<String, Double> revenueTrends; // date -> amount
    
    // Popular items
    private Map<String, Long> popularSevas; // seva type -> count
    private Map<String, Long> popularRoomTypes; // room type -> count
}
