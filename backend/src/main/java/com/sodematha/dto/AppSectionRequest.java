package com.sodematha.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * Request DTO for creating/updating app sections
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AppSectionRequest {
    
    @NotBlank(message = "Section name is required")
    @Size(max = 50, message = "Section name must not exceed 50 characters")
    private String sectionName;
    
    @NotNull(message = "isEnabled is required")
    private Boolean isEnabled;
    
    @Size(max = 200, message = "Description must not exceed 200 characters")
    private String description;
}
