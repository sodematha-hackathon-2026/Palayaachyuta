package com.sodematha.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Map;

/**
 * Request DTO for sending notification to a single user
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class SendNotificationRequest {
    
    private String userId;
    private String title;
    private String body;
    private Map<String, String> data;
    private String imageUrl;
    
    // Optional: specific device token (if not provided, will fetch from user profile)
    private String deviceToken;
}
