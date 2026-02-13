package com.sodematha.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;
import java.util.Map;

/**
 * Request DTO for sending notification to multiple users
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class SendBulkNotificationRequest {
    
    private List<String> userIds;
    private String title;
    private String body;
    private Map<String, String> data;
    private String imageUrl;
}
