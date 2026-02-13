package com.sodematha.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

/**
 * Request DTO for subscribing/unsubscribing users to topics
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class TopicSubscriptionRequest {
    
    private List<String> userIds;
    private String topic;
    
    // Optional: specific device tokens (if not provided, will fetch from user profiles)
    private List<String> deviceTokens;
}
