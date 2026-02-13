package com.sodematha.security;

import com.sodematha.service.AdminUserService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.authentication.AuthenticationProvider;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.stream.Collectors;

/**
 * Firebase Authentication Provider
 * Validates Firebase tokens and assigns roles from database
 */
@Slf4j
@Component
@RequiredArgsConstructor
public class FirebaseAuthenticationProvider implements AuthenticationProvider {

    private final AdminUserService adminUserService;

    @Override
    public Authentication authenticate(Authentication authentication) throws AuthenticationException {
        if (!(authentication instanceof FirebaseAuthenticationToken)) {
            return null;
        }

        FirebaseAuthenticationToken firebaseAuth = (FirebaseAuthenticationToken) authentication;
        String uid = firebaseAuth.getUid();
        
        // Fetch user roles from database
        List<String> roles = adminUserService.getUserRoles(uid);
        
        List<GrantedAuthority> authorities = roles.stream()
                .map(role -> new SimpleGrantedAuthority("ROLE_" + role))
                .collect(Collectors.toList());
        
        log.debug("User {} has roles: {}", uid, roles);
        
        return new FirebaseAuthenticationToken(
            firebaseAuth.getUid(),
            firebaseAuth.getEmail(),
            firebaseAuth.getFirebaseToken(),
            authorities
        );
    }

    @Override
    public boolean supports(Class<?> authentication) {
        return FirebaseAuthenticationToken.class.isAssignableFrom(authentication);
    }
}
