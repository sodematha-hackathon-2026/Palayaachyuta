package com.sodematha.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.util.Map;

/**
 * DTO for user analytics
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class UserAnalyticsDTO {
    
    private LocalDate startDate;
    private LocalDate endDate;
    
    // User counts
    private Long totalUsers;
    private Long newUsers;
    private Long activeUsers;
    private Long inactiveUsers;
    
    // Registration trends
    private Map<String, Long> dailyRegistrations; // date -> count
    private Map<String, Long> monthlyRegistrations; // month -> count
    
    // User engagement
    private Long usersWithBookings;
    private Long usersWithMultipleBookings;
    private Double averageBookingsPerUser;
    
    // Geographic distribution
    private Map<String, Long> usersByCity; // city -> count
    private Map<String, Long> usersByState; // state -> count
    private Map<String, Long> usersByCountry; // country -> count
    
    // Language preferences
    private Map<String, Long> usersByLanguage; // language -> count
    
    // Activity metrics
    private Map<String, Long> userActivityLevel; // level (low/medium/high) -> count
}
