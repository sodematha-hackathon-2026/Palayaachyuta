package com.sodematha.dto;

import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

/**
 * Request DTO for creating room booking
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class RoomBookingRequest {
    
    @NotBlank(message = "User name is required")
    @Size(max = 200)
    private String userName;
    
    @NotBlank(message = "Email is required")
    @Email(message = "Invalid email format")
    private String userEmail;
    
    @NotBlank(message = "Phone number is required")
    @Size(max = 20)
    private String userPhone;
    
    @NotBlank(message = "Room type is required")
    private String roomType; // STANDARD, DELUXE, SUITE
    
    @NotNull(message = "Number of rooms is required")
    @Min(value = 1, message = "At least 1 room required")
    @Max(value = 10, message = "Maximum 10 rooms allowed")
    private Integer numberOfRooms;
    
    @NotNull(message = "Number of guests is required")
    @Min(value = 1, message = "At least 1 guest required")
    private Integer numberOfGuests;
    
    @NotNull(message = "Check-in date is required")
    @Future(message = "Check-in date must be in the future")
    private LocalDate checkInDate;
    
    @NotNull(message = "Check-out date is required")
    @Future(message = "Check-out date must be in the future")
    private LocalDate checkOutDate;
    
    @Size(max = 1000)
    private String specialRequests;
}
