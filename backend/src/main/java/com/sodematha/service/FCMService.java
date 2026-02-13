package com.sodematha.service;

import com.google.cloud.firestore.DocumentSnapshot;
import com.google.cloud.firestore.Firestore;
import com.google.firebase.messaging.*;
import com.sodematha.dto.*;
import com.sodematha.entity.Notification;
import com.sodematha.repository.NotificationRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.*;
import java.util.concurrent.ExecutionException;
import java.util.stream.Collectors;

/**
 * Service for sending Firebase Cloud Messaging (FCM) notifications
 */
@Service
@RequiredArgsConstructor
@Slf4j
public class FCMService {
    
    private final Firestore firestore;
    private final NotificationRepository notificationRepository;
    
    /**
     * Send notification to a single user
     */
    public NotificationResponse sendNotification(SendNotificationRequest request) {
        try {
            String token = request.getDeviceToken();
            
            // If no device token provided, fetch from user profile
            if (token == null || token.isEmpty()) {
                token = getUserDeviceToken(request.getUserId());
                if (token == null || token.isEmpty()) {
                    return NotificationResponse.builder()
                            .success(false)
                            .message("User device token not found")
                            .build();
                }
            }
            
            // Build FCM message
            Message message = buildMessage(token, request.getTitle(), request.getBody(), 
                    request.getData(), request.getImageUrl());
            
            // Send notification
            String messageId = FirebaseMessaging.getInstance().send(message);
            
            // Save notification record
            saveNotificationRecord(request.getUserId(), request.getTitle(), 
                    request.getBody(), "SENT", messageId);
            
            log.info("Notification sent successfully to user: {} with messageId: {}", 
                    request.getUserId(), messageId);
            
            return NotificationResponse.builder()
                    .success(true)
                    .messageId(messageId)
                    .message("Notification sent successfully")
                    .build();
                    
        } catch (Exception e) {
            log.error("Error sending notification to user: {}", request.getUserId(), e);
            
            // Save failed notification record
            saveNotificationRecord(request.getUserId(), request.getTitle(), 
                    request.getBody(), "FAILED", null);
            
            return NotificationResponse.builder()
                    .success(false)
                    .message("Failed to send notification: " + e.getMessage())
                    .build();
        }
    }
    
    /**
     * Send notification to multiple users
     */
    public NotificationResponse sendBulkNotification(SendBulkNotificationRequest request) {
        List<String> tokens = new ArrayList<>();
        Map<String, String> userTokenMap = new HashMap<>();
        
        try {
            // Fetch device tokens for all users
            for (String userId : request.getUserIds()) {
                String token = getUserDeviceToken(userId);
                if (token != null && !token.isEmpty()) {
                    tokens.add(token);
                    userTokenMap.put(token, userId);
                }
            }
            
            if (tokens.isEmpty()) {
                return NotificationResponse.builder()
                        .success(false)
                        .message("No valid device tokens found")
                        .successCount(0)
                        .failureCount(request.getUserIds().size())
                        .build();
            }
            
            // Build multicast message
            MulticastMessage message = buildMulticastMessage(tokens, request.getTitle(), 
                    request.getBody(), request.getData(), request.getImageUrl());
            
            // Send notifications
            BatchResponse response = FirebaseMessaging.getInstance().sendEachForMulticast(message);
            
            // Process responses
            int successCount = response.getSuccessCount();
            int failureCount = response.getFailureCount();
            
            // Save notification records
            List<SendResponse> responses = response.getResponses();
            for (int i = 0; i < responses.size(); i++) {
                SendResponse sendResponse = responses.get(i);
                String token = tokens.get(i);
                String userId = userTokenMap.get(token);
                
                if (sendResponse.isSuccessful()) {
                    saveNotificationRecord(userId, request.getTitle(), request.getBody(), 
                            "SENT", sendResponse.getMessageId());
                } else {
                    saveNotificationRecord(userId, request.getTitle(), request.getBody(), 
                            "FAILED", null);
                }
            }
            
            log.info("Bulk notification sent: {} succeeded, {} failed", successCount, failureCount);
            
            return NotificationResponse.builder()
                    .success(successCount > 0)
                    .message(String.format("Sent to %d users, failed for %d users", 
                            successCount, failureCount))
                    .successCount(successCount)
                    .failureCount(failureCount)
                    .build();
                    
        } catch (Exception e) {
            log.error("Error sending bulk notification", e);
            
            // Save failed notification records
            for (String userId : request.getUserIds()) {
                saveNotificationRecord(userId, request.getTitle(), request.getBody(), 
                        "FAILED", null);
            }
            
            return NotificationResponse.builder()
                    .success(false)
                    .message("Failed to send bulk notification: " + e.getMessage())
                    .successCount(0)
                    .failureCount(request.getUserIds().size())
                    .build();
        }
    }
    
