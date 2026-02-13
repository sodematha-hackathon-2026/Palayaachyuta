package com.sodematha.dto;

import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.util.List;

/**
 * Request DTO for creating seva booking
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class SevaBookingRequest {
    
    @NotBlank(message = "User name is required")
    @Size(max = 200)
    private String userName;
    
    @NotBlank(message = "Email is required")
    @Email(message = "Invalid email format")
    private String userEmail;
    
    @NotBlank(message = "Phone number is required")
    @Size(max = 20)
    private String userPhone;
    
    @NotBlank(message = "Seva name is required")
    @Size(max = 200)
    private String sevaName;
    
    @NotBlank(message = "Seva type is required")
    private String sevaType; // DAILY, SPECIAL, ANNUAL
    
    @NotNull(message = "Seva date is required")
    @Future(message = "Seva date must be in the future")
    private LocalDate sevaDate;
    
    private String sevaTime; // MORNING, AFTERNOON, EVENING (optional)
    
    private List<String> devoteeNames;
    
    @Size(max = 100)
    private String gotra;
    
    @Size(max = 100)
    private String nakshatra;
    
    @Size(max = 500)
    private String specialInstructions;
}
