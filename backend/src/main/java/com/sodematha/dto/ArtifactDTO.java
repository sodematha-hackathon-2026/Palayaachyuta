package com.sodematha.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

/**
 * Data Transfer Object for Artifact responses
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ArtifactDTO {
    
    private Long id;
    private String title;
    private String description;
    private String category;
    private String imageUrl;
    private String audioUrl;
    private String videoUrl;
    private String language;
    private String tags;
    private Long viewCount;
    private Long downloadCount;
    private Boolean isActive;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private String createdBy;
}
