package com.sodematha.service;

import com.sodematha.entity.AdminUser;
import com.sodematha.repository.AdminUserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Collections;
import java.util.List;
import java.util.Optional;

/**
 * Admin user management service
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class AdminUserService {

    private final AdminUserRepository adminUserRepository;

    /**
     * Get user roles from database
     * Returns empty list if user is not an admin
     */
    public List<String> getUserRoles(String firebaseUid) {
        Optional<AdminUser> adminUser = adminUserRepository.findByFirebaseUid(firebaseUid);
        
        if (adminUser.isEmpty() || !adminUser.get().getIsActive()) {
            log.debug("User {} is not an admin or is inactive", firebaseUid);
            return Collections.emptyList();
        }
        
        return Collections.singletonList(adminUser.get().getRole().name());
    }

    /**
     * Check if user is an admin
     */
    public boolean isAdmin(String firebaseUid) {
        return adminUserRepository.findByFirebaseUid(firebaseUid)
                .map(AdminUser::getIsActive)
                .orElse(false);
    }

    /**
     * Create new admin user
     */
    @Transactional
    public AdminUser createAdmin(String firebaseUid, String email, String name, 
                                 AdminUser.AdminRole role) {
        if (adminUserRepository.existsByFirebaseUid(firebaseUid)) {
            throw new IllegalArgumentException("Admin user already exists: " + firebaseUid);
        }
        
        AdminUser adminUser = AdminUser.builder()
                .firebaseUid(firebaseUid)
                .email(email)
                .name(name)
                .role(role)
                .isActive(true)
                .build();
        
        AdminUser saved = adminUserRepository.save(adminUser);
        log.info("Created admin user: {} with role: {}", email, role);
        return saved;
    }

    /**
     * Update admin role
     */
    @Transactional
    public AdminUser updateAdminRole(String firebaseUid, AdminUser.AdminRole newRole) {
        AdminUser adminUser = adminUserRepository.findByFirebaseUid(firebaseUid)
                .orElseThrow(() -> new IllegalArgumentException("Admin user not found: " + firebaseUid));
        
        adminUser.setRole(newRole);
        AdminUser updated = adminUserRepository.save(adminUser);
        log.info("Updated admin user {} role to: {}", firebaseUid, newRole);
        return updated;
    }

    /**
     * Deactivate admin user
     */
    @Transactional
    public void deactivateAdmin(String firebaseUid) {
        AdminUser adminUser = adminUserRepository.findByFirebaseUid(firebaseUid)
                .orElseThrow(() -> new IllegalArgumentException("Admin user not found: " + firebaseUid));
        
        adminUser.setIsActive(false);
        adminUserRepository.save(adminUser);
        log.info("Deactivated admin user: {}", firebaseUid);
    }

    /**
     * Get all admin users
     */
    public List<AdminUser> getAllAdmins() {
        return adminUserRepository.findAll();
    }
}
