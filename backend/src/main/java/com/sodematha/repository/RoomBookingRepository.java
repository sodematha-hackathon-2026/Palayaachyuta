package com.sodematha.repository;

import com.sodematha.entity.RoomBooking;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
public interface RoomBookingRepository extends JpaRepository<RoomBooking, Long> {
    
    Optional<RoomBooking> findByBookingId(String bookingId);
    
    Page<RoomBooking> findByUserUidOrderByCreatedAtDesc(String userUid, Pageable pageable);
    
    List<RoomBooking> findByUserUidOrderByCheckInDateDesc(String userUid);
    
    Page<RoomBooking> findByStatus(RoomBooking.BookingStatus status, Pageable pageable);
    
    @Query("SELECT rb FROM RoomBooking rb WHERE rb.room.id = :roomId " +
           "AND rb.status IN ('PENDING', 'CONFIRMED') " +
           "AND ((rb.checkInDate <= :checkOut AND rb.checkOutDate >= :checkIn))")
    List<RoomBooking> findOverlappingBookings(
            @Param("roomId") Long roomId,
            @Param("checkIn") LocalDate checkIn,
            @Param("checkOut") LocalDate checkOut);
    
    @Query("SELECT COUNT(rb) FROM RoomBooking rb WHERE rb.room.id = :roomId " +
           "AND rb.status IN ('PENDING', 'CONFIRMED') " +
           "AND ((rb.checkInDate <= :checkOut AND rb.checkOutDate >= :checkIn))")
    int countOverlappingBookings(
            @Param("roomId") Long roomId,
            @Param("checkIn") LocalDate checkIn,
            @Param("checkOut") LocalDate checkOut);
    
    @Query("SELECT COUNT(rb) FROM RoomBooking rb WHERE rb.room.roomType = :roomType " +
           "AND rb.status IN ('PENDING', 'CONFIRMED') " +
           "AND :date BETWEEN rb.checkInDate AND rb.checkOutDate")
    long countBookingsForDate(
            @Param("roomType") com.sodematha.entity.Room.RoomType roomType,
            @Param("date") LocalDate date);
    
    List<RoomBooking> findByCheckInDateBetween(LocalDate start, LocalDate end);
    
    @Query("SELECT rb FROM RoomBooking rb WHERE rb.paymentStatus = 'PENDING' " +
           "AND rb.createdAt < :cutoffTime")
    List<RoomBooking> findPendingPaymentsBefore(@Param("cutoffTime") java.time.LocalDateTime cutoffTime);
}
