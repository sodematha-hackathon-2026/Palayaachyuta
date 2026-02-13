package com.sodematha.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.util.Map;

/**
 * DTO for revenue analytics
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class RevenueAnalyticsDTO {
    
    private LocalDate startDate;
    private LocalDate endDate;
    
    // Total revenue
    private Double totalRevenue;
    private Double paidRevenue;
    private Double pendingRevenue;
    
    // Revenue by source
    private Double roomBookingRevenue;
    private Double sevaBookingRevenue;
    
    // Revenue breakdown
    private Map<String, Double> revenueByRoomType; // room type -> amount
    private Map<String, Double> revenueBySevaType; // seva type -> amount
    
    // Payment status breakdown
    private Map<String, Double> revenueByPaymentStatus; // status -> amount
    private Map<String, Long> transactionsByPaymentStatus; // status -> count
    
    // Time-based trends
    private Map<String, Double> dailyRevenue; // date -> amount
    private Map<String, Double> monthlyRevenue; // month -> amount
    
    // Statistics
    private Double averageTransactionValue;
    private Double highestTransactionValue;
    private Double lowestTransactionValue;
}
