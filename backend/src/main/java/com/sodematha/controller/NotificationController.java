package com.sodematha.controller;

import com.sodematha.dto.*;
import com.sodematha.service.FCMService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

/**
 * Controller for FCM notification management
 */
@RestController
@RequestMapping("/api/admin/notifications")
@RequiredArgsConstructor
@Tag(name = "Notifications", description = "FCM notification management endpoints")
@SecurityRequirement(name = "Bearer Authentication")
public class NotificationController {
    
    private final FCMService fcmService;
    
    @PostMapping("/send")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Send notification to single user", 
               description = "Send FCM notification to a specific user")
    public ResponseEntity<NotificationResponse> sendNotification(
            @RequestBody SendNotificationRequest request) {
        NotificationResponse response = fcmService.sendNotification(request);
        return ResponseEntity.ok(response);
    }
    
    @PostMapping("/send-bulk")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Send notification to multiple users", 
               description = "Send FCM notification to multiple users at once")
    public ResponseEntity<NotificationResponse> sendBulkNotification(
            @RequestBody SendBulkNotificationRequest request) {
        NotificationResponse response = fcmService.sendBulkNotification(request);
        return ResponseEntity.ok(response);
    }
    
    @PostMapping("/send-topic")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Send notification to topic subscribers", 
               description = "Send FCM notification to all subscribers of a topic")
    public ResponseEntity<NotificationResponse> sendTopicNotification(
            @RequestBody SendTopicNotificationRequest request) {
        NotificationResponse response = fcmService.sendTopicNotification(request);
        return ResponseEntity.ok(response);
    }
    
    @PostMapping("/subscribe-topic")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Subscribe users to topic", 
               description = "Subscribe one or more users to a notification topic")
    public ResponseEntity<NotificationResponse> subscribeToTopic(
            @RequestBody TopicSubscriptionRequest request) {
        NotificationResponse response = fcmService.subscribeToTopic(request);
        return ResponseEntity.ok(response);
    }
    
    @PostMapping("/unsubscribe-topic")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Unsubscribe users from topic", 
               description = "Unsubscribe one or more users from a notification topic")
    public ResponseEntity<NotificationResponse> unsubscribeFromTopic(
            @RequestBody TopicSubscriptionRequest request) {
        NotificationResponse response = fcmService.unsubscribeFromTopic(request);
        return ResponseEntity.ok(response);
    }
}
