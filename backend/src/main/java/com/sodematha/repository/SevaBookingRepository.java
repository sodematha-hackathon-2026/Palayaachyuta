package com.sodematha.repository;

import com.sodematha.entity.SevaBooking;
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
public interface SevaBookingRepository extends JpaRepository<SevaBooking, Long> {
    
    Optional<SevaBooking> findByBookingId(String bookingId);
    
    Page<SevaBooking> findByUserUidOrderByCreatedAtDesc(String userUid, Pageable pageable);
    
    List<SevaBooking> findByUserUid(String userUid);
    
    Page<SevaBooking> findByStatus(RoomBooking.BookingStatus status, Pageable pageable);
    
    List<SevaBooking> findBySevaDateAndSevaId(LocalDate sevaDate, Long sevaId);
    
    @Query("SELECT COUNT(sb) FROM SevaBooking sb WHERE sb.seva.id = :sevaId " +
           "AND sb.sevaDate = :date AND sb.status IN ('PENDING', 'CONFIRMED')")
    long countBookingsForSevaOnDate(@Param("sevaId") Long sevaId, @Param("date") LocalDate date);
    
    List<SevaBooking> findBySevaDateBetween(LocalDate start, LocalDate end);
}
