package com.sodematha.service;

import com.sodematha.controller.DonationController.DonationRequest;
import com.sodematha.controller.admin.AdminDonationController.CategoryRequest;
import com.sodematha.entity.Donation;
import com.sodematha.entity.DonationCategory;
import com.sodematha.entity.RoomBooking;
import com.sodematha.exception.ResourceNotFoundException;
import com.sodematha.repository.DonationCategoryRepository;
import com.sodematha.repository.DonationRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * Service for Donation operations
 */
@Service
@RequiredArgsConstructor
@Slf4j
@Transactional
public class DonationService {

    private final DonationRepository donationRepository;
    private final DonationCategoryRepository categoryRepository;

    // Public methods - Categories
    @Transactional(readOnly = true)
    public List<DonationCategory> getActiveCategories() {
        return categoryRepository.findByIsActiveTrueOrderByDisplayOrderAsc();
    }

    @Transactional(readOnly = true)
    public List<DonationCategory> getCategories() {
        return categoryRepository.findByIsActiveTrueOrderByDisplayOrderAsc();
    }

    // Public methods - Donations
    public Donation createDonation(String userUid, DonationRequest request) {
        DonationCategory category = categoryRepository.findById(request.getCategoryId())
                .orElseThrow(() -> new ResourceNotFoundException("Category not found: " + request.getCategoryId()));
        
        Donation donation = new Donation();
        donation.setUserUid(userUid);
        donation.setCategory(category);
        donation.setAmount(request.getAmount());
        donation.setDonorName(request.getDonorName());
        donation.setDonorEmail(request.getDonorEmail());
        donation.setDonorPhone(request.getDonorPhone());
        donation.setDonorPan(request.getDonorPan());
        donation.setIsAnonymous(request.getIsAnonymous() != null ? request.getIsAnonymous() : false);
        donation.setMessage(request.getMessage());
        donation.setPaymentStatus(RoomBooking.PaymentStatus.PENDING);
        
        log.info("Creating donation for user: {}, amount: {}", userUid, request.getAmount());
        return donationRepository.save(donation);
    }

    public Donation updatePaymentStatus(Long donationId, String paymentStatus, 
            String paymentId, String orderId) {
        Donation donation = getDonationById(donationId);
        RoomBooking.PaymentStatus status = RoomBooking.PaymentStatus.valueOf(paymentStatus.toUpperCase());
        donation.setPaymentId(paymentId);
        donation.setOrderId(orderId);
        donation.setPaymentStatus(status);
        donation.setUpdatedAt(LocalDateTime.now());
        
        if (status == RoomBooking.PaymentStatus.PAID) {
            // Generate receipt number
            String receiptNumber = "DON-" + System.currentTimeMillis() + "-" + donationId;
            donation.setReceiptNumber(receiptNumber);
            donation.setReceiptUrl("/api/donations/" + donationId + "/receipt/download");
        }
        
        log.info("Updated donation {} payment status to {}", donationId, status);
        return donationRepository.save(donation);
    }

    @Transactional(readOnly = true)
    public Donation getDonationById(Long id) {
        return donationRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Donation not found: " + id));
    }

    @Transactional(readOnly = true)
    public List<Donation> getUserDonations(String userUid) {
        return donationRepository.findByUserUidOrderByCreatedAtDesc(userUid);
    }

    @Transactional(readOnly = true)
    public Page<Donation> getUserDonations(String userUid, Pageable pageable) {
        return donationRepository.findByUserUidOrderByCreatedAtDesc(userUid, pageable);
    }

    @Transactional(readOnly = true)
    public String getReceiptUrl(Long donationId) {
        Donation donation = getDonationById(donationId);
        if (donation.getReceiptUrl() != null) {
            return donation.getReceiptUrl();
        }
        return "/api/donations/" + donationId + "/receipt/download";
    }

    @Transactional(readOnly = true)
    public byte[] generateReceipt(Long donationId) {
        Donation donation = getDonationById(donationId);
        // TODO: Implement PDF receipt generation
        return new byte[0];
    }

    // Admin methods
    @Transactional(readOnly = true)
    public Page<Donation> getAllDonationsAdmin(Pageable pageable, String status) {
        if (status != null && !status.isEmpty()) {
            RoomBooking.PaymentStatus paymentStatus = RoomBooking.PaymentStatus.valueOf(status);
            return donationRepository.findByPaymentStatusOrderByCreatedAtDesc(paymentStatus, pageable);
        }
        return donationRepository.findAllByOrderByCreatedAtDesc(pageable);
    }

    @Transactional(readOnly = true)
    public Map<String, Object> getDonationStats() {
        Map<String, Object> stats = new HashMap<>();
        
        stats.put("totalDonations", donationRepository.count());
        stats.put("completedDonations", donationRepository.countByPaymentStatus(RoomBooking.PaymentStatus.PAID));
        stats.put("totalAmount", donationRepository.sumCompletedDonations());
        
        return stats;
    }

    @Transactional(readOnly = true)
    public List<DonationCategory> getAllCategoriesAdmin() {
        return categoryRepository.findAll();
    }

    public DonationCategory createCategory(CategoryRequest request) {
        DonationCategory category = new DonationCategory();
        mapCategoryRequest(request, category);
        
        log.info("Creating donation category: {}", request.getName());
        return categoryRepository.save(category);
    }

    public DonationCategory updateCategory(Long id, CategoryRequest request) {
        DonationCategory category = categoryRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Category not found: " + id));
        mapCategoryRequest(request, category);
        
        log.info("Updating donation category: {}", id);
        return categoryRepository.save(category);
    }

    public void deleteCategory(Long id) {
        DonationCategory category = categoryRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Category not found: " + id));
        categoryRepository.delete(category);
        log.info("Deleted donation category: {}", id);
    }

    public DonationCategory toggleCategoryActive(Long id) {
        DonationCategory category = categoryRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Category not found: " + id));
        category.setIsActive(!category.getIsActive());
        return categoryRepository.save(category);
    }

    private void mapCategoryRequest(CategoryRequest request, DonationCategory category) {
        if (request.getName() != null) category.setName(request.getName());
        if (request.getNameKannada() != null) category.setNameKannada(request.getNameKannada());
        if (request.getDescription() != null) category.setDescription(request.getDescription());
        if (request.getDescriptionKannada() != null) category.setDescriptionKannada(request.getDescriptionKannada());
        if (request.getMinAmount() != null) category.setMinAmount(request.getMinAmount());
        if (request.getSuggestedAmounts() != null) category.setSuggestedAmounts(request.getSuggestedAmounts());
        if (request.getImageUrl() != null) category.setImageUrl(request.getImageUrl());
        if (request.getDisplayOrder() != null) category.setDisplayOrder(request.getDisplayOrder());
        if (request.getIsActive() != null) category.setIsActive(request.getIsActive());
    }
}
