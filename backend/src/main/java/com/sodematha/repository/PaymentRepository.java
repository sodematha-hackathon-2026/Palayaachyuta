package com.sodematha.repository;

import com.sodematha.entity.Payment;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.Optional;

@Repository
public interface PaymentRepository extends JpaRepository<Payment, Long> {
    
    Optional<Payment> findByRazorpayOrderId(String orderId);
    
    Optional<Payment> findByRazorpayPaymentId(String paymentId);
    
    Page<Payment> findByUserUidOrderByCreatedAtDesc(String userUid, Pageable pageable);
    
    @Query("SELECT p FROM Payment p WHERE p.createdAt >= :fromDate " +
           "AND p.status = 'CAPTURED' ORDER BY p.createdAt DESC")
    Page<Payment> findSuccessfulPaymentsSince(LocalDateTime fromDate, Pageable pageable);
}
