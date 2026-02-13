package com.sodematha.service;

import com.google.cloud.firestore.*;
import com.sodematha.dto.*;
import com.sodematha.repository.*;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.*;
import java.util.concurrent.ExecutionException;
import java.util.stream.Collectors;

/**
 * Service for generating analytics and reports
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class AnalyticsService {

    private final Firestore firestore;
    private final StotraContentRepository stotraRepository;
    private final AnnouncementRepository announcementRepository;
    private final ArtifactRepository artifactRepository;

    /**
     * Get dashboard analytics overview
     */
    public DashboardAnalyticsDTO getDashboardAnalytics() {
        try {
            LocalDateTime now = LocalDateTime.now();
            LocalDate today = LocalDate.now();
            
            // Get user metrics
            Map<String, Object> userMetrics = getUserMetrics(today);
            
            // Get booking metrics
            Map<String, Object> bookingMetrics = getBookingMetrics(today);
            
            // Get revenue metrics
            Map<String, Object> revenueMetrics = getRevenueMetrics(today);
            
            // Get content metrics from PostgreSQL
            Long totalStotras = stotraRepository.count();
            Long totalAnnouncements = announcementRepository.count();
            Long totalGalleryItems = 0L; // Gallery not implemented yet
            Long totalArtifacts = artifactRepository.count();
            
            // Get trends
            Map<String, Long> bookingTrends = getBookingTrends(7);
            Map<String, Double> revenueTrends = getRevenueTrends(7);
            
            // Get popular items
            Map<String, Long> popularSevas = getPopularSevas();
            Map<String, Long> popularRoomTypes = getPopularRoomTypes();
            
            return DashboardAnalyticsDTO.builder()
                    // User metrics
                    .totalUsers((Long) userMetrics.get("totalUsers"))
                    .newUsersToday((Long) userMetrics.get("newUsersToday"))
                    .newUsersThisWeek((Long) userMetrics.get("newUsersThisWeek"))
                    .newUsersThisMonth((Long) userMetrics.get("newUsersThisMonth"))
                    .activeUsers((Long) userMetrics.get("activeUsers"))
                    // Booking metrics
                    .totalBookings((Long) bookingMetrics.get("totalBookings"))
                    .totalRoomBookings((Long) bookingMetrics.get("totalRoomBookings"))
                    .totalSevaBookings((Long) bookingMetrics.get("totalSevaBookings"))
                    .pendingBookings((Long) bookingMetrics.get("pendingBookings"))
                    .confirmedBookings((Long) bookingMetrics.get("confirmedBookings"))
                    .completedBookings((Long) bookingMetrics.get("completedBookings"))
                    .cancelledBookings((Long) bookingMetrics.get("cancelledBookings"))
                    // Revenue metrics
                    .totalRevenue((Double) revenueMetrics.get("totalRevenue"))
                    .revenueToday((Double) revenueMetrics.get("revenueToday"))
                    .revenueThisWeek((Double) revenueMetrics.get("revenueThisWeek"))
                    .revenueThisMonth((Double) revenueMetrics.get("revenueThisMonth"))
                    .revenueThisYear((Double) revenueMetrics.get("revenueThisYear"))
                    // Content metrics
                    .totalStotras(totalStotras)
                    .totalAnnouncements(totalAnnouncements)
                    .totalGalleryItems(totalGalleryItems)
                    .totalArtifacts(totalArtifacts)
                    // Trends
                    .bookingTrends(bookingTrends)
                    .revenueTrends(revenueTrends)
                    // Popular items
                    .popularSevas(popularSevas)
                    .popularRoomTypes(popularRoomTypes)
                    .build();
        } catch (Exception e) {
            log.error("Error generating dashboard analytics", e);
            throw new RuntimeException("Failed to generate dashboard analytics", e);
        }
    }

    /**
     * Get booking analytics for date range
     */
    public BookingAnalyticsDTO getBookingAnalytics(LocalDate startDate, LocalDate endDate) {
        try {
            // Get room bookings
            List<Map<String, Object>> roomBookings = getBookingsByDateRange("room_bookings", startDate, endDate);
            
            // Get seva bookings
            List<Map<String, Object>> sevaBookings = getBookingsByDateRange("seva_bookings", startDate, endDate);
            
            // Calculate metrics
            Long totalRoomBookings = (long) roomBookings.size();
            Long pendingRoomBookings = countByStatus(roomBookings, "PENDING");
            Long confirmedRoomBookings = countByStatus(roomBookings, "CONFIRMED");
            Long cancelledRoomBookings = countByStatus(roomBookings, "CANCELLED");
            Double roomBookingRevenue = calculateRevenue(roomBookings);
            
            Long totalSevaBookings = (long) sevaBookings.size();
            Long pendingSevaBookings = countByStatus(sevaBookings, "PENDING");
            Long confirmedSevaBookings = countByStatus(sevaBookings, "CONFIRMED");
            Long completedSevaBookings = countByStatus(sevaBookings, "COMPLETED");
            Long cancelledSevaBookings = countByStatus(sevaBookings, "CANCELLED");
            Double sevaBookingRevenue = calculateRevenue(sevaBookings);
            
            // Breakdown by type
            Map<String, Long> roomBookingsByType = groupByField(roomBookings, "roomType");
            Map<String, Long> sevaBookingsByType = groupByField(sevaBookings, "sevaType");
            
            // Cancellation analysis
            Long totalBookings = totalRoomBookings + totalSevaBookings;
            Long totalCancelled = cancelledRoomBookings + cancelledSevaBookings;
            Double cancellationRate = totalBookings > 0 ? (totalCancelled.doubleValue() / totalBookings) * 100 : 0.0;
            
            // Daily trends
            Map<String, Long> dailyBookingCount = new LinkedHashMap<>();
            Map<String, Double> dailyRevenue = new LinkedHashMap<>();
            
            for (LocalDate date = startDate; !date.isAfter(endDate); date = date.plusDays(1)) {
                String dateStr = date.toString();
                Long count = countBookingsByDate(roomBookings, date) + countBookingsByDate(sevaBookings, date);
                Double revenue = calculateRevenueByDate(roomBookings, date) + calculateRevenueByDate(sevaBookings, date);
                dailyBookingCount.put(dateStr, count);
                dailyRevenue.put(dateStr, revenue);
            }
            
            return BookingAnalyticsDTO.builder()
                    .startDate(startDate)
                    .endDate(endDate)
                    .totalRoomBookings(totalRoomBookings)
                    .pendingRoomBookings(pendingRoomBookings)
                    .confirmedRoomBookings(confirmedRoomBookings)
                    .cancelledRoomBookings(cancelledRoomBookings)
                    .roomBookingRevenue(roomBookingRevenue)
                    .averageRoomBookingValue(totalRoomBookings > 0 ? roomBookingRevenue / totalRoomBookings : 0.0)
                    .totalSevaBookings(totalSevaBookings)
                    .pendingSevaBookings(pendingSevaBookings)
                    .confirmedSevaBookings(confirmedSevaBookings)
                    .completedSevaBookings(completedSevaBookings)
                    .cancelledSevaBookings(cancelledSevaBookings)
                    .sevaBookingRevenue(sevaBookingRevenue)
                    .averageSevaBookingValue(totalSevaBookings > 0 ? sevaBookingRevenue / totalSevaBookings : 0.0)
                    .roomBookingsByType(roomBookingsByType)
                    .sevaBookingsByType(sevaBookingsByType)
                    .dailyBookingCount(dailyBookingCount)
                    .dailyRevenue(dailyRevenue)
                    .cancellationRate(cancellationRate)
                    .build();
        } catch (Exception e) {
            log.error("Error generating booking analytics", e);
            throw new RuntimeException("Failed to generate booking analytics", e);
        }
    }

    /**
     * Get revenue analytics for date range
     */
    public RevenueAnalyticsDTO getRevenueAnalytics(LocalDate startDate, LocalDate endDate) {
        try {
            List<Map<String, Object>> roomBookings = getBookingsByDateRange("room_bookings", startDate, endDate);
            List<Map<String, Object>> sevaBookings = getBookingsByDateRange("seva_bookings", startDate, endDate);
            
            List<Map<String, Object>> allBookings = new ArrayList<>();
            allBookings.addAll(roomBookings);
            allBookings.addAll(sevaBookings);
            
            Double totalRevenue = calculateRevenue(allBookings);
            Double paidRevenue = calculateRevenueByPaymentStatus(allBookings, "PAID");
            Double pendingRevenue = calculateRevenueByPaymentStatus(allBookings, "PENDING");
            
            Double roomBookingRevenue = calculateRevenue(roomBookings);
            Double sevaBookingRevenue = calculateRevenue(sevaBookings);
            
            Map<String, Double> revenueByRoomType = groupRevenueByField(roomBookings, "roomType");
            Map<String, Double> revenueBySevaType = groupRevenueByField(sevaBookings, "sevaType");
            
            Map<String, Long> dailyBookingCount = new LinkedHashMap<>();
            Map<String, Double> dailyRevenue = new LinkedHashMap<>();
            
            for (LocalDate date = startDate; !date.isAfter(endDate); date = date.plusDays(1)) {
                String dateStr = date.toString();
                Double revenue = calculateRevenueByDate(allBookings, date);
                dailyRevenue.put(dateStr, revenue);
            }
            
            // Calculate statistics
            List<Double> amounts = allBookings.stream()
                    .map(b -> getDouble(b.get("totalAmount"), b.get("amount")))
                    .filter(Objects::nonNull)
                    .collect(Collectors.toList());
            
            Double avgTransaction = amounts.isEmpty() ? 0.0 : amounts.stream().mapToDouble(Double::doubleValue).average().orElse(0.0);
            Double maxTransaction = amounts.isEmpty() ? 0.0 : amounts.stream().mapToDouble(Double::doubleValue).max().orElse(0.0);
            Double minTransaction = amounts.isEmpty() ? 0.0 : amounts.stream().mapToDouble(Double::doubleValue).min().orElse(0.0);
            
            return RevenueAnalyticsDTO.builder()
                    .startDate(startDate)
                    .endDate(endDate)
                    .totalRevenue(totalRevenue)
                    .paidRevenue(paidRevenue)
                    .pendingRevenue(pendingRevenue)
                    .roomBookingRevenue(roomBookingRevenue)
                    .sevaBookingRevenue(sevaBookingRevenue)
                    .revenueByRoomType(revenueByRoomType)
                    .revenueBySevaType(revenueBySevaType)
                    .dailyRevenue(dailyRevenue)
                    .averageTransactionValue(avgTransaction)
                    .highestTransactionValue(maxTransaction)
                    .lowestTransactionValue(minTransaction)
                    .build();
        } catch (Exception e) {
            log.error("Error generating revenue analytics", e);
            throw new RuntimeException("Failed to generate revenue analytics", e);
        }
    }

    /**
     * Get user analytics for date range
     */
    public UserAnalyticsDTO getUserAnalytics(LocalDate startDate, LocalDate endDate) {
        try {
            QuerySnapshot usersSnapshot = firestore.collection("users").get().get();
            List<Map<String, Object>> allUsers = usersSnapshot.getDocuments().stream()
                    .map(DocumentSnapshot::getData)
                    .collect(Collectors.toList());
            
            Long totalUsers = (long) allUsers.size();
            Long newUsers = countUsersCreatedBetween(allUsers, startDate, endDate);
            
            Map<String, Long> dailyRegistrations = new LinkedHashMap<>();
            for (LocalDate date = startDate; !date.isAfter(endDate); date = date.plusDays(1)) {
                Long count = countUsersCreatedOnDate(allUsers, date);
                dailyRegistrations.put(date.toString(), count);
            }
            
            Map<String, Long> usersByCity = groupByField(allUsers, "city");
            Map<String, Long> usersByState = groupByField(allUsers, "state");
            Map<String, Long> usersByCountry = groupByField(allUsers, "country");
            Map<String, Long> usersByLanguage = groupByField(allUsers, "language");
            
            return UserAnalyticsDTO.builder()
                    .startDate(startDate)
                    .endDate(endDate)
                    .totalUsers(totalUsers)
                    .newUsers(newUsers)
                    .dailyRegistrations(dailyRegistrations)
                    .usersByCity(usersByCity)
                    .usersByState(usersByState)
                    .usersByCountry(usersByCountry)
                    .usersByLanguage(usersByLanguage)
                    .build();
        } catch (Exception e) {
            log.error("Error generating user analytics", e);
            throw new RuntimeException("Failed to generate user analytics", e);
        }
    }

    // Helper methods
    
    private Map<String, Object> getUserMetrics(LocalDate today) throws InterruptedException, ExecutionException {
        QuerySnapshot usersSnapshot = firestore.collection("users").get().get();
        List<QueryDocumentSnapshot> users = usersSnapshot.getDocuments();
        
        Long totalUsers = (long) users.size();
        Long newUsersToday = users.stream()
                .filter(u -> isCreatedOnDate(u.getData(), today))
                .count();
        Long newUsersThisWeek = users.stream()
                .filter(u -> isCreatedAfter(u.getData(), today.minusDays(7)))
                .count();
        Long newUsersThisMonth = users.stream()
                .filter(u -> isCreatedAfter(u.getData(), today.minusDays(30)))
                .count();
        
        Map<String, Object> metrics = new HashMap<>();
        metrics.put("totalUsers", totalUsers);
        metrics.put("newUsersToday", newUsersToday);
        metrics.put("newUsersThisWeek", newUsersThisWeek);
        metrics.put("newUsersThisMonth", newUsersThisMonth);
        metrics.put("activeUsers", totalUsers); // Simplified
        return metrics;
    }
    
    private Map<String, Object> getBookingMetrics(LocalDate today) throws InterruptedException, ExecutionException {
        QuerySnapshot roomSnapshot = firestore.collection("room_bookings").get().get();
        QuerySnapshot sevaSnapshot = firestore.collection("seva_bookings").get().get();
        
        List<Map<String, Object>> roomBookings = roomSnapshot.getDocuments().stream()
                .map(DocumentSnapshot::getData)
                .collect(Collectors.toList());
        
        List<Map<String, Object>> sevaBookings = sevaSnapshot.getDocuments().stream()
                .map(DocumentSnapshot::getData)
                .collect(Collectors.toList());
        
        Long totalRoomBookings = (long) roomBookings.size();
        Long totalSevaBookings = (long) sevaBookings.size();
        Long totalBookings = totalRoomBookings + totalSevaBookings;
        
        Long pendingBookings = countByStatus(roomBookings, "PENDING") + countByStatus(sevaBookings, "PENDING");
        Long confirmedBookings = countByStatus(roomBookings, "CONFIRMED") + countByStatus(sevaBookings, "CONFIRMED");
        Long completedBookings = countByStatus(roomBookings, "COMPLETED") + countByStatus(sevaBookings, "COMPLETED");
        Long cancelledBookings = countByStatus(roomBookings, "CANCELLED") + countByStatus(sevaBookings, "CANCELLED");
        
        Map<String, Object> metrics = new HashMap<>();
        metrics.put("totalBookings", totalBookings);
        metrics.put("totalRoomBookings", totalRoomBookings);
        metrics.put("totalSevaBookings", totalSevaBookings);
        metrics.put("pendingBookings", pendingBookings);
        metrics.put("confirmedBookings", confirmedBookings);
        metrics.put("completedBookings", completedBookings);
        metrics.put("cancelledBookings", cancelledBookings);
        return metrics;
    }
    
    private Map<String, Object> getRevenueMetrics(LocalDate today) throws InterruptedException, ExecutionException {
        QuerySnapshot roomSnapshot = firestore.collection("room_bookings").get().get();
        QuerySnapshot sevaSnapshot = firestore.collection("seva_bookings").get().get();
        
        List<Map<String, Object>> roomBookings = roomSnapshot.getDocuments().stream()
                .map(DocumentSnapshot::getData)
                .collect(Collectors.toList());
        
        List<Map<String, Object>> sevaBookings = sevaSnapshot.getDocuments().stream()
                .map(DocumentSnapshot::getData)
                .collect(Collectors.toList());
        
        List<Map<String, Object>> allBookings = new ArrayList<>();
        allBookings.addAll(roomBookings);
        allBookings.addAll(sevaBookings);
        
        Double totalRevenue = calculateRevenue(allBookings);
        Double revenueToday = calculateRevenueOnDate(allBookings, today);
        Double revenueThisWeek = calculateRevenueAfter(allBookings, today.minusDays(7));
        Double revenueThisMonth = calculateRevenueAfter(allBookings, today.minusDays(30));
        Double revenueThisYear = calculateRevenueAfter(allBookings, today.minusDays(365));
        
        Map<String, Object> metrics = new HashMap<>();
        metrics.put("totalRevenue", totalRevenue);
        metrics.put("revenueToday", revenueToday);
        metrics.put("revenueThisWeek", revenueThisWeek);
        metrics.put("revenueThisMonth", revenueThisMonth);
        metrics.put("revenueThisYear", revenueThisYear);
        return metrics;
    }
    
    private List<Map<String, Object>> getBookingsByDateRange(String collection, LocalDate startDate, LocalDate endDate) 
            throws InterruptedException, ExecutionException {
        QuerySnapshot snapshot = firestore.collection(collection).get().get();
        
        return snapshot.getDocuments().stream()
                .map(DocumentSnapshot::getData)
                .filter(data -> {
                    LocalDate bookingDate = parseDate((String) data.get("createdAt"));
                    return bookingDate != null && 
                           !bookingDate.isBefore(startDate) && 
                           !bookingDate.isAfter(endDate);
                })
                .collect(Collectors.toList());
    }
    
    private Long countByStatus(List<Map<String, Object>> bookings, String status) {
        return bookings.stream()
                .filter(b -> status.equals(b.get("status")))
                .count();
    }
    
    private Double calculateRevenue(List<Map<String, Object>> bookings) {
        return bookings.stream()
                .filter(b -> "PAID".equals(b.get("paymentStatus")))
                .mapToDouble(b -> getDouble(b.get("totalAmount"), b.get("amount")))
                .sum();
    }
    
    private Double calculateRevenueByPaymentStatus(List<Map<String, Object>> bookings, String paymentStatus) {
        return bookings.stream()
                .filter(b -> paymentStatus.equals(b.get("paymentStatus")))
                .mapToDouble(b -> getDouble(b.get("totalAmount"), b.get("amount")))
                .sum();
    }
    
    private Double calculateRevenueByDate(List<Map<String, Object>> bookings, LocalDate date) {
        return bookings.stream()
                .filter(b -> "PAID".equals(b.get("paymentStatus")))
                .filter(b -> date.equals(parseDate((String) b.get("createdAt"))))
                .mapToDouble(b -> getDouble(b.get("totalAmount"), b.get("amount")))
                .sum();
    }
    
    private Double calculateRevenueOnDate(List<Map<String, Object>> bookings, LocalDate date) {
        return calculateRevenueByDate(bookings, date);
    }
    
    private Double calculateRevenueAfter(List<Map<String, Object>> bookings, LocalDate afterDate) {
        return bookings.stream()
                .filter(b -> "PAID".equals(b.get("paymentStatus")))
                .filter(b -> {
                    LocalDate bookingDate = parseDate((String) b.get("createdAt"));
                    return bookingDate != null && !bookingDate.isBefore(afterDate);
                })
                .mapToDouble(b -> getDouble(b.get("totalAmount"), b.get("amount")))
                .sum();
    }
    
    private Long countBookingsByDate(List<Map<String, Object>> bookings, LocalDate date) {
        return bookings.stream()
                .filter(b -> date.equals(parseDate((String) b.get("createdAt"))))
                .count();
    }
    
    private Long countUsersCreatedBetween(List<Map<String, Object>> users, LocalDate start, LocalDate end) {
        return users.stream()
                .filter(u -> {
                    LocalDate createdDate = parseDate((String) u.get("createdAt"));
                    return createdDate != null && 
                           !createdDate.isBefore(start) && 
                           !createdDate.isAfter(end);
                })
                .count();
    }
    
    private Long countUsersCreatedOnDate(List<Map<String, Object>> users, LocalDate date) {
        return users.stream()
                .filter(u -> date.equals(parseDate((String) u.get("createdAt"))))
                .count();
    }
    
    private Map<String, Long> groupByField(List<Map<String, Object>> items, String field) {
        return items.stream()
                .filter(item -> item.get(field) != null)
                .collect(Collectors.groupingBy(
                        item -> String.valueOf(item.get(field)),
                        Collectors.counting()
                ));
    }
    
    private Map<String, Double> groupRevenueByField(List<Map<String, Object>> bookings, String field) {
        return bookings.stream()
                .filter(b -> "PAID".equals(b.get("paymentStatus")) && b.get(field) != null)
                .collect(Collectors.groupingBy(
                        b -> String.valueOf(b.get(field)),
                        Collectors.summingDouble(b -> getDouble(b.get("totalAmount"), b.get("amount")))
                ));
    }
    
    private Map<String, Long> getBookingTrends(int days) throws InterruptedException, ExecutionException {
        Map<String, Long> trends = new LinkedHashMap<>();
        LocalDate today = LocalDate.now();
        
        for (int i = days - 1; i >= 0; i--) {
            LocalDate date = today.minusDays(i);
            List<Map<String, Object>> roomBookings = getBookingsByDateRange("room_bookings", date, date);
            List<Map<String, Object>> sevaBookings = getBookingsByDateRange("seva_bookings", date, date);
            Long count = (long) (roomBookings.size() + sevaBookings.size());
            trends.put(date.toString(), count);
        }
        
        return trends;
    }
    
    private Map<String, Double> getRevenueTrends(int days) throws InterruptedException, ExecutionException {
        Map<String, Double> trends = new LinkedHashMap<>();
        LocalDate today = LocalDate.now();
        
        for (int i = days - 1; i >= 0; i--) {
            LocalDate date = today.minusDays(i);
            List<Map<String, Object>> roomBookings = getBookingsByDateRange("room_bookings", date, date);
            List<Map<String, Object>> sevaBookings = getBookingsByDateRange("seva_bookings", date, date);
            Double revenue = calculateRevenue(roomBookings) + calculateRevenue(sevaBookings);
            trends.put(date.toString(), revenue);
        }
        
        return trends;
    }
    
    private Map<String, Long> getPopularSevas() throws InterruptedException, ExecutionException {
        QuerySnapshot snapshot = firestore.collection("seva_bookings").get().get();
        
        return snapshot.getDocuments().stream()
                .map(DocumentSnapshot::getData)
                .filter(data -> data.get("sevaType") != null)
                .collect(Collectors.groupingBy(
                        data -> String.valueOf(data.get("sevaType")),
                        Collectors.counting()
                ))
                .entrySet().stream()
                .sorted(Map.Entry.<String, Long>comparingByValue().reversed())
                .limit(10)
                .collect(Collectors.toMap(
                        Map.Entry::getKey,
                        Map.Entry::getValue,
                        (e1, e2) -> e1,
                        LinkedHashMap::new
                ));
    }
    
    private Map<String, Long> getPopularRoomTypes() throws InterruptedException, ExecutionException {
        QuerySnapshot snapshot = firestore.collection("room_bookings").get().get();
        
        return snapshot.getDocuments().stream()
                .map(DocumentSnapshot::getData)
                .filter(data -> data.get("roomType") != null)
                .collect(Collectors.groupingBy(
                        data -> String.valueOf(data.get("roomType")),
                        Collectors.counting()
                ))
                .entrySet().stream()
                .sorted(Map.Entry.<String, Long>comparingByValue().reversed())
                .limit(10)
                .collect(Collectors.toMap(
                        Map.Entry::getKey,
                        Map.Entry::getValue,
                        (e1, e2) -> e1,
                        LinkedHashMap::new
                ));
    }
    
    private boolean isCreatedOnDate(Map<String, Object> data, LocalDate date) {
        return date.equals(parseDate((String) data.get("createdAt")));
    }
    
    private boolean isCreatedAfter(Map<String, Object> data, LocalDate afterDate) {
        LocalDate createdDate = parseDate((String) data.get("createdAt"));
        return createdDate != null && !createdDate.isBefore(afterDate);
    }
    
    private LocalDate parseDate(String dateStr) {
        if (dateStr == null) return null;
        try {
            return LocalDateTime.parse(dateStr).toLocalDate();
        } catch (Exception e) {
            try {
                return LocalDate.parse(dateStr);
            } catch (Exception ex) {
                return null;
            }
        }
    }
    
    private double getDouble(Object... values) {
        for (Object value : values) {
            if (value instanceof Number) {
                return ((Number) value).doubleValue();
            }
        }
        return 0.0;
    }
}
