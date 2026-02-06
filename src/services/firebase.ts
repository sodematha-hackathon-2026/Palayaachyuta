import auth, { FirebaseAuthTypes } from '@react-native-firebase/auth';
import { GoogleSignin, statusCodes } from '@react-native-google-signin/google-signin';
import { storage } from '@/App';

/**
 * Firebase Authentication Service
 * Handles OTP-based authentication for Indian mobile numbers
 */

// MOCK MODE - Set to true to use dummy OTP for development
const MOCK_AUTH_MODE = false;
const MOCK_OTP = '123456';

// Mock user storage key
const MOCK_USER_KEY = 'mock_authenticated_user';

export class FirebaseAuthService {
  /**
   * Send OTP to the provided phone number
   * @param phoneNumber - 10-digit Indian mobile number (without +91)
   * @returns Promise with confirmation result
   */
  async sendOTP(phoneNumber: string): Promise<FirebaseAuthTypes.ConfirmationResult> {
    try {
      // MOCK MODE: Return a dummy confirmation for development
      if (MOCK_AUTH_MODE) {
        console.log('🔧 MOCK MODE: OTP sent successfully. Use OTP: ' + MOCK_OTP);
        return {
          verificationId: 'mock-verification-id',
          confirm: async (code: string) => {
            if (code === MOCK_OTP) {
              console.log('✅ MOCK MODE: OTP verified successfully');
              
              // Store mock user in MMKV to simulate authentication
              const mockUser = {
                uid: 'mock-user-id',
                phoneNumber: `+91${phoneNumber}`,
                displayName: null,
                email: null,
                photoURL: null,
                providerId: 'phone',
              };
              
              storage.set(MOCK_USER_KEY, JSON.stringify(mockUser));
              storage.set('isLoggedIn', true);
              storage.set('userId', mockUser.uid);
              
              return {
                user: mockUser as any,
              } as FirebaseAuthTypes.UserCredential;
            } else {
              throw new Error('Invalid OTP. Use: ' + MOCK_OTP);
            }
          },
        } as any;
      }
      
      const fullPhoneNumber = `+91${phoneNumber}`;
      
      // For development: Enable phone auth testing
      // Note: In production, ensure Firebase console has proper test numbers configured
      const confirmation = await auth().signInWithPhoneNumber(fullPhoneNumber, true);
      
      return confirmation;
    } catch (error) {
      console.error('Error sending OTP:', error);
      throw new Error('Failed to send OTP. Please try again.');
    }
  }
  
  /**
   * Verify OTP code
   * @param code - 6-digit OTP code
   * @param confirmation - The confirmation object from sendOTP
   * @returns Promise with user credentials
   */
  async verifyOTP(
    code: string,
    confirmation: FirebaseAuthTypes.ConfirmationResult
  ): Promise<FirebaseAuthTypes.UserCredential> {
    try {
      const userCredential = await confirmation.confirm(code);
      if (!userCredential) {
        throw new Error('Failed to verify OTP');
      }
      return userCredential;
    } catch (error) {
      console.error('Error verifying OTP:', error);
      throw new Error('Invalid OTP. Please try again.');
    }
  }
  
  /**
   * Get current authenticated user
   * @returns Current user or null
   */
  getCurrentUser(): FirebaseAuthTypes.User | null {
    // MOCK MODE: Return a mock user if stored
    if (MOCK_AUTH_MODE) {
      const mockUserData = storage.getString(MOCK_USER_KEY);
      if (mockUserData) {
        return JSON.parse(mockUserData) as any;
      }
      return null;
    }
    return auth().currentUser;
  }
  
  /**
   * Sign out the current user
   */
  async signOut(): Promise<void> {
    try {
      if (MOCK_AUTH_MODE) {
        // Clear mock user data
        storage.delete(MOCK_USER_KEY);
        storage.delete('isLoggedIn');
        storage.delete('userId');
        console.log('🔧 MOCK MODE: User signed out');
        return;
      }
      
      await auth().signOut();
    } catch (error) {
      console.error('Error signing out:', error);
      throw new Error('Failed to sign out. Please try again.');
    }
  }
  
  /**
   * Listen to auth state changes
   * @param callback - Function to call when auth state changes
   * @returns Unsubscribe function
   */
  onAuthStateChanged(
    callback: (user: FirebaseAuthTypes.User | null) => void
  ): () => void {
    return auth().onAuthStateChanged(callback);
  }

