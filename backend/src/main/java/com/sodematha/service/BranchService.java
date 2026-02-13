package com.sodematha.service;

import com.sodematha.controller.admin.AdminBranchController.BranchRequest;
import com.sodematha.entity.Branch;
import com.sodematha.exception.ResourceNotFoundException;
import com.sodematha.repository.BranchRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;

/**
 * Service for Branch operations
 */
@Service
@RequiredArgsConstructor
@Slf4j
@Transactional
public class BranchService {

    private final BranchRepository branchRepository;

    // Public methods
    @Transactional(readOnly = true)
    public List<Branch> getActiveBranches() {
        return branchRepository.findByIsActiveTrueOrderByIsMainDescNameAsc();
    }

    @Transactional(readOnly = true)
    public Page<Branch> getAllBranches(Pageable pageable) {
        return branchRepository.findByIsActiveTrueOrderByIsMainDescNameAsc(pageable);
    }

    @Transactional(readOnly = true)
    public Branch getMainBranch() {
        return branchRepository.findByIsMainTrueAndIsActiveTrue()
                .orElseThrow(() -> new ResourceNotFoundException("Main branch not found"));
    }

    @Transactional(readOnly = true)
    public Branch getBranchById(Long id) {
        return branchRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Branch not found: " + id));
    }

    @Transactional(readOnly = true)
    public List<Branch> findNearbyBranches(BigDecimal lat, BigDecimal lng, double radiusKm) {
        return branchRepository.findNearbyBranches(lat, lng, radiusKm);
    }

    @Transactional(readOnly = true)
    public List<Branch> getNearbyBranches(BigDecimal lat, BigDecimal lng, double radiusKm) {
        return branchRepository.findNearbyBranches(lat, lng, radiusKm);
    }

    @Transactional(readOnly = true)
    public List<Branch> getBranchesByState(String state) {
        return branchRepository.findByStateAndIsActiveTrueOrderByNameAsc(state);
    }

    @Transactional(readOnly = true)
    public List<Branch> searchBranches(String query) {
        return branchRepository.searchByNameOrCity(query);
    }

    // Admin methods
    @Transactional(readOnly = true)
    public Page<Branch> getAllBranchesAdmin(Pageable pageable) {
        return branchRepository.findAll(pageable);
    }

    public Branch createBranch(BranchRequest request) {
        Branch branch = new Branch();
        mapRequestToEntity(request, branch);
        
        // If setting as main, unset previous main
        if (Boolean.TRUE.equals(request.getIsMain())) {
            branchRepository.findByIsMainTrueAndIsActiveTrue()
                    .ifPresent(main -> {
                        main.setIsMain(false);
                        branchRepository.save(main);
                    });
        }
        
        log.info("Creating branch: {}", request.getName());
        return branchRepository.save(branch);
    }

    public Branch updateBranch(Long id, BranchRequest request) {
        Branch branch = getBranchById(id);
        mapRequestToEntity(request, branch);
        
        // Handle main status change
        if (Boolean.TRUE.equals(request.getIsMain()) && !branch.getIsMain()) {
            branchRepository.findByIsMainTrueAndIsActiveTrue()
                    .ifPresent(main -> {
                        if (!main.getId().equals(id)) {
                            main.setIsMain(false);
                            branchRepository.save(main);
                        }
                    });
        }
        
        log.info("Updating branch: {}", id);
        return branchRepository.save(branch);
    }

    public void deleteBranch(Long id) {
        Branch branch = getBranchById(id);
        branchRepository.delete(branch);
        log.info("Deleted branch: {}", id);
    }

    public Branch setMainBranch(Long id) {
        // Unset previous main
        branchRepository.findByIsMainTrueAndIsActiveTrue()
                .ifPresent(main -> {
                    main.setIsMain(false);
                    branchRepository.save(main);
                });
        
        // Set new main
        Branch branch = getBranchById(id);
        branch.setIsMain(true);
        log.info("Set main branch: {}", id);
        return branchRepository.save(branch);
    }

    public Branch toggleActive(Long id) {
        Branch branch = getBranchById(id);
        branch.setIsActive(!branch.getIsActive());
        return branchRepository.save(branch);
    }

    private void mapRequestToEntity(BranchRequest request, Branch branch) {
        if (request.getName() != null) branch.setName(request.getName());
        if (request.getNameKannada() != null) branch.setNameKannada(request.getNameKannada());
        if (request.getAddress() != null) branch.setAddress(request.getAddress());
        if (request.getAddressKannada() != null) branch.setAddressKannada(request.getAddressKannada());
        if (request.getCity() != null) branch.setCity(request.getCity());
        if (request.getState() != null) branch.setState(request.getState());
        if (request.getPincode() != null) branch.setPincode(request.getPincode());
        if (request.getContactPhone() != null) branch.setContactPhone(request.getContactPhone());
        if (request.getContactEmail() != null) branch.setContactEmail(request.getContactEmail());
        if (request.getLatitude() != null) branch.setLatitude(request.getLatitude());
        if (request.getLongitude() != null) branch.setLongitude(request.getLongitude());
        if (request.getTimings() != null) branch.setTimings(request.getTimings());
        if (request.getTimingsKannada() != null) branch.setTimingsKannada(request.getTimingsKannada());
        if (request.getImageUrl() != null) branch.setImageUrl(request.getImageUrl());
        if (request.getDescription() != null) branch.setDescription(request.getDescription());
        if (request.getIsMain() != null) branch.setIsMain(request.getIsMain());
        if (request.getIsActive() != null) branch.setIsActive(request.getIsActive());
    }
}
