package com.sodematha.service;

import com.google.cloud.storage.BlobId;
import com.google.cloud.storage.BlobInfo;
import com.google.cloud.storage.Storage;
import com.google.firebase.cloud.StorageClient;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.UUID;

/**
 * Service for Firebase Storage operations
 */
@Service
@RequiredArgsConstructor
@Slf4j
public class FirebaseStorageService {

    @Value("${firebase.storage.bucket:}")
    private String storageBucket;

    /**
     * Upload a file to Firebase Storage
     */
    public String uploadFile(MultipartFile file, String folder) {
        try {
            String fileName = generateFileName(file.getOriginalFilename());
            String fullPath = folder + "/" + fileName;
            
            // Get Firebase Storage bucket
            var bucket = StorageClient.getInstance().bucket(storageBucket);
            
            // Upload file
            var blob = bucket.create(fullPath, file.getInputStream(), file.getContentType());
            
            // Make file publicly accessible
            blob.createAcl(com.google.cloud.storage.Acl.of(
                    com.google.cloud.storage.Acl.User.ofAllUsers(), 
                    com.google.cloud.storage.Acl.Role.READER
            ));
            
            // Return public URL
            String publicUrl = String.format("https://storage.googleapis.com/%s/%s", storageBucket, fullPath);
            
            log.info("Uploaded file to Firebase Storage: {}", publicUrl);
            return publicUrl;
            
        } catch (IOException e) {
            log.error("Error uploading file to Firebase Storage: {}", e.getMessage());
            throw new RuntimeException("Failed to upload file", e);
        }
    }

    /**
     * Delete a file from Firebase Storage
     */
    public void deleteFile(String fileUrl) {
        try {
            // Extract file path from URL
            String path = extractPathFromUrl(fileUrl);
            
            if (path != null) {
                var bucket = StorageClient.getInstance().bucket(storageBucket);
                var blob = bucket.get(path);
                
                if (blob != null) {
                    blob.delete();
                    log.info("Deleted file from Firebase Storage: {}", path);
                }
            }
            
        } catch (Exception e) {
            log.error("Error deleting file from Firebase Storage: {}", e.getMessage());
        }
    }

    /**
     * Get signed URL for temporary access
     */
    public String getSignedUrl(String fileUrl, int expirationMinutes) {
        try {
            String path = extractPathFromUrl(fileUrl);
            
            if (path != null) {
                var bucket = StorageClient.getInstance().bucket(storageBucket);
                var blob = bucket.get(path);
                
                if (blob != null) {
                    var url = blob.signUrl(expirationMinutes, java.util.concurrent.TimeUnit.MINUTES);
                    return url.toString();
                }
            }
            
            return fileUrl;
            
        } catch (Exception e) {
            log.error("Error generating signed URL: {}", e.getMessage());
            return fileUrl;
        }
    }

    private String generateFileName(String originalFileName) {
        String extension = "";
        if (originalFileName != null && originalFileName.contains(".")) {
            extension = originalFileName.substring(originalFileName.lastIndexOf("."));
        }
        return UUID.randomUUID().toString() + extension;
    }

    private String extractPathFromUrl(String url) {
        if (url == null) return null;
        
        // Handle different URL formats
        String prefix1 = "https://storage.googleapis.com/" + storageBucket + "/";
        String prefix2 = "https://firebasestorage.googleapis.com/v0/b/" + storageBucket + "/o/";
        
        if (url.startsWith(prefix1)) {
            return url.substring(prefix1.length());
        } else if (url.startsWith(prefix2)) {
            String path = url.substring(prefix2.length());
            // Remove query parameters
            if (path.contains("?")) {
                path = path.substring(0, path.indexOf("?"));
            }
            // URL decode
            return java.net.URLDecoder.decode(path, java.nio.charset.StandardCharsets.UTF_8);
        }
        
        return null;
    }
}
