package com.sodematha.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * Request DTO for creating/updating artifacts
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ArtifactRequest {
    
    @NotBlank(message = "Title is required")
    @Size(max = 255, message = "Title must not exceed 255 characters")
    private String title;
    
    private String description;
    
    @NotBlank(message = "Category is required")
    private String category; // PHOTO, AUDIO, VIDEO, DOCUMENT, SCULPTURE, PAINTING
    
    private String imageUrl;
    private String audioUrl;
    private String videoUrl;
    private String language; // EN, KN, TU
    private String tags; // Comma-separated
    private Boolean isActive;
}
