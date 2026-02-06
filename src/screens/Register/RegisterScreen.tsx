import type { RootScreenProps } from '@/navigation/types';

import { useRef, useState } from 'react';
import {
  Dimensions,
  Image,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import Animated, {
  FadeIn,
  FadeInDown,
  FadeInUp,
  SlideInDown,
} from 'react-native-reanimated';
import { FirebaseAuthTypes } from '@react-native-firebase/auth';
import { GoogleSignin } from '@react-native-google-signin/google-signin';

import { Paths } from '@/navigation/paths';
import { firebaseAuth } from '@/services/firebase';
import { userService } from '@/services/userService';

const { height: SCREEN_HEIGHT, width: SCREEN_WIDTH } = Dimensions.get('window');

// Divine color palette - matching splash screen
const COLORS = {
  background: '#FFF8F0',
  cream: '#FFF9E8',
  creamDark: '#F5EFE0',
  gold: '#C9A227',
  goldDark: '#B8920F',
  maroon: '#800020',
  maroonDark: '#6B001A',
  brown: '#6B5344',
  brownDark: '#4A3728',
  brownDeep: '#3A2920',
  gray: '#9E9E9E',
  grayLight: '#E0E0E0',
  white: '#FFFFFF',
  error: '#C13333',
  google: '#4285F4',
  pixelDot: 'rgba(201, 162, 39, 0.08)',
};

// Configure Google Sign-In
GoogleSignin.configure({
  webClientId: '305370476744-gi62k2ie0e0cb7pargpldvomn414js05.apps.googleusercontent.com', // Web client ID from Firebase
  offlineAccess: true,
});

// Pixelated background
function PixelatedBackground() {
  const pixels = [];
  const pixelSize = 2.5;
  const spacing = 18;
  
  for (let x = 0; x < SCREEN_WIDTH / spacing; x++) {
    for (let y = 0; y < SCREEN_HEIGHT / spacing; y++) {
      pixels.push(
        <View
          key={`pixel-${x}-${y}`}
          style={[
            styles.pixel,
            {
              left: x * spacing,
              top: y * spacing,
              width: pixelSize,
              height: pixelSize,
              opacity: Math.random() * 0.25 + 0.05,
            },
          ]}
        />
      );
    }
  }
  
  return <View style={styles.pixelContainer}>{pixels}</View>;
}

interface OTPInputProps {
  readonly value: string;
  readonly onChange: (value: string) => void;
  readonly onComplete: (otp: string) => void;
}

// OTP Input Component - Divine styling
function OTPInput({ value, onChange, onComplete }: OTPInputProps) {
  const inputRefs = useRef<Array<TextInput | null>>([]);
  const [focusedIndex, setFocusedIndex] = useState(-1);
  
  const handleChange = (text: string, index: number) => {
    const newValue = value.split('');
    newValue[index] = text;
    const newOtp = newValue.join('');
    onChange(newOtp);
    
    if (text && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
    
    if (newOtp.length === 6) {
      onComplete(newOtp);
    }
  };
  
  const handleKeyPress = (e: { nativeEvent: { key: string } }, index: number) => {
    if (e.nativeEvent.key === 'Backspace' && !value[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  return (
    <View style={styles.otpContainer}>
      {[0, 1, 2, 3, 4, 5].map((index) => (
        <Animated.View
          key={index}
          entering={FadeInUp.delay(100 * index).springify()}
          style={[
            styles.otpBox,
            focusedIndex === index && styles.otpBoxFocused,
            value[index] && styles.otpBoxFilled,
          ]}
        >
          <TextInput
            ref={(ref) => {
              inputRefs.current[index] = ref;
            }}
            style={styles.otpInput}
            keyboardType="number-pad"
            maxLength={1}
            value={value[index] || ''}
            onChangeText={(text) => handleChange(text, index)}
            onKeyPress={(e) => handleKeyPress(e, index)}
            onFocus={() => setFocusedIndex(index)}
            onBlur={() => setFocusedIndex(-1)}
            selectionColor={COLORS.gold}
          />
        </Animated.View>
      ))}
    </View>
  );
}

// Privacy Policy Modal
interface PolicyModalProps {
  readonly visible: boolean;
  readonly onClose: () => void;
  readonly type: 'privacy' | 'terms';
}

function PolicyModal({ visible, onClose, type }: PolicyModalProps) {
  const title = type === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions';
  const content = type === 'privacy' 
    ? `Your privacy is important to us. This Privacy Policy explains how we collect, use, and protect your personal information when you use our mobile application.

Information We Collect:
• Mobile phone number for authentication
• Name and email for personalization
• Device information for security purposes
• Usage data to improve our services

How We Use Your Information:
• To authenticate and verify your identity
• To provide and maintain our services
• To communicate with you about updates and features

Data Security:
We implement appropriate security measures to protect your personal information from unauthorized access, alteration, or disclosure.

Your Rights:
You have the right to access, update, or delete your personal information at any time.

Contact Us:
If you have any questions about this Privacy Policy, please contact us at privacy@sodemutt.org`
    : `Welcome to our application. By using this app, you agree to these Terms & Conditions.

Acceptance of Terms:
By accessing and using this application, you accept and agree to be bound by the terms and conditions of this agreement.

User Responsibilities:
• Provide accurate and complete information during registration
• Maintain the confidentiality of your account
• Use the application only for lawful purposes

Service Usage:
• This app is for devotional and spiritual purposes
• Users must respect the sacred nature of the content
• Misuse of the application may result in account termination

Modifications:
We reserve the right to modify these terms at any time. Continued use of the app constitutes acceptance of modified terms.

Limitation of Liability:
The application is provided "as is" without warranties of any kind.

Contact:
For questions about these Terms, contact us at support@sodemutt.org`;

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <Animated.View 
          entering={SlideInDown.springify()}
          style={styles.modalContent}
        >
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>{title}</Text>
            <TouchableOpacity onPress={onClose} style={styles.modalClose}>
              <Text style={styles.modalCloseText}>✕</Text>
            </TouchableOpacity>
          </View>
          
          <ScrollView 
            style={styles.modalBody}
            showsVerticalScrollIndicator={false}
          >
            <Text style={styles.modalText}>{content}</Text>
          </ScrollView>
          
          <TouchableOpacity style={styles.modalButton} onPress={onClose}>
            <Text style={styles.modalButtonText}>I Understand</Text>
          </TouchableOpacity>
        </Animated.View>
      </View>
    </Modal>
  );
}

type RegistrationStep = 'register' | 'otp' | 'complete';
type AuthMethod = 'email' | 'phone' | 'google';

function RegisterScreen({ navigation }: Readonly<RootScreenProps<Paths.Register>>) {
  // Form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState('');
  
  // UI state
  const [authMethod, setAuthMethod] = useState<AuthMethod>('email');
  const [step, setStep] = useState<RegistrationStep>('register');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [showPolicyModal, setShowPolicyModal] = useState(false);
  const [policyType, setPolicyType] = useState<'privacy' | 'terms'>('privacy');
  const [confirmation, setConfirmation] = useState<FirebaseAuthTypes.ConfirmationResult | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  
  const handleOpenPolicy = (type: 'privacy' | 'terms') => {
    setPolicyType(type);
    setShowPolicyModal(true);
  };

  // Google Sign-In (full authentication, not just auto-fill)
  const handleGoogleSignIn = async () => {
    try {
      setIsLoading(true);
      setError('');
      
      // Sign in with Google
      const userCredential = await firebaseAuth.signInWithGoogle();
      
      // Extract user info from Google
      if (userCredential.user) {
        const googleUser = userCredential.user;
        const additionalInfo = (userCredential as any).additionalUserInfo;
        
        // Get name from Google profile
        const displayName = googleUser.displayName || 
                          additionalInfo?.profile?.name || 
                          additionalInfo?.profile?.given_name || 
                          'User';
        
        // Create/update user profile in Firestore
        await userService.createOrUpdateUserProfile(
          googleUser.uid,
          googleUser.phoneNumber || '',
          {
            name: displayName,
            email: googleUser.email || '',
          }
        );
        
        console.log('✅ Google sign-in successful');
      }
      
      // Successfully authenticated - AuthContext will detect the state change
      setIsLoading(false);
    } catch (err: any) {
      setIsLoading(false);
      setError(err instanceof Error ? err.message : 'Google sign-in failed');
    }
  };

  // Validate form based on auth method
  const validateForm = (): boolean => {
    if (!name.trim()) {
      setError('Please enter your name');
      return false;
    }
    if (name.trim().length < 2) {
      setError('Name must be at least 2 characters');
      return false;
    }
    
    if (authMethod === 'email') {
      if (!email || !email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
        setError('Please enter a valid email address');
        return false;
      }
      if (!password || password.length < 6) {
        setError('Password must be at least 6 characters');
        return false;
      }
    } else if (authMethod === 'phone') {
      if (phoneNumber.length !== 10) {
        setError('Please enter a valid 10-digit mobile number');
        return false;
      }
    }
    
    if (!acceptedTerms) {
      setError('Please accept Terms & Conditions and Privacy Policy');
      return false;
    }
    return true;
  };
  
  // Handle email/password registration
  const handleEmailPasswordSignUp = async () => {
    if (!validateForm()) return;
    
    setError('');
    setIsLoading(true);
    
    try {
      const userCredential = await firebaseAuth.signUpWithEmail(email, password);
      
      // Create user profile in Firestore
      if (userCredential.user) {
        await userService.createOrUpdateUserProfile(
          userCredential.user.uid,
          '',
          {
            name: name.trim(),
            email: email.trim(),
          }
        );
      }
      
      // Successfully authenticated - AuthContext will detect the state change
      setIsLoading(false);
    } catch (err) {
      setIsLoading(false);
      setError(err instanceof Error ? err.message : 'Failed to create account');
    }
  };
  
  const handleSendOTP = async () => {
    if (!validateForm()) return;
    
    setError('');
    setIsLoading(true);
    
    try {
      const confirmResult = await firebaseAuth.sendOTP(phoneNumber);
      setConfirmation(confirmResult);
      setStep('otp');
      setIsLoading(false);
    } catch (err) {
      setIsLoading(false);
      setError(err instanceof Error ? err.message : 'Failed to send OTP');
    }
  };
  
  const handleVerifyOTP = async (otpValue: string) => {
    if (otpValue.length !== 6 || !confirmation) return;
    
    setIsLoading(true);
    
    try {
      const userCredential = await firebaseAuth.verifyOTP(otpValue, confirmation);
      
      // Create/update user profile with collected details
      if (userCredential.user) {
        await userService.createOrUpdateUserProfile(
          userCredential.user.uid,
          phoneNumber,
          {
            name: name.trim(),
            email: email.trim() || undefined,
          }
        );
      }
      
      // Successfully authenticated - AuthContext will detect the state change
      setIsLoading(false);
    } catch (err) {
      setIsLoading(false);
      setError(err instanceof Error ? err.message : 'Invalid OTP');
      setOtp('');
    }
  };
  
  const handleResendOTP = async () => {
    setOtp('');
    setError('');
    setIsLoading(true);
    
    try {
      const confirmResult = await firebaseAuth.sendOTP(phoneNumber);
      setConfirmation(confirmResult);
      setIsLoading(false);
    } catch (err) {
      setIsLoading(false);
      setError(err instanceof Error ? err.message : 'Failed to resend OTP');
    }
  };

  const goToLogin = () => {
    navigation.navigate(Paths.Login);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <PixelatedBackground />
      
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Divine Header */}
        <Animated.View 
          style={styles.header}
          entering={FadeInDown.duration(800).springify()}
        >
          <Image
            source={require('../../../assets/logo.png')}
            style={styles.logo}
            resizeMode="contain"
          />
          <Text style={styles.appName}>वदिराज गुरुं वन्दे</Text>
          <Text style={styles.appSubtitle}>हयग्रीव पदाश्रयम्</Text>
        </Animated.View>

        {/* Main Content Card */}
        <Animated.View 
          style={styles.card}
          entering={FadeInUp.delay(300).duration(600)}
        >
          {step === 'otp' ? (
            // OTP Verification Screen
            <View style={styles.section}>
              <View style={styles.titleSection}>
                <Text style={styles.titleMain}>Verification</Text>
                <Text style={styles.titleAccent}>कृपया ओटीपी दर्ज करें</Text>
              </View>
              
              <Text style={styles.subtitle}>
                Enter the 6-digit code sent to{'\n'}
                <Text style={styles.phoneHighlight}>+91 {phoneNumber}</Text>
              </Text>

              <OTPInput
                value={otp}
                onChange={setOtp}
                onComplete={handleVerifyOTP}
              />

              <View style={styles.resendContainer}>
                <Text style={styles.resendText}>Didn't receive code? </Text>
                <TouchableOpacity onPress={handleResendOTP}>
                  <Text style={styles.resendLink}>Resend OTP</Text>
                </TouchableOpacity>
              </View>

              {error ? (
                <Animated.Text entering={FadeIn} style={styles.errorText}>
                  {error}
                </Animated.Text>
              ) : null}

              <TouchableOpacity
                style={[
                  styles.button,
                  (otp.length !== 6 || isLoading) && styles.buttonDisabled
                ]}
                onPress={() => handleVerifyOTP(otp)}
                disabled={otp.length !== 6 || isLoading}
                activeOpacity={0.8}
              >
                <Text style={[
                  styles.buttonText,
                  (otp.length !== 6 || isLoading) && styles.buttonTextDisabled
                ]}>
                  {isLoading ? 'Verifying...' : 'Verify & Complete'}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.changeNumber}
                onPress={() => {
                  setStep('register');
                  setOtp('');
                }}
              >
                <Text style={styles.changeNumberText}>← Back to Registration</Text>
              </TouchableOpacity>
            </View>
          ) : (
            // Registration Form
            <View style={styles.section}>
              <View style={styles.titleSection}>
                <Text style={styles.titleMain}>Register</Text>
                <Text style={styles.titleAccent}>नाम पंजीकरण</Text>
              </View>
              
              <Text style={styles.subtitle}>
                Create your account to begin your spiritual journey
              </Text>

              {/* Auth Method Selector */}
              <View style={styles.authMethodContainer}>
                <TouchableOpacity
                  style={[styles.authMethodTab, authMethod === 'email' && styles.authMethodTabActive]}
                  onPress={() => setAuthMethod('email')}
                >
                  <Text style={[styles.authMethodText, authMethod === 'email' && styles.authMethodTextActive]}>
                    Email
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.authMethodTab, authMethod === 'phone' && styles.authMethodTabActive]}
                  onPress={() => setAuthMethod('phone')}
                >
                  <Text style={[styles.authMethodText, authMethod === 'phone' && styles.authMethodTextActive]}>
                    Phone
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.authMethodTab, authMethod === 'google' && styles.authMethodTabActive]}
                  onPress={() => setAuthMethod('google')}
                >
                  <Text style={[styles.authMethodText, authMethod === 'google' && styles.authMethodTextActive]}>
                    Google
                  </Text>
                </TouchableOpacity>
              </View>

              {authMethod === 'google' ? (
                // Google Sign-In Section
                <>
                  <View style={styles.googleSignInContainer}>
                    <Text style={styles.googleInfoText}>
                      Sign up instantly with your Google account
                    </Text>
                    
                    <TouchableOpacity
                      style={styles.googleButton}
                      onPress={handleGoogleSignIn}
                      disabled={isLoading || !acceptedTerms}
                      activeOpacity={0.8}
                    >
                      <View style={styles.googleIconContainer}>
                        <Text style={styles.googleIcon}>G</Text>
                      </View>
                      <Text style={styles.googleButtonText}>
                        {isLoading ? 'Signing in...' : 'Continue with Google'}
                      </Text>
                    </TouchableOpacity>
                  </View>
                </>
              ) : (
                // Email/Password or Phone Form
                <>
                  {/* Name Input */}
                  <View style={styles.inputContainer}>
                    <Text style={styles.inputLabel}>Full Name *</Text>
                    <TextInput
                      style={styles.textInput}
                      placeholder="Enter your name"
                      placeholderTextColor={COLORS.gray}
                      value={name}
                      onChangeText={(text) => {
                        setName(text);
                        setError('');
                      }}
                      selectionColor={COLORS.gold}
                      autoCapitalize="words"
                    />
                  </View>

                  {authMethod === 'email' ? (
                    <>
                      {/* Email Input */}
                      <View style={styles.inputContainer}>
                        <Text style={styles.inputLabel}>Email *</Text>
                        <TextInput
                          style={styles.textInput}
                          placeholder="Enter your email"
                          placeholderTextColor={COLORS.gray}
                          keyboardType="email-address"
                          value={email}
                          onChangeText={(text) => {
                            setEmail(text.toLowerCase());
                            setError('');
                          }}
                          selectionColor={COLORS.gold}
                          autoCapitalize="none"
                        />
                      </View>

                      {/* Password Input */}
                      <View style={styles.inputContainer}>
                        <Text style={styles.inputLabel}>Password *</Text>
                        <View style={styles.passwordContainer}>
                          <TextInput
                            style={styles.passwordInput}
                            placeholder="At least 6 characters"
                            placeholderTextColor={COLORS.gray}
                            secureTextEntry={!showPassword}
                            value={password}
                            onChangeText={(text) => {
                              setPassword(text);
                              setError('');
                            }}
                            selectionColor={COLORS.gold}
                            autoCapitalize="none"
                          />
                          <TouchableOpacity
                            style={styles.showPasswordButton}
                            onPress={() => setShowPassword(!showPassword)}
                          >
                            <Text style={styles.showPasswordText}>
                              {showPassword ? '🙈' : '👁️'}
                            </Text>
                          </TouchableOpacity>
                        </View>
                      </View>
                    </>
                  ) : (
                    // Phone Input for Phone method
                    <View style={styles.inputContainer}>
                      <Text style={styles.inputLabel}>Mobile Number *</Text>
                      <View style={styles.phoneInputContainer}>
                        <View style={styles.countryCode}>
                          <Text style={styles.countryCodeText}>+91</Text>
                        </View>
                        <TextInput
                          style={styles.phoneInput}
                          placeholder="10-digit mobile number"
                          placeholderTextColor={COLORS.gray}
                          keyboardType="phone-pad"
                          maxLength={10}
                          value={phoneNumber}
                          onChangeText={(text) => {
                            setPhoneNumber(text.replaceAll(/\D/g, ''));
                            setError('');
                          }}
                          selectionColor={COLORS.gold}
                        />
                      </View>
                    </View>
                  )}
                </>
              )}

              {error ? (
                <Animated.Text entering={FadeIn} style={styles.errorText}>
                  {error}
                </Animated.Text>
              ) : null}

              {/* Terms & Conditions Checkbox */}
              <Pressable
                style={styles.termsContainer}
                onPress={() => setAcceptedTerms(!acceptedTerms)}
              >
                <View style={[
                  styles.checkbox,
                  acceptedTerms && styles.checkboxChecked
                ]}>
                  {acceptedTerms && <Text style={styles.checkmark}>✓</Text>}
                </View>
                <Text style={styles.termsText}>
                  I agree to the{' '}
                  <Text 
                    style={styles.link}
                    onPress={(e) => {
                      e.stopPropagation();
                      handleOpenPolicy('terms');
                    }}
                  >
                    Terms & Conditions
                  </Text>
                  {' '}and{' '}
                  <Text 
                    style={styles.link}
                    onPress={(e) => {
                      e.stopPropagation();
                      handleOpenPolicy('privacy');
                    }}
                  >
                    Privacy Policy
                  </Text>
                </Text>
              </Pressable>

              {/* Register Button - Only show for Email and Phone methods */}
              {authMethod !== 'google' && (
                <TouchableOpacity
                  style={[
                    styles.button,
                    (!name || !acceptedTerms || isLoading || 
                     (authMethod === 'email' && (!email || !password)) ||
                     (authMethod === 'phone' && !phoneNumber)) && styles.buttonDisabled
                  ]}
                  onPress={authMethod === 'email' ? handleEmailPasswordSignUp : handleSendOTP}
                  disabled={!name || !acceptedTerms || isLoading || 
                           (authMethod === 'email' && (!email || !password)) ||
                           (authMethod === 'phone' && !phoneNumber)}
                  activeOpacity={0.8}
                >
                  <Text style={[
                    styles.buttonText,
                    (!name || !acceptedTerms || isLoading || 
                     (authMethod === 'email' && (!email || !password)) ||
                     (authMethod === 'phone' && !phoneNumber)) && styles.buttonTextDisabled
                  ]}>
                    {isLoading 
                      ? (authMethod === 'email' ? 'Creating Account...' : 'Sending OTP...') 
                      : (authMethod === 'email' ? 'Create Account' : 'Continue with OTP')}
                  </Text>
                </TouchableOpacity>
              )}

              {/* Already have account */}
              <View style={styles.loginContainer}>
                <Text style={styles.loginText}>Already have an account? </Text>
                <TouchableOpacity onPress={goToLogin}>
                  <Text style={styles.loginLink}>Login</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        </Animated.View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            श्री वदिराज गुरु पादुकाभ्यां नमः
          </Text>
        </View>
      </ScrollView>
      
      {/* Policy Modal */}
      <PolicyModal
        visible={showPolicyModal}
        onClose={() => setShowPolicyModal(false)}
        type={policyType}
      />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  pixelContainer: {
    ...StyleSheet.absoluteFillObject,
  },
  pixel: {
    position: 'absolute',
    backgroundColor: COLORS.pixelDot,
    borderRadius: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 20,
  },
  header: {
    alignItems: 'center',
    paddingTop: SCREEN_HEIGHT * 0.05,
    paddingBottom: 24,
  },
  logo: {
    width: 70,
    height: 70,
    marginBottom: 12,
  },
  appName: {
    fontSize: 22,
    fontWeight: '500',
    color: COLORS.brownDeep,
    marginTop: 8,
    letterSpacing: 1,
    fontFamily: Platform.OS === 'ios' ? 'Kohinoor Devanagari' : 'Noto Sans Devanagari',
  },
  appSubtitle: {
    fontSize: 16,
    fontWeight: '400',
    color: COLORS.maroon,
    marginTop: 2,
    letterSpacing: 0.8,
    fontFamily: Platform.OS === 'ios' ? 'Kohinoor Devanagari' : 'Noto Sans Devanagari',
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 28,
    padding: 24,
    marginBottom: 20,
    shadowColor: COLORS.brownDark,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 24,
    elevation: 8,
  },
  section: {
    width: '100%',
  },
  titleSection: {
    alignItems: 'center',
    marginBottom: 16,
  },
  titleMain: {
    fontSize: 32,
    fontWeight: '600',
    color: COLORS.brownDeep,
    letterSpacing: -0.5,
  },
  titleAccent: {
    fontSize: 18,
    fontWeight: '400',
    color: COLORS.gold,
    marginTop: 4,
    fontFamily: Platform.OS === 'ios' ? 'Kohinoor Devanagari' : 'Noto Sans Devanagari',
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.brown,
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 20,
  },
  phoneHighlight: {
    color: COLORS.brownDark,
    fontWeight: '700',
    letterSpacing: 1,
  },
  // Auth Method Selector
  authMethodContainer: {
    flexDirection: 'row',
    backgroundColor: COLORS.cream,
    borderRadius: 12,
    padding: 4,
    marginBottom: 20,
  },
  authMethodTab: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
  },
  authMethodTabActive: {
    backgroundColor: COLORS.white,
    shadowColor: COLORS.brownDark,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  authMethodText: {
    fontSize: 14,
    fontWeight: '500',
    color: COLORS.gray,
  },
  authMethodTextActive: {
    color: COLORS.maroon,
    fontWeight: '700',
  },
  // Google Sign-In Section
  googleSignInContainer: {
    paddingVertical: 20,
  },
  googleInfoText: {
    fontSize: 14,
    color: COLORS.brown,
    textAlign: 'center',
    marginBottom: 16,
    lineHeight: 20,
  },
  // Google Button
  googleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.white,
    borderWidth: 1.5,
    borderColor: COLORS.grayLight,
    borderRadius: 14,
    paddingVertical: 14,
    marginBottom: 16,
  },
  googleIconContainer: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: COLORS.google,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  googleIcon: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: '700',
  },
  googleButtonText: {
    color: COLORS.brownDark,
    fontSize: 15,
    fontWeight: '600',
  },
  // Password Input
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.cream,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.grayLight,
  },
  passwordInput: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 15,
    color: COLORS.brownDeep,
  },
  showPasswordButton: {
    paddingHorizontal: 12,
    paddingVertical: 14,
  },
  showPasswordText: {
    fontSize: 18,
  },
  // Divider
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: COLORS.grayLight,
  },
  dividerText: {
    marginHorizontal: 12,
    color: COLORS.gray,
    fontSize: 12,
  },
  // Form inputs
  inputContainer: {
    marginBottom: 14,
  },
  inputLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.brownDark,
    marginBottom: 6,
    marginLeft: 4,
  },
  textInput: {
    backgroundColor: COLORS.cream,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 12,
    fontSize: 15,
    color: COLORS.brownDeep,
    borderWidth: 1,
    borderColor: COLORS.grayLight,
  },
  phoneInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  countryCode: {
    backgroundColor: COLORS.creamDark,
    paddingHorizontal: 14,
    paddingVertical: 14,
    borderRadius: 12,
    marginRight: 10,
    borderWidth: 1,
    borderColor: COLORS.grayLight,
  },
  countryCodeText: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.brownDark,
  },
  phoneInput: {
    flex: 1,
    backgroundColor: COLORS.cream,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 12,
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.brownDeep,
    letterSpacing: 1,
    borderWidth: 1,
    borderColor: COLORS.grayLight,
  },
  errorText: {
    color: COLORS.error,
    fontSize: 13,
    marginBottom: 12,
    textAlign: 'center',
    fontWeight: '500',
  },
  termsContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 20,
    paddingHorizontal: 4,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: COLORS.gray,
    marginRight: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 2,
  },
  checkboxChecked: {
    backgroundColor: COLORS.gold,
    borderColor: COLORS.gold,
  },
  checkmark: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: '800',
  },
  termsText: {
    flex: 1,
    fontSize: 12,
    color: COLORS.brown,
    lineHeight: 18,
  },
  link: {
    color: COLORS.maroon,
    fontWeight: '700',
    textDecorationLine: 'underline',
  },
  button: {
    backgroundColor: COLORS.maroon,
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
    shadowColor: COLORS.maroonDark,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 6,
  },
  buttonDisabled: {
    backgroundColor: COLORS.creamDark,
    shadowOpacity: 0,
    elevation: 0,
  },
  buttonText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  buttonTextDisabled: {
    color: COLORS.gray,
  },
  // OTP styles
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
    paddingHorizontal: 4,
  },
  otpBox: {
    width: 48,
    height: 56,
    borderRadius: 12,
    backgroundColor: COLORS.cream,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.grayLight,
  },
  otpBoxFocused: {
    borderColor: COLORS.gold,
    backgroundColor: COLORS.white,
    shadowColor: COLORS.gold,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  otpBoxFilled: {
    backgroundColor: COLORS.creamDark,
    borderColor: COLORS.brownDark,
  },
  otpInput: {
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.brownDeep,
    textAlign: 'center',
    width: '100%',
    height: '100%',
  },
  resendContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 16,
  },
  resendText: {
    fontSize: 13,
    color: COLORS.brown,
  },
  resendLink: {
    fontSize: 13,
    color: COLORS.maroon,
    fontWeight: '700',
    textDecorationLine: 'underline',
  },
  changeNumber: {
    marginTop: 16,
    alignItems: 'center',
  },
  changeNumberText: {
    fontSize: 14,
    color: COLORS.brown,
    fontWeight: '500',
  },
  loginContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 16,
  },
  loginText: {
    fontSize: 14,
    color: COLORS.brown,
  },
  loginLink: {
    fontSize: 14,
    color: COLORS.maroon,
    fontWeight: '700',
  },
  footer: {
    paddingVertical: 20,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 13,
    color: COLORS.gold,
    textAlign: 'center',
    fontWeight: '500',
    letterSpacing: 0.5,
    fontFamily: Platform.OS === 'ios' ? 'Kohinoor Devanagari' : 'Noto Sans Devanagari',
  },
  // Modal styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(58, 41, 32, 0.75)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    maxHeight: SCREEN_HEIGHT * 0.85,
    paddingTop: 24,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.grayLight,
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.brownDeep,
  },
  modalClose: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.creamDark,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalCloseText: {
    fontSize: 20,
    color: COLORS.brownDark,
    fontWeight: '600',
  },
  modalBody: {
    paddingHorizontal: 24,
    paddingVertical: 20,
    maxHeight: SCREEN_HEIGHT * 0.6,
  },
  modalText: {
    fontSize: 14,
    lineHeight: 22,
    color: COLORS.brownDark,
  },
  modalButton: {
    backgroundColor: COLORS.maroon,
    marginHorizontal: 24,
    marginBottom: 24,
    marginTop: 12,
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
  },
  modalButtonText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '700',
  },
});

export default RegisterScreen;
