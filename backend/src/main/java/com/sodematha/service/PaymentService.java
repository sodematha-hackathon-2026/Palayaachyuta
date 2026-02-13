package com.sodematha.service;

import com.razorpay.Order;
import com.razorpay.RazorpayClient;
import com.razorpay.RazorpayException;
import com.sodematha.controller.PaymentController.PaymentOrderRequest;
import com.sodematha.controller.PaymentController.PaymentOrderResponse;
import com.sodematha.controller.PaymentController.PaymentStatusResponse;
import com.sodematha.controller.PaymentController.PaymentVerifyRequest;
import com.sodematha.controller.PaymentController.PaymentVerifyResponse;
import com.sodematha.dto.SevaBookingDTO;
import com.sodematha.entity.Payment;
import com.sodematha.repository.PaymentRepository;
import jakarta.annotation.PostConstruct;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;

/**
 * Service for Razorpay payment operations
 */
@Service
@RequiredArgsConstructor
@Slf4j
public class PaymentService {

    private final PaymentRepository paymentRepository;
    private final EmailService emailService;

    @Value("${razorpay.key-id:}")
    private String razorpayKeyId;

    @Value("${razorpay.key-secret:}")
    private String razorpayKeySecret;

    private RazorpayClient razorpayClient;

    @PostConstruct
    public void init() {
        try {
            if (razorpayKeyId != null && !razorpayKeyId.isEmpty() 
                && razorpayKeySecret != null && !razorpayKeySecret.isEmpty()) {
                razorpayClient = new RazorpayClient(razorpayKeyId, razorpayKeySecret);
                log.info("Razorpay client initialized successfully");
            } else {
                log.warn("Razorpay credentials not configured - running in mock mode");
            }
        } catch (RazorpayException e) {
            log.error("Failed to initialize Razorpay client: {}", e.getMessage());
        }
    }

    /**
     * Create a Razorpay order
     */
    @Transactional
    public PaymentOrderResponse createOrder(PaymentOrderRequest request) {
        try {
            String receipt = request.getType() + "_" + request.getReferenceId();
            
            // Convert amount to paise (Razorpay expects amount in smallest currency unit)
            long amountInPaise = request.getAmount().multiply(BigDecimal.valueOf(100)).longValue();
            
            String orderId;
            
            if (razorpayClient != null) {
                // Use real Razorpay API
                JSONObject orderRequest = new JSONObject();
                orderRequest.put("amount", amountInPaise);
                orderRequest.put("currency", request.getCurrency() != null ? request.getCurrency() : "INR");
                orderRequest.put("receipt", receipt);
                
                // Add notes if provided
                if (request.getNotes() != null && !request.getNotes().isEmpty()) {
                    JSONObject notes = new JSONObject(request.getNotes());
                    orderRequest.put("notes", notes);
                }
                
                Order order = razorpayClient.orders.create(orderRequest);
                orderId = order.get("id");
                
                log.info("Created Razorpay order {} for {} {}", orderId, request.getType(), request.getReferenceId());
            } else {
                // Mock mode for development
                orderId = "order_" + System.currentTimeMillis();
                log.info("Created mock Razorpay order {} for {} {}", orderId, request.getType(), request.getReferenceId());
            }
            
            return PaymentOrderResponse.builder()
                    .orderId(orderId)
                    .amount(request.getAmount())
                    .currency(request.getCurrency() != null ? request.getCurrency() : "INR")
                    .status("created")
                    .receipt(receipt)
                    .razorpayKeyId(razorpayKeyId)
                    .build();
            
        } catch (RazorpayException e) {
            log.error("Error creating Razorpay order: {}", e.getMessage());
            throw new RuntimeException("Failed to create payment order: " + e.getMessage(), e);
        } catch (Exception e) {
            log.error("Error creating Razorpay order: {}", e.getMessage());
            throw new RuntimeException("Failed to create payment order", e);
        }
    }

    /**
     * Verify Razorpay payment signature and update booking
     */
    @Transactional
    public PaymentVerifyResponse verifyPayment(PaymentVerifyRequest request) {
        try {
            boolean isValid = verifySignature(
                    request.getRazorpayOrderId(),
                    request.getRazorpayPaymentId(),
                    request.getRazorpaySignature()
            );
            
            if (isValid) {
                log.info("Payment verified for order {}", request.getRazorpayOrderId());
                
                // Save payment record
                Payment payment = Payment.builder()
                        .razorpayOrderId(request.getRazorpayOrderId())
                        .razorpayPaymentId(request.getRazorpayPaymentId())
                        .razorpaySignature(request.getRazorpaySignature())
                        .status(Payment.PaymentStatus.CAPTURED)
                        .paidAt(LocalDateTime.now())
                        .build();
                
                // Update existing payment if found, or save new one
                paymentRepository.findByRazorpayOrderId(request.getRazorpayOrderId())
                        .ifPresentOrElse(
                            existingPayment -> {
                                existingPayment.setRazorpayPaymentId(request.getRazorpayPaymentId());
                                existingPayment.setRazorpaySignature(request.getRazorpaySignature());
                                existingPayment.setStatus(Payment.PaymentStatus.CAPTURED);
                                existingPayment.setPaidAt(LocalDateTime.now());
                                paymentRepository.save(existingPayment);
                            },
                            () -> paymentRepository.save(payment)
                        );
                
                return PaymentVerifyResponse.builder()
                        .verified(true)
                        .paymentId(request.getRazorpayPaymentId())
                        .orderId(request.getRazorpayOrderId())
                        .status("verified")
                        .message("Payment verified successfully")
                        .build();
            } else {
                log.warn("Payment verification failed for order {}", request.getRazorpayOrderId());
                return PaymentVerifyResponse.builder()
                        .verified(false)
                        .paymentId(request.getRazorpayPaymentId())
                        .orderId(request.getRazorpayOrderId())
                        .status("failed")
                        .message("Payment signature verification failed")
                        .build();
            }
            
        } catch (Exception e) {
            log.error("Error verifying payment: {}", e.getMessage());
            return PaymentVerifyResponse.builder()
                    .verified(false)
                    .status("error")
                    .message("Payment verification error: " + e.getMessage())
                    .build();
        }
    }

