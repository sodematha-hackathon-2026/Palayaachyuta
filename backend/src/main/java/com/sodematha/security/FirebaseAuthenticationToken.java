package com.sodematha.security;

import com.google.firebase.auth.FirebaseToken;
import lombok.Getter;
import org.springframework.security.authentication.AbstractAuthenticationToken;
import org.springframework.security.core.GrantedAuthority;

import java.util.Collection;

/**
 * Custom Authentication Token for Firebase users
 */
@Getter
public class FirebaseAuthenticationToken extends AbstractAuthenticationToken {

    private final String uid;
    private final String email;
    private final FirebaseToken firebaseToken;

    public FirebaseAuthenticationToken(String uid, String email, FirebaseToken firebaseToken) {
        super(null);
        this.uid = uid;
        this.email = email;
        this.firebaseToken = firebaseToken;
        setAuthenticated(false);
    }

    public FirebaseAuthenticationToken(String uid, String email, FirebaseToken firebaseToken,
                                      Collection<? extends GrantedAuthority> authorities) {
        super(authorities);
        this.uid = uid;
        this.email = email;
        this.firebaseToken = firebaseToken;
        setAuthenticated(true);
    }

    @Override
    public Object getCredentials() {
        return firebaseToken;
    }

    @Override
    public Object getPrincipal() {
        return uid;
    }
}
