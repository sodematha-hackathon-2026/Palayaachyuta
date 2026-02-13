package com.sodematha.service;

import com.sodematha.controller.ContactController;
import com.sodematha.controller.ContactController.ContactInfoResponse;
import com.sodematha.entity.ContactMessage;
import com.sodematha.exception.ResourceNotFoundException;
import com.sodematha.repository.ContactMessageRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;

/**
 * Service for Contact operations
 */
@Service
@RequiredArgsConstructor
@Slf4j
@Transactional
public class ContactService {

    private final ContactMessageRepository messageRepository;

    // Public methods
    public ContactInfoResponse getContactInfo() {
        return ContactInfoResponse.builder()
                .address("Sode Matha, Udupi - 576101, Karnataka, India")
                .phone(new String[]{"+91-820-2520340", "+91-820-2520341"})
                .email(new String[]{"info@sodematha.org", "admin@sodematha.org"})
                .mapUrl("https://maps.google.com/?q=13.3441,74.7536")
                .socialLinks(ContactInfoResponse.SocialLinks.builder()
                        .facebook("https://facebook.com/sodematha")
                        .instagram("https://instagram.com/sodematha")
                        .youtube("https://youtube.com/sodematha")
                        .build())
                .build();
    }

    public String submitInquiry(ContactController.ContactSubmitRequest request) {
        ContactMessage message = new ContactMessage();
        message.setName(request.getName());
        message.setEmail(request.getEmail());
        message.setPhone(request.getPhone());
        message.setSubject(request.getSubject());
        message.setMessage(request.getMessage());
        message.setStatus(ContactMessage.ContactStatus.NEW);
        
        log.info("New contact inquiry from: {}", request.getEmail());
        ContactMessage saved = messageRepository.save(message);
        return "TKT-" + String.format("%06d", saved.getId());
    }

    // Admin methods
    @Transactional(readOnly = true)
    public Page<ContactMessage> getAllMessages(Pageable pageable, String status) {
        if (status != null && !status.isEmpty()) {
            ContactMessage.ContactStatus contactStatus = ContactMessage.ContactStatus.valueOf(status);
            return messageRepository.findByStatusOrderByCreatedAtDesc(contactStatus, pageable);
        }
        return messageRepository.findAllByOrderByCreatedAtDesc(pageable);
    }

    @Transactional(readOnly = true)
    public ContactMessage getMessageById(Long id) {
        return messageRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Message not found: " + id));
    }

    @Transactional(readOnly = true)
    public Map<String, Long> getMessageStats() {
        Map<String, Long> stats = new HashMap<>();
        stats.put("total", messageRepository.count());
        stats.put("new", messageRepository.countByStatus(ContactMessage.ContactStatus.NEW));
        stats.put("inProgress", messageRepository.countByStatus(ContactMessage.ContactStatus.IN_PROGRESS));
        stats.put("resolved", messageRepository.countByStatus(ContactMessage.ContactStatus.RESOLVED));
        return stats;
    }

    public ContactMessage updateMessageStatus(Long id, ContactMessage.ContactStatus status, String adminUid) {
        ContactMessage message = getMessageById(id);
        message.setStatus(status);
        message.setRespondedBy(adminUid);
        
        if (status == ContactMessage.ContactStatus.RESOLVED) {
            message.setRespondedAt(LocalDateTime.now());
        }
        
        log.info("Updated message {} status to {}", id, status);
        return messageRepository.save(message);
    }

    public ContactMessage addAdminNotes(Long id, String notes) {
        ContactMessage message = getMessageById(id);
        message.setAdminNotes(notes);
        return messageRepository.save(message);
    }

    public ContactMessage markAsReplied(Long id, String adminUid) {
        ContactMessage message = getMessageById(id);
        message.setStatus(ContactMessage.ContactStatus.RESOLVED);
        message.setRespondedBy(adminUid);
        message.setRespondedAt(LocalDateTime.now());
        
        log.info("Marked message {} as resolved by {}", id, adminUid);
        return messageRepository.save(message);
    }

    public void deleteMessage(Long id) {
        ContactMessage message = getMessageById(id);
        messageRepository.delete(message);
        log.info("Deleted contact message: {}", id);
    }
}