  /**
   * Sign up with email and password
   * @param email - User's email address
   * @param password - User's password
   * @returns Promise with user credentials
   */
  async signUpWithEmail(email: string, password: string): Promise<FirebaseAuthTypes.UserCredential> {
    try {
      if (MOCK_AUTH_MODE) {
        console.log('🔧 MOCK MODE: Email sign-up successful');
        
        // Store mock user in MMKV to simulate authentication
        const mockUser = {
          uid: 'mock-user-id-email',
          email: email,
          displayName: null,
          phoneNumber: null,
          photoURL: null,
          providerId: 'password',
        };
        
        storage.set(MOCK_USER_KEY, JSON.stringify(mockUser));
        storage.set('isLoggedIn', true);
        storage.set('userId', mockUser.uid);
        
        return {
          user: mockUser as any,
        } as FirebaseAuthTypes.UserCredential;
      }

      const userCredential = await auth().createUserWithEmailAndPassword(email, password);
      return userCredential;
    } catch (error: any) {
      console.error('Error signing up with email:', error);
      if (error.code === 'auth/email-already-in-use') {
        throw new Error('This email is already registered. Please login instead.');
      } else if (error.code === 'auth/invalid-email') {
        throw new Error('Invalid email address.');
      } else if (error.code === 'auth/weak-password') {
        throw new Error('Password is too weak. Use at least 6 characters.');
      }
      throw new Error('Failed to create account. Please try again.');
    }
  }

  /**
   * Sign in with email and password
   * @param email - User's email address
   * @param password - User's password
   * @returns Promise with user credentials
   */
  async signInWithEmail(email: string, password: string): Promise<FirebaseAuthTypes.UserCredential> {
    try {
      if (MOCK_AUTH_MODE) {
        console.log('🔧 MOCK MODE: Email sign-in successful');
        
        // Store mock user in MMKV to simulate authentication
        const mockUser = {
          uid: 'mock-user-id-email',
          email: email,
          displayName: null,
          phoneNumber: null,
          photoURL: null,
          providerId: 'password',
        };
        
        storage.set(MOCK_USER_KEY, JSON.stringify(mockUser));
        storage.set('isLoggedIn', true);
        storage.set('userId', mockUser.uid);
        
        return {
          user: mockUser as any,
        } as FirebaseAuthTypes.UserCredential;
      }

      const userCredential = await auth().signInWithEmailAndPassword(email, password);
      return userCredential;
    } catch (error: any) {
      console.error('Error signing in with email:', error);
      if (error.code === 'auth/user-not-found') {
        throw new Error('No account found with this email.');
      } else if (error.code === 'auth/wrong-password') {
        throw new Error('Incorrect password.');
      } else if (error.code === 'auth/invalid-email') {
        throw new Error('Invalid email address.');
      }
      throw new Error('Failed to sign in. Please try again.');
    }
  }

  /**
   * Sign in with Google
   * @returns Promise with user credentials
   */
  async signInWithGoogle(): Promise<FirebaseAuthTypes.UserCredential> {
    try {
      if (MOCK_AUTH_MODE) {
        console.log('🔧 MOCK MODE: Google sign-in successful');
        
        // Store mock user in MMKV to simulate authentication
        const mockUser = {
          uid: 'mock-user-id-google',
          email: 'user@gmail.com',
          displayName: 'Google User',
          phoneNumber: null,
          photoURL: null,
          providerId: 'google.com',
        };
        
        storage.set(MOCK_USER_KEY, JSON.stringify(mockUser));
        storage.set('isLoggedIn', true);
        storage.set('userId', mockUser.uid);
        
        return {
          user: mockUser as any,
          additionalUserInfo: {
            isNewUser: true,
            profile: {
              email: 'user@gmail.com',
              name: 'Google User',
              given_name: 'Google',
              family_name: 'User',
            },
          },
        } as any;
      }

      // Check if Google Play Services are available (Android)
      await GoogleSignin.hasPlayServices();
      
      // Get the user's ID token
      const { data } = await GoogleSignin.signIn();
      
      if (!data?.idToken) {
        throw new Error('Google sign-in failed: No ID token received.');
      }
      
      // Create a Google credential with the token
      const googleCredential = auth.GoogleAuthProvider.credential(data.idToken);
      
      // Sign-in the user with the credential
      const userCredential = await auth().signInWithCredential(googleCredential);
      return userCredential;
    } catch (error: any) {
      console.error('Error signing in with Google:', error);
      if (error.code === statusCodes.SIGN_IN_CANCELLED) {
        throw new Error('Google sign-in was cancelled.');
      } else if (error.code === statusCodes.IN_PROGRESS) {
        throw new Error('Google sign-in already in progress.');
      } else if (error.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) {
        throw new Error('Google Play Services not available.');
      }
      throw new Error('Failed to sign in with Google. Please try again.');
    }
  }
}

// Export singleton instance
export const firebaseAuth = new FirebaseAuthService();
