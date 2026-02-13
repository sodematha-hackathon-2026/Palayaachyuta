package com.sodematha.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.util.Map;

/**
 * DTO for booking-specific analytics
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class BookingAnalyticsDTO {
    
    private LocalDate startDate;
    private LocalDate endDate;
    
    // Room booking metrics
    private Long totalRoomBookings;
    private Long pendingRoomBookings;
    private Long confirmedRoomBookings;
    private Long cancelledRoomBookings;
    private Double roomBookingRevenue;
    private Double averageRoomBookingValue;
    
    // Seva booking metrics
    private Long totalSevaBookings;
    private Long pendingSevaBookings;
    private Long confirmedSevaBookings;
    private Long completedSevaBookings;
    private Long cancelledSevaBookings;
    private Double sevaBookingRevenue;
    private Double averageSevaBookingValue;
    
    // Breakdown by type
    private Map<String, Long> roomBookingsByType; // room type -> count
    private Map<String, Long> sevaBookingsByType; // seva type -> count
    
    // Breakdown by status
    private Map<String, Long> bookingsByStatus; // status -> count
    
    // Daily trends
    private Map<String, Long> dailyBookingCount; // date -> count
    private Map<String, Double> dailyRevenue; // date -> amount
    
    // Cancellation analysis
    private Double cancellationRate;
    private Map<String, Long> cancellationReasons; // reason -> count
}
