package com.sodematha.repository;

import com.sodematha.entity.Donation;
import com.sodematha.entity.RoomBooking;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface DonationRepository extends JpaRepository<Donation, Long> {
    
    Page<Donation> findByUserUidOrderByCreatedAtDesc(String userUid, Pageable pageable);
    
    List<Donation> findByUserUidOrderByCreatedAtDesc(String userUid);
    
    Optional<Donation> findByReceiptNumber(String receiptNumber);
    
    Optional<Donation> findByPaymentId(String paymentId);
    
    Page<Donation> findByPaymentStatusOrderByCreatedAtDesc(RoomBooking.PaymentStatus status, Pageable pageable);
    
    Page<Donation> findAllByOrderByCreatedAtDesc(Pageable pageable);
    
    long countByPaymentStatus(RoomBooking.PaymentStatus status);
    
    @Query("SELECT SUM(d.amount) FROM Donation d WHERE d.paymentStatus = 'COMPLETED'")
    BigDecimal sumCompletedDonations();
    
    @Query("SELECT SUM(d.amount) FROM Donation d WHERE d.paymentStatus = 'COMPLETED' " +
           "AND d.createdAt BETWEEN :start AND :end")
    BigDecimal getTotalDonationsBetween(
            @Param("start") LocalDateTime start,
            @Param("end") LocalDateTime end);
    
    @Query("SELECT d.category.name, SUM(d.amount) FROM Donation d " +
           "WHERE d.paymentStatus = 'COMPLETED' GROUP BY d.category.name")
    List<Object[]> getDonationsByCategory();
}