    /**
     * Send notification to topic subscribers
     */
    public NotificationResponse sendTopicNotification(SendTopicNotificationRequest request) {
        try {
            // Build topic message
            Message message = buildTopicMessage(request.getTopic(), request.getTitle(), 
                    request.getBody(), request.getData(), request.getImageUrl());
            
            // Send notification
            String messageId = FirebaseMessaging.getInstance().send(message);
            
            // Save notification record
            saveNotificationRecord("TOPIC:" + request.getTopic(), request.getTitle(), 
                    request.getBody(), "SENT", messageId);
            
            log.info("Topic notification sent successfully to topic: {} with messageId: {}", 
                    request.getTopic(), messageId);
            
            return NotificationResponse.builder()
                    .success(true)
                    .messageId(messageId)
                    .message("Topic notification sent successfully")
                    .build();
                    
        } catch (Exception e) {
            log.error("Error sending topic notification to: {}", request.getTopic(), e);
            
            saveNotificationRecord("TOPIC:" + request.getTopic(), request.getTitle(), 
                    request.getBody(), "FAILED", null);
            
            return NotificationResponse.builder()
                    .success(false)
                    .message("Failed to send topic notification: " + e.getMessage())
                    .build();
        }
    }
    
    /**
     * Subscribe users to a topic
     */
    public NotificationResponse subscribeToTopic(TopicSubscriptionRequest request) {
        try {
            List<String> tokens = request.getDeviceTokens();
            
            // If no tokens provided, fetch from user profiles
            if (tokens == null || tokens.isEmpty()) {
                tokens = new ArrayList<>();
                for (String userId : request.getUserIds()) {
                    String token = getUserDeviceToken(userId);
                    if (token != null && !token.isEmpty()) {
                        tokens.add(token);
                    }
                }
            }
            
            if (tokens.isEmpty()) {
                return NotificationResponse.builder()
                        .success(false)
                        .message("No valid device tokens found")
                        .build();
            }
            
            // Subscribe to topic
            TopicManagementResponse response = FirebaseMessaging.getInstance()
                    .subscribeToTopic(tokens, request.getTopic());
            
            log.info("Subscribed {} users to topic: {}, {} succeeded, {} failed", 
                    tokens.size(), request.getTopic(), 
                    response.getSuccessCount(), response.getFailureCount());
            
            return NotificationResponse.builder()
                    .success(response.getSuccessCount() > 0)
                    .message(String.format("Subscribed %d users, failed for %d users", 
                            response.getSuccessCount(), response.getFailureCount()))
                    .successCount(response.getSuccessCount())
                    .failureCount(response.getFailureCount())
                    .build();
                    
        } catch (Exception e) {
            log.error("Error subscribing to topic: {}", request.getTopic(), e);
            return NotificationResponse.builder()
                    .success(false)
                    .message("Failed to subscribe to topic: " + e.getMessage())
                    .build();
        }
    }
    
    /**
     * Unsubscribe users from a topic
     */
    public NotificationResponse unsubscribeFromTopic(TopicSubscriptionRequest request) {
        try {
            List<String> tokens = request.getDeviceTokens();
            
            // If no tokens provided, fetch from user profiles
            if (tokens == null || tokens.isEmpty()) {
                tokens = new ArrayList<>();
                for (String userId : request.getUserIds()) {
                    String token = getUserDeviceToken(userId);
                    if (token != null && !token.isEmpty()) {
                        tokens.add(token);
                    }
                }
            }
            
            if (tokens.isEmpty()) {
                return NotificationResponse.builder()
                        .success(false)
                        .message("No valid device tokens found")
                        .build();
            }
            
            // Unsubscribe from topic
            TopicManagementResponse response = FirebaseMessaging.getInstance()
                    .unsubscribeFromTopic(tokens, request.getTopic());
            
            log.info("Unsubscribed {} users from topic: {}, {} succeeded, {} failed", 
                    tokens.size(), request.getTopic(), 
                    response.getSuccessCount(), response.getFailureCount());
            
            return NotificationResponse.builder()
                    .success(response.getSuccessCount() > 0)
                    .message(String.format("Unsubscribed %d users, failed for %d users", 
                            response.getSuccessCount(), response.getFailureCount()))
                    .successCount(response.getSuccessCount())
                    .failureCount(response.getFailureCount())
                    .build();
                    
        } catch (Exception e) {
            log.error("Error unsubscribing from topic: {}", request.getTopic(), e);
            return NotificationResponse.builder()
                    .success(false)
                    .message("Failed to unsubscribe from topic: " + e.getMessage())
                    .build();
        }
    }
    
    // Helper methods
    
