package com.sodematha.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Map;

/**
 * Request DTO for sending notification to topic subscribers
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class SendTopicNotificationRequest {
    
    private String topic;
    private String title;
    private String body;
    private Map<String, String> data;
    private String imageUrl;
}
