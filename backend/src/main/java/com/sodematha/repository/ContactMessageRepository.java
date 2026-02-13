package com.sodematha.repository;

import com.sodematha.entity.ContactMessage;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface ContactMessageRepository extends JpaRepository<ContactMessage, Long> {
    
    Optional<ContactMessage> findByTicketId(String ticketId);
    
    Page<ContactMessage> findByStatusOrderByCreatedAtDesc(ContactMessage.ContactStatus status, Pageable pageable);
    
    Page<ContactMessage> findAllByOrderByCreatedAtDesc(Pageable pageable);
    
    Page<ContactMessage> findByEmail(String email, Pageable pageable);
    
    long countByStatus(ContactMessage.ContactStatus status);
}