    private String getUserDeviceToken(String userId) throws ExecutionException, InterruptedException {
        DocumentSnapshot userDoc = firestore.collection("users").document(userId).get().get();
        if (userDoc.exists()) {
            return userDoc.getString("fcmToken");
        }
        return null;
    }
    
    private Message buildMessage(String token, String title, String body, 
                                  Map<String, String> data, String imageUrl) {
        com.google.firebase.messaging.Notification.Builder notificationBuilder = 
                com.google.firebase.messaging.Notification.builder()
                        .setTitle(title)
                        .setBody(body);
        
        if (imageUrl != null && !imageUrl.isEmpty()) {
            notificationBuilder.setImage(imageUrl);
        }
        
        Message.Builder messageBuilder = Message.builder()
                .setToken(token)
                .setNotification(notificationBuilder.build());
        
        if (data != null && !data.isEmpty()) {
            messageBuilder.putAllData(data);
        }
        
        // Android-specific configuration
        messageBuilder.setAndroidConfig(AndroidConfig.builder()
                .setPriority(AndroidConfig.Priority.HIGH)
                .setNotification(AndroidNotification.builder()
                        .setSound("default")
                        .setColor("#FF6B35")
                        .build())
                .build());
        
        // iOS-specific configuration
        messageBuilder.setApnsConfig(ApnsConfig.builder()
                .setAps(Aps.builder()
                        .setSound("default")
                        .setBadge(1)
                        .build())
                .build());
        
        return messageBuilder.build();
    }
    
    private MulticastMessage buildMulticastMessage(List<String> tokens, String title, 
                                                    String body, Map<String, String> data, 
                                                    String imageUrl) {
        com.google.firebase.messaging.Notification.Builder notificationBuilder = 
                com.google.firebase.messaging.Notification.builder()
                        .setTitle(title)
                        .setBody(body);
        
        if (imageUrl != null && !imageUrl.isEmpty()) {
            notificationBuilder.setImage(imageUrl);
        }
        
        MulticastMessage.Builder messageBuilder = MulticastMessage.builder()
                .addAllTokens(tokens)
                .setNotification(notificationBuilder.build());
        
        if (data != null && !data.isEmpty()) {
            messageBuilder.putAllData(data);
        }
        
        // Android-specific configuration
        messageBuilder.setAndroidConfig(AndroidConfig.builder()
                .setPriority(AndroidConfig.Priority.HIGH)
                .setNotification(AndroidNotification.builder()
                        .setSound("default")
                        .setColor("#FF6B35")
                        .build())
                .build());
        
        // iOS-specific configuration
        messageBuilder.setApnsConfig(ApnsConfig.builder()
                .setAps(Aps.builder()
                        .setSound("default")
                        .setBadge(1)
                        .build())
                .build());
        
        return messageBuilder.build();
    }
    
    private Message buildTopicMessage(String topic, String title, String body, 
                                       Map<String, String> data, String imageUrl) {
        com.google.firebase.messaging.Notification.Builder notificationBuilder = 
                com.google.firebase.messaging.Notification.builder()
                        .setTitle(title)
                        .setBody(body);
        
        if (imageUrl != null && !imageUrl.isEmpty()) {
            notificationBuilder.setImage(imageUrl);
        }
        
        Message.Builder messageBuilder = Message.builder()
                .setTopic(topic)
                .setNotification(notificationBuilder.build());
        
        if (data != null && !data.isEmpty()) {
            messageBuilder.putAllData(data);
        }
        
        // Android-specific configuration
        messageBuilder.setAndroidConfig(AndroidConfig.builder()
                .setPriority(AndroidConfig.Priority.HIGH)
                .setNotification(AndroidNotification.builder()
                        .setSound("default")
                        .setColor("#FF6B35")
                        .build())
                .build());
        
        // iOS-specific configuration
        messageBuilder.setApnsConfig(ApnsConfig.builder()
                .setAps(Aps.builder()
                        .setSound("default")
                        .setBadge(1)
                        .build())
                .build());
        
        return messageBuilder.build();
    }
    
    private void saveNotificationRecord(String recipientId, String title, String messageBody, 
                                         String statusStr, String messageId) {
        try {
            Notification.NotificationStatus status = "SENT".equals(statusStr) 
                    ? Notification.NotificationStatus.SENT 
                    : Notification.NotificationStatus.FAILED;
            
            Notification notification = Notification.builder()
                    .userUid(recipientId)
                    .title(title)
                    .body(messageBody)
                    .status(status)
                    .notificationType("FCM_PUSH")
                    .fcmMessageId(messageId)
                    .sentAt(LocalDateTime.now())
                    .build();
            
            notificationRepository.save(notification);
        } catch (Exception e) {
            log.error("Error saving notification record", e);
        }
    }
}
