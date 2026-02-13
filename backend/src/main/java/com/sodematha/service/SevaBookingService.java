package com.sodematha.service;

import com.google.cloud.firestore.*;
import com.sodematha.dto.SevaBookingDTO;
import com.sodematha.dto.SevaBookingRequest;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.*;
import java.util.concurrent.ExecutionException;

/**
 * Service for managing seva bookings in Firestore
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class SevaBookingService {

    private final Firestore firestore;
    private final EmailService emailService;
    private static final String COLLECTION_BOOKINGS = "seva_bookings";

    /**
     * Create new seva booking
     */
    public SevaBookingDTO createBooking(String userUid, SevaBookingRequest request) {
        try {
            // Validate booking date
            if (request.getSevaDate().isBefore(LocalDate.now())) {
                throw new IllegalArgumentException("Seva date cannot be in the past");
            }
            
            String bookingId = UUID.randomUUID().toString();
            DocumentReference docRef = firestore.collection(COLLECTION_BOOKINGS).document(bookingId);
            
            Map<String, Object> bookingData = new HashMap<>();
            bookingData.put("bookingId", bookingId);
            bookingData.put("userUid", userUid);
            bookingData.put("userName", request.getUserName());
            bookingData.put("userEmail", request.getUserEmail());
            bookingData.put("userPhone", request.getUserPhone());
            bookingData.put("sevaType", request.getSevaType());
            bookingData.put("sevaName", request.getSevaName());
            bookingData.put("sevaDate", request.getSevaDate().toString());
            bookingData.put("sevaTime", request.getSevaTime() != null ? request.getSevaTime().toString() : null);
            bookingData.put("devoteeNames", request.getDevoteeNames() != null ? request.getDevoteeNames() : new ArrayList<>());
            bookingData.put("gotra", request.getGotra());
            bookingData.put("nakshatra", request.getNakshatra());
            bookingData.put("specialInstructions", request.getSpecialInstructions());
            bookingData.put("status", "PENDING");
            bookingData.put("paymentStatus", "PENDING");
            bookingData.put("createdAt", LocalDateTime.now().toString());
            bookingData.put("updatedAt", LocalDateTime.now().toString());
            
            // Calculate amount based on seva type
            double amount = getSevaAmount(request.getSevaType());
            bookingData.put("amount", amount);
            
            docRef.set(bookingData).get();
            log.info("Created seva booking: {} for user: {}", bookingId, userUid);
            
            return getBooking(bookingId);
        } catch (InterruptedException | ExecutionException e) {
            log.error("Error creating seva booking for user: {}", userUid, e);
            throw new RuntimeException("Failed to create seva booking", e);
        }
    }

    /**
     * Get booking by ID
     */
    public SevaBookingDTO getBooking(String bookingId) {
        try {
            DocumentReference docRef = firestore.collection(COLLECTION_BOOKINGS).document(bookingId);
            DocumentSnapshot document = docRef.get().get();
            
            if (!document.exists()) {
                throw new IllegalArgumentException("Seva booking not found: " + bookingId);
            }
            
            return mapToDTO(document.getData());
        } catch (InterruptedException | ExecutionException e) {
            log.error("Error fetching seva booking: {}", bookingId, e);
            throw new RuntimeException("Failed to fetch seva booking", e);
        }
    }

    /**
     * Get user's seva bookings
     */
    public List<SevaBookingDTO> getUserBookings(String userUid) {
        try {
            Query query = firestore.collection(COLLECTION_BOOKINGS)
                    .whereEqualTo("userUid", userUid)
                    .orderBy("createdAt", Query.Direction.DESCENDING);
            
            QuerySnapshot querySnapshot = query.get().get();
            List<SevaBookingDTO> bookings = new ArrayList<>();
            
            for (DocumentSnapshot doc : querySnapshot.getDocuments()) {
                bookings.add(mapToDTO(doc.getData()));
            }
            
            return bookings;
        } catch (InterruptedException | ExecutionException e) {
            log.error("Error fetching seva bookings for user: {}", userUid, e);
            throw new RuntimeException("Failed to fetch user seva bookings", e);
        }
    }

    /**
     * Get bookings by date (for calendar view)
     */
    public List<SevaBookingDTO> getBookingsByDate(LocalDate date) {
        try {
            Query query = firestore.collection(COLLECTION_BOOKINGS)
                    .whereEqualTo("sevaDate", date.toString())
                    .orderBy("sevaTime", Query.Direction.ASCENDING);
            
            QuerySnapshot querySnapshot = query.get().get();
            List<SevaBookingDTO> bookings = new ArrayList<>();
            
            for (DocumentSnapshot doc : querySnapshot.getDocuments()) {
                bookings.add(mapToDTO(doc.getData()));
            }
            
            return bookings;
        } catch (InterruptedException | ExecutionException e) {
            log.error("Error fetching seva bookings for date: {}", date, e);
            throw new RuntimeException("Failed to fetch bookings by date", e);
        }
    }

    /**
     * Get all bookings (admin only)
     */
    public List<SevaBookingDTO> getAllBookings(String status, int limit) {
        try {
            Query query = firestore.collection(COLLECTION_BOOKINGS)
                    .orderBy("createdAt", Query.Direction.DESCENDING)
                    .limit(limit);
            
            if (status != null && !status.isEmpty()) {
                query = query.whereEqualTo("status", status);
            }
            
            QuerySnapshot querySnapshot = query.get().get();
            List<SevaBookingDTO> bookings = new ArrayList<>();
            
            for (DocumentSnapshot doc : querySnapshot.getDocuments()) {
                bookings.add(mapToDTO(doc.getData()));
            }
            
            return bookings;
        } catch (InterruptedException | ExecutionException e) {
            log.error("Error fetching all seva bookings", e);
            throw new RuntimeException("Failed to fetch seva bookings", e);
        }
    }

    /**
     * Update booking status
     */
    public SevaBookingDTO updateBookingStatus(String bookingId, String status, String reason) {
        try {
            DocumentReference docRef = firestore.collection(COLLECTION_BOOKINGS).document(bookingId);
            
            Map<String, Object> updates = new HashMap<>();
            updates.put("status", status);
            updates.put("updatedAt", LocalDateTime.now().toString());
            
            if ("CONFIRMED".equals(status)) {
                updates.put("confirmedAt", LocalDateTime.now().toString());
            } else if ("COMPLETED".equals(status)) {
                updates.put("completedAt", LocalDateTime.now().toString());
            } else if ("CANCELLED".equals(status)) {
                updates.put("cancelledAt", LocalDateTime.now().toString());
                if (reason != null) {
                    updates.put("cancellationReason", reason);
                }
            }
            
            docRef.update(updates).get();
            log.info("Updated seva booking status: {} to {}", bookingId, status);
            
            return getBooking(bookingId);
        } catch (InterruptedException | ExecutionException e) {
            log.error("Error updating seva booking status: {}", bookingId, e);
            throw new RuntimeException("Failed to update booking status", e);
        }
    }

    /**
     * Update payment status
     */
    public SevaBookingDTO updatePaymentStatus(String bookingId, String paymentStatus, 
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
            log.info("Updated payment status for seva booking: {} to {}", bookingId, paymentStatus);
            
            return getBooking(bookingId);
        } catch (InterruptedException | ExecutionException e) {
            log.error("Error updating payment status: {}", bookingId, e);
            throw new RuntimeException("Failed to update payment status", e);
        }
    }

    /**
     * Complete payment and update booking with Razorpay details
     * Also sends confirmation emails to user and admin
     */
    public SevaBookingDTO completePaymentAndSendEmails(String bookingId, 
                                                        String razorpayPaymentId, 
                                                        String razorpayOrderId) {
        try {
            DocumentReference docRef = firestore.collection(COLLECTION_BOOKINGS).document(bookingId);
            
            Map<String, Object> updates = new HashMap<>();
            updates.put("paymentStatus", "PAID");
            updates.put("status", "CONFIRMED");
            updates.put("razorpayPaymentId", razorpayPaymentId);
            updates.put("razorpayOrderId", razorpayOrderId);
            updates.put("confirmedAt", LocalDateTime.now().toString());
            updates.put("updatedAt", LocalDateTime.now().toString());
            
            docRef.update(updates).get();
            log.info("Payment completed for seva booking: {} with payment: {}", bookingId, razorpayPaymentId);
            
            // Get updated booking
            SevaBookingDTO booking = getBooking(bookingId);
            
            // Send confirmation emails to both user and admin
            try {
                emailService.sendSevaBookingEmails(booking);
                log.info("Confirmation emails sent for booking: {}", bookingId);
            } catch (Exception e) {
                log.error("Failed to send confirmation emails for booking: {}", bookingId, e);
                // Don't fail the booking completion if email fails
            }
            
            return booking;
        } catch (InterruptedException | ExecutionException e) {
            log.error("Error completing payment for seva booking: {}", bookingId, e);
            throw new RuntimeException("Failed to complete payment", e);
        }
    }

    /**
     * Mark seva as completed
     */
    public SevaBookingDTO completeSeva(String bookingId, String prasadDetails) {
        try {
            DocumentReference docRef = firestore.collection(COLLECTION_BOOKINGS).document(bookingId);
            
            Map<String, Object> updates = new HashMap<>();
            updates.put("status", "COMPLETED");
            updates.put("completedAt", LocalDateTime.now().toString());
            updates.put("updatedAt", LocalDateTime.now().toString());
            
            if (prasadDetails != null) {
                updates.put("prasadDetails", prasadDetails);
            }
            
            docRef.update(updates).get();
            log.info("Marked seva as completed: {}", bookingId);
            
            return getBooking(bookingId);
        } catch (InterruptedException | ExecutionException e) {
            log.error("Error completing seva: {}", bookingId, e);
            throw new RuntimeException("Failed to complete seva", e);
        }
    }

    /**
     * Cancel seva booking
     */
    public SevaBookingDTO cancelBooking(String bookingId, String reason) {
        return updateBookingStatus(bookingId, "CANCELLED", reason);
    }

    // Helper methods
    private double getSevaAmount(String sevaType) {
        return switch (sevaType.toUpperCase()) {
            case "ABHISHEKA" -> 500.0;
            case "ARCHANA" -> 200.0;
            case "HOMAM" -> 2000.0;
            case "KALASHA_PUJA" -> 1000.0;
            case "SATYANARAYANA_PUJA" -> 1500.0;
            case "SPECIAL_PUJA" -> 3000.0;
            default -> 200.0;
        };
    }

    private SevaBookingDTO mapToDTO(Map<String, Object> data) {
        if (data == null) return null;
        
        return SevaBookingDTO.builder()
                .bookingId((String) data.get("bookingId"))
                .userUid((String) data.get("userUid"))
                .userName((String) data.get("userName"))
                .userEmail((String) data.get("userEmail"))
                .userPhone((String) data.get("userPhone"))
                .sevaType((String) data.get("sevaType"))
                .sevaName((String) data.get("sevaName"))
                .sevaDate(parseDate((String) data.get("sevaDate")))
                .sevaTime((String) data.get("sevaTime"))
                .devoteeNames(getStringList(data.get("devoteeNames")))
                .gotra((String) data.get("gotra"))
                .nakshatra((String) data.get("nakshatra"))
                .amount(getDouble(data.get("amount")))
                .paymentStatus((String) data.get("paymentStatus"))
                .paymentId((String) data.get("paymentId"))
                .orderId((String) data.get("orderId"))
                .razorpayPaymentId((String) data.get("razorpayPaymentId"))
                .razorpayOrderId((String) data.get("razorpayOrderId"))
                .status((String) data.get("status"))
                .cancellationReason((String) data.get("cancellationReason"))
                .specialInstructions((String) data.get("specialInstructions"))
                .prasadDetails((String) data.get("prasadDetails"))
                .createdAt(parseDateTime((String) data.get("createdAt")))
                .updatedAt(parseDateTime((String) data.get("updatedAt")))
                .confirmedAt(parseDateTime((String) data.get("confirmedAt")))
                .completedAt(parseDateTime((String) data.get("completedAt")))
                .cancelledAt(parseDateTime((String) data.get("cancelledAt")))
                .build();
    }

    private Double getDouble(Object value) {
        if (value instanceof Number) {
            return ((Number) value).doubleValue();
        }
        return null;
    }

    @SuppressWarnings("unchecked")
    private List<String> getStringList(Object value) {
        if (value instanceof List) {
            return (List<String>) value;
        }
        return new ArrayList<>();
    }

    private LocalDate parseDate(String dateStr) {
        if (dateStr == null) return null;
        try {
            return LocalDate.parse(dateStr);
        } catch (Exception e) {
            return null;
        }
    }

    private LocalTime parseTime(String timeStr) {
        if (timeStr == null) return null;
        try {
            return LocalTime.parse(timeStr);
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
