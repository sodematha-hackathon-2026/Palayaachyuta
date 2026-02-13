package com.sodematha.repository;

import com.sodematha.entity.Notification;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface NotificationRepository extends JpaRepository<Notification, Long> {
    
    Page<Notification> findByUserUidOrderBySentAtDesc(String userUid, Pageable pageable);
    
    @Query("SELECT n FROM Notification n WHERE n.status = 'PENDING' " +
           "AND (n.scheduledAt IS NULL OR n.scheduledAt <= :now) " +
           "ORDER BY n.createdAt ASC")
    List<Notification> findPendingNotifications(LocalDateTime now);
}