    /**
     * Complete seva booking payment - verify, update booking, and send emails
     */
    @Transactional
    public PaymentVerifyResponse completeSevaPayment(PaymentVerifyRequest request, 
                                                       SevaBookingDTO booking,
                                                       String userUid) {
        // First verify the payment
        PaymentVerifyResponse verifyResponse = verifyPayment(request);
        
        if (verifyResponse.isVerified()) {
            // Update the booking with payment details
            booking.setPaymentStatus("PAID");
            booking.setStatus("CONFIRMED");
            booking.setRazorpayPaymentId(request.getRazorpayPaymentId());
            booking.setRazorpayOrderId(request.getRazorpayOrderId());
            
            // Send confirmation emails
            try {
                emailService.sendSevaBookingEmails(booking);
                log.info("Sent confirmation emails for booking: {}", booking.getBookingId());
            } catch (Exception e) {
                log.error("Failed to send confirmation emails for booking: {}", booking.getBookingId(), e);
                // Don't fail the payment verification if email fails
            }
        }
        
        return verifyResponse;
    }

    /**
     * Get payment status for an order
     */
    public PaymentStatusResponse getPaymentStatus(String orderId) {
        return paymentRepository.findByRazorpayOrderId(orderId)
                .map(payment -> PaymentStatusResponse.builder()
                        .orderId(payment.getRazorpayOrderId())
                        .paymentId(payment.getRazorpayPaymentId())
                        .status(payment.getStatus().name())
                        .amount(payment.getAmount())
                        .currency(payment.getCurrency())
                        .createdAt(payment.getCreatedAt() != null ? payment.getCreatedAt().toString() : null)
                        .build())
                .orElse(PaymentStatusResponse.builder()
                        .orderId(orderId)
                        .status("NOT_FOUND")
                        .build());
    }

    /**
     * Process refund for a payment
     */
    @Transactional
    public Map<String, String> requestRefund(String paymentId, String reason) {
        Map<String, String> response = new HashMap<>();
        
        try {
            if (razorpayClient != null) {
                // Use real Razorpay API for refund
                JSONObject refundRequest = new JSONObject();
                if (reason != null) {
                    JSONObject notes = new JSONObject();
                    notes.put("reason", reason);
                    refundRequest.put("notes", notes);
                }
                
                com.razorpay.Refund refund = razorpayClient.payments.refund(paymentId, refundRequest);
                String refundId = refund.get("id");
                
                // Update payment status
                paymentRepository.findByRazorpayPaymentId(paymentId)
                        .ifPresent(payment -> {
                            payment.setStatus(Payment.PaymentStatus.REFUNDED);
                            paymentRepository.save(payment);
                        });
                
                response.put("success", "true");
                response.put("refundId", refundId);
                response.put("paymentId", paymentId);
                response.put("status", "processed");
                response.put("message", "Refund processed successfully");
                
                log.info("Refund processed for payment {}: {}", paymentId, refundId);
            } else {
                // Mock mode
                String refundId = "rfnd_" + System.currentTimeMillis();
                
                response.put("success", "true");
                response.put("refundId", refundId);
                response.put("paymentId", paymentId);
                response.put("status", "processed");
                response.put("message", "Refund processed successfully (mock mode)");
                
                log.info("Mock refund processed for payment {}: {}", paymentId, refundId);
            }
            
        } catch (RazorpayException e) {
            log.error("Error processing refund for payment {}: {}", paymentId, e.getMessage());
            response.put("success", "false");
            response.put("message", "Error processing refund: " + e.getMessage());
        } catch (Exception e) {
            log.error("Error processing refund for payment {}: {}", paymentId, e.getMessage());
            response.put("success", "false");
            response.put("message", "Error processing refund: " + e.getMessage());
        }
        
        return response;
    }

    /**
     * Verify Razorpay signature using HMAC SHA256
     */
    private boolean verifySignature(String orderId, String paymentId, String signature) {
        try {
            if (razorpayKeySecret == null || razorpayKeySecret.isEmpty()) {
                // For development, accept any signature
                log.warn("Razorpay key secret not configured, accepting signature");
                return true;
            }
            
            String payload = orderId + "|" + paymentId;
            
            Mac mac = Mac.getInstance("HmacSHA256");
            SecretKeySpec secretKey = new SecretKeySpec(razorpayKeySecret.getBytes(), "HmacSHA256");
            mac.init(secretKey);
            
            byte[] hash = mac.doFinal(payload.getBytes());
            String generatedSignature = bytesToHex(hash);
            
            return generatedSignature.equals(signature);
            
        } catch (Exception e) {
            log.error("Error verifying signature: {}", e.getMessage());
            return false;
        }
    }

    private String bytesToHex(byte[] bytes) {
        StringBuilder hexString = new StringBuilder();
        for (byte b : bytes) {
            String hex = Integer.toHexString(0xff & b);
            if (hex.length() == 1) hexString.append('0');
            hexString.append(hex);
        }
        return hexString.toString();
    }

    /**
     * Get Razorpay Key ID for frontend
     */
    public String getRazorpayKeyId() {
        return razorpayKeyId;
    }
}
