package com.sodematha.service;

import com.google.cloud.firestore.*;
import com.sodematha.dto.RoomBookingDTO;
import com.sodematha.dto.RoomBookingRequest;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import java.util.*;
import java.util.concurrent.ExecutionException;

/**
 * Service for managing room bookings in Firestore
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class RoomBookingService {

    private final Firestore firestore;
    private static final String COLLECTION_BOOKINGS = "room_bookings";

    /**
     * Create new room booking
     */
    public RoomBookingDTO createBooking(String userUid, RoomBookingRequest request) {
        try {
            // Validate dates
            if (request.getCheckOutDate().isBefore(request.getCheckInDate())) {
                throw new IllegalArgumentException("Check-out date must be after check-in date");
            }
            
            long nights = ChronoUnit.DAYS.between(request.getCheckInDate(), request.getCheckOutDate());
            if (nights < 1) {
                throw new IllegalArgumentException("Minimum 1 night booking required");
            }
            
            String bookingId = UUID.randomUUID().toString();
            DocumentReference docRef = firestore.collection(COLLECTION_BOOKINGS).document(bookingId);
            
            Map<String, Object> bookingData = new HashMap<>();
            bookingData.put("bookingId", bookingId);
            bookingData.put("userUid", userUid);
            bookingData.put("userName", request.getUserName());
            bookingData.put("userEmail", request.getUserEmail());
            bookingData.put("userPhone", request.getUserPhone());
            bookingData.put("roomType", request.getRoomType());
            bookingData.put("numberOfRooms", request.getNumberOfRooms());
            bookingData.put("numberOfGuests", request.getNumberOfGuests());
            bookingData.put("checkInDate", request.getCheckInDate().toString());
            bookingData.put("checkOutDate", request.getCheckOutDate().toString());
            bookingData.put("numberOfNights", (int) nights);
            bookingData.put("specialRequests", request.getSpecialRequests());
            bookingData.put("status", "PENDING");
            bookingData.put("paymentStatus", "PENDING");
            bookingData.put("createdAt", LocalDateTime.now().toString());
            bookingData.put("updatedAt", LocalDateTime.now().toString());
            
            // Calculate total amount (example pricing)
            double basePrice = getRoomPrice(request.getRoomType());
            double totalAmount = basePrice * request.getNumberOfRooms() * nights;
            bookingData.put("totalAmount", totalAmount);
            
            docRef.set(bookingData).get();
            log.info("Created room booking: {} for user: {}", bookingId, userUid);
            
            return getBooking(bookingId);
        } catch (InterruptedException | ExecutionException e) {
            log.error("Error creating room booking for user: {}", userUid, e);
            throw new RuntimeException("Failed to create booking", e);
        }
    }

    /**
     * Get booking by ID
     */
    public RoomBookingDTO getBooking(String bookingId) {
        try {
            DocumentReference docRef = firestore.collection(COLLECTION_BOOKINGS).document(bookingId);
            DocumentSnapshot document = docRef.get().get();
            
            if (!document.exists()) {
                throw new IllegalArgumentException("Booking not found: " + bookingId);
            }
            
            return mapToDTO(document.getData());
        } catch (InterruptedException | ExecutionException e) {
            log.error("Error fetching booking: {}", bookingId, e);
            throw new RuntimeException("Failed to fetch booking", e);
        }
    }

    /**
     * Get user's bookings
     */
    public List<RoomBookingDTO> getUserBookings(String userUid) {
        try {
            Query query = firestore.collection(COLLECTION_BOOKINGS)
                    .whereEqualTo("userUid", userUid)
                    .orderBy("createdAt", Query.Direction.DESCENDING);
            
            QuerySnapshot querySnapshot = query.get().get();
            List<RoomBookingDTO> bookings = new ArrayList<>();
            
            for (DocumentSnapshot doc : querySnapshot.getDocuments()) {
                bookings.add(mapToDTO(doc.getData()));
            }
            
            return bookings;
        } catch (InterruptedException | ExecutionException e) {
            log.error("Error fetching bookings for user: {}", userUid, e);
            throw new RuntimeException("Failed to fetch user bookings", e);
        }
    }

    /**
     * Get all bookings (admin only)
     */
    public List<RoomBookingDTO> getAllBookings(String status, int limit) {
        try {
            Query query = firestore.collection(COLLECTION_BOOKINGS)
                    .orderBy("createdAt", Query.Direction.DESCENDING)
                    .limit(limit);
            
            if (status != null && !status.isEmpty()) {
                query = query.whereEqualTo("status", status);
            }
            
            QuerySnapshot querySnapshot = query.get().get();
            List<RoomBookingDTO> bookings = new ArrayList<>();
            
            for (DocumentSnapshot doc : querySnapshot.getDocuments()) {
                bookings.add(mapToDTO(doc.getData()));
            }
            
            return bookings;
        } catch (InterruptedException | ExecutionException e) {
            log.error("Error fetching all bookings", e);
            throw new RuntimeException("Failed to fetch bookings", e);
        }
    }

    /**
     * Update booking status
     */
    public RoomBookingDTO updateBookingStatus(String bookingId, String status, String reason) {
        try {
            DocumentReference docRef = firestore.collection(COLLECTION_BOOKINGS).document(bookingId);
            
            Map<String, Object> updates = new HashMap<>();
            updates.put("status", status);
            updates.put("updatedAt", LocalDateTime.now().toString());
            
            if ("CONFIRMED".equals(status)) {
                updates.put("confirmedAt", LocalDateTime.now().toString());
            } else if ("CANCELLED".equals(status)) {
                updates.put("cancelledAt", LocalDateTime.now().toString());
                if (reason != null) {
                    updates.put("cancellationReason", reason);
                }
            }
            
            docRef.update(updates).get();
            log.info("Updated booking status: {} to {}", bookingId, status);
            
            return getBooking(bookingId);
        } catch (InterruptedException | ExecutionException e) {
            log.error("Error updating booking status: {}", bookingId, e);
            throw new RuntimeException("Failed to update booking status", e);
        }
    }

    /**
     * Update payment status
     */
    public RoomBookingDTO updatePaymentStatus(String bookingId, String paymentStatus, 
                                              String paymentId, String orderId) {
        try {
            DocumentReference docRef = firestore.collection(COLLECTION_BOOKINGS).document(bookingId);
            
            Map<String, Object> updates = new HashMap<>();
            updates.put("paymentStatus", paymentStatus);
            updates.put("updatedAt", LocalDateTime.now().toString());
            
            if (paymentId != null) {
                updates.put("paymentId", paymentId);
            }
            if (orderId != null) {
                updates.put("orderId", orderId);
            }
            
            // Auto-confirm booking if payment is successful
            if ("PAID".equals(paymentStatus)) {
                updates.put("status", "CONFIRMED");
                updates.put("confirmedAt", LocalDateTime.now().toString());
            }
            
            docRef.update(updates).get();
            log.info("Updated payment status for booking: {} to {}", bookingId, paymentStatus);
            
            return getBooking(bookingId);
        } catch (InterruptedException | ExecutionException e) {
            log.error("Error updating payment status: {}", bookingId, e);
            throw new RuntimeException("Failed to update payment status", e);
        }
    }

    /**
     * Cancel booking
     */
    public RoomBookingDTO cancelBooking(String bookingId, String reason) {
        return updateBookingStatus(bookingId, "CANCELLED", reason);
    }

    // Helper methods
    private double getRoomPrice(String roomType) {
        return switch (roomType.toUpperCase()) {
            case "STANDARD" -> 1500.0;
            case "DELUXE" -> 2500.0;
            case "SUITE" -> 4000.0;
            default -> 1500.0;
        };
    }

    private RoomBookingDTO mapToDTO(Map<String, Object> data) {
        if (data == null) return null;
        
        return RoomBookingDTO.builder()
                .bookingId((String) data.get("bookingId"))
                .userUid((String) data.get("userUid"))
                .userName((String) data.get("userName"))
                .userEmail((String) data.get("userEmail"))
                .userPhone((String) data.get("userPhone"))
                .roomType((String) data.get("roomType"))
                .numberOfRooms(getInteger(data.get("numberOfRooms")))
                .numberOfGuests(getInteger(data.get("numberOfGuests")))
                .checkInDate(parseDate((String) data.get("checkInDate")))
                .checkOutDate(parseDate((String) data.get("checkOutDate")))
                .numberOfNights(getInteger(data.get("numberOfNights")))
                .totalAmount(getDouble(data.get("totalAmount")))
                .paymentStatus((String) data.get("paymentStatus"))
                .paymentId((String) data.get("paymentId"))
                .orderId((String) data.get("orderId"))
                .status((String) data.get("status"))
                .cancellationReason((String) data.get("cancellationReason"))
                .specialRequests((String) data.get("specialRequests"))
                .createdAt(parseDateTime((String) data.get("createdAt")))
                .updatedAt(parseDateTime((String) data.get("updatedAt")))
                .confirmedAt(parseDateTime((String) data.get("confirmedAt")))
                .cancelledAt(parseDateTime((String) data.get("cancelledAt")))
                .build();
    }

    private Integer getInteger(Object value) {
        if (value instanceof Number) {
            return ((Number) value).intValue();
        }
        return null;
    }

    private Double getDouble(Object value) {
        if (value instanceof Number) {
            return ((Number) value).doubleValue();
        }
        return null;
    }

    private LocalDate parseDate(String dateStr) {
        if (dateStr == null) return null;
        try {
            return LocalDate.parse(dateStr);
        } catch (Exception e) {
            return null;
        }
    }

    private LocalDateTime parseDateTime(String dateStr) {
        if (dateStr == null) return null;
        try {
            return LocalDateTime.parse(dateStr);
        } catch (Exception e) {
            return null;
        }
    }
}
