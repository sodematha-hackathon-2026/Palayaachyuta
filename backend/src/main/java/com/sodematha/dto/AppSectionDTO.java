package com.sodematha.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

/**
 * DTO for app section configuration
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AppSectionDTO {
    
    private Long id;
    private String sectionName;
    private Boolean isEnabled;
    private String description;
    private String updatedBy;
    private LocalDateTime updatedAt;
}
