package com.sodematha.dto;

import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * Request DTO for toggling section enabled state
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AppSectionToggleRequest {
    
    @NotNull(message = "isEnabled is required")
    private Boolean isEnabled;
}
