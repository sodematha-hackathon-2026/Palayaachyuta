import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Image,
  Switch,
  Dimensions,
  useColorScheme,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import DateTimePicker from '@react-native-community/datetimepicker';
import { generateReferenceNumber } from '@/data/sevaData';
import { useUserProfile, AutoFillData } from '@/hooks/useUserProfile';
import { bookingService } from '@/services/bookingService';

const SodeLogo = require('../../../assets/logo.png');
const { width: SCREEN_WIDTH } = Dimensions.get('window');

const RoomBookingScreen = ({ navigation }: any) => {
  const colorScheme = useColorScheme();
  const isDarkMode = colorScheme === 'dark';
  
  // Use user profile hook for auto-fill
  const { autoFillData, hasProfileData, updateProfileWithPermission, isLoading: profileLoading } = useUserProfile();
  
  // Store original auto-fill data to detect changes
  const originalDataRef = useRef<AutoFillData | null>(null);
  const hasAutoFilled = useRef(false);
  
  const [loading, setLoading] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showEndDatePicker, setShowEndDatePicker] = useState(false);
  const [consentChecked, setConsentChecked] = useState(false);
  const [isOldAge, setIsOldAge] = useState(false);
  const [step, setStep] = useState(1); // 1 = filters, 2 = booking form

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    checkInDate: new Date(),
    checkOutDate: new Date(Date.now() + 86400000), // Tomorrow
    numberOfPersons: '1',
    purpose: '',
    specialRequirements: '',
  });
  
  // Pre-fill from user profile if logged in (only once)
  useEffect(() => {
    if (!profileLoading && hasProfileData && !hasAutoFilled.current) {
      hasAutoFilled.current = true;
      // Store original data for comparison later
      originalDataRef.current = { ...autoFillData };
      
      // Auto-fill the form with user profile data
      setFormData(prev => ({
        ...prev,
        name: autoFillData.name || prev.name,
        phone: autoFillData.phone || prev.phone,
        email: autoFillData.email || prev.email,
        address: autoFillData.address || prev.address,
        city: autoFillData.city || prev.city,
        state: autoFillData.state || prev.state,
        pincode: autoFillData.pincode || prev.pincode,
      }));
    }
  }, [profileLoading, hasProfileData, autoFillData]);

  const [errors, setErrors] = useState<Record<string, string>>({});

  const updateField = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    else if (!/^[6-9]\d{9}$/.test(formData.phone)) newErrors.phone = 'Invalid phone number';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Invalid email';
    if (!formData.address.trim()) newErrors.address = 'Address is required';
    if (!formData.city.trim()) newErrors.city = 'City is required';
    if (!formData.state.trim()) newErrors.state = 'State is required';
    if (!formData.pincode.trim()) newErrors.pincode = 'Pincode is required';
    else if (!/^\d{6}$/.test(formData.pincode)) newErrors.pincode = 'Invalid pincode';
    if (!formData.purpose.trim()) newErrors.purpose = 'Purpose of visit is required';
    if (!consentChecked) newErrors.consent = 'Please accept the terms';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  };

  const calculateTotalDays = () => {
    const diffTime = formData.checkOutDate.getTime() - formData.checkInDate.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  const handleSubmit = async () => {
    if (!validateForm()) {
      Alert.alert('Validation Error', 'Please fill all required fields correctly');
      return;
    }

    setLoading(true);
    try {
      const referenceNumber = generateReferenceNumber('RB');
      const days = calculateTotalDays();
      
      // Check if user has changed any profile information
      const changedData: Partial<AutoFillData> = {};
      if (originalDataRef.current) {
        if (formData.name !== originalDataRef.current.name) changedData.name = formData.name;
        if (formData.phone !== originalDataRef.current.phone) changedData.phone = formData.phone;
        if (formData.email !== originalDataRef.current.email) changedData.email = formData.email;
        if (formData.address !== originalDataRef.current.address) changedData.address = formData.address;
        if (formData.city !== originalDataRef.current.city) changedData.city = formData.city;
        if (formData.state !== originalDataRef.current.state) changedData.state = formData.state;
        if (formData.pincode !== originalDataRef.current.pincode) changedData.pincode = formData.pincode;
      }
      
      // If profile data changed, ask user if they want to update their profile
      if (Object.keys(changedData).length > 0 && hasProfileData) {
        await updateProfileWithPermission(changedData);
      }
      
      // Submit booking to Firestore - this automatically triggers email to admin
      // Note: Firestore doesn't support undefined values, so we only include specialRequirements if it has a value
      const bookingPayload: Parameters<typeof bookingService.submitRoomBooking>[0] = {
        referenceNumber,
        guestDetails: {
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          address: formData.address,
          city: formData.city,
          state: formData.state,
          pincode: formData.pincode,
        },
        stayDetails: {
          checkInDate: formData.checkInDate,
          checkOutDate: formData.checkOutDate,
          numberOfPersons: formData.numberOfPersons,
          numberOfDays: days,
        },
        purposeOfVisit: formData.purpose,
      };
      
      // Only add specialRequirements if it has a value (Firestore doesn't accept undefined)
      if (formData.specialRequirements && formData.specialRequirements.trim()) {
        bookingPayload.specialRequirements = formData.specialRequirements.trim();
      }
      
      await bookingService.submitRoomBooking(bookingPayload);

      Alert.alert(
        'Booking Request Sent!',
        `Reference: ${referenceNumber}\n\nDuration: ${days} night(s)\nCheck-in: ${formatDate(formData.checkInDate)}\nSenior Citizen: ${isOldAge ? 'Yes' : 'No'}\n\nYour booking request has been sent to the admin.\n\nOur office will contact you shortly to confirm availability.\n\nFor queries:\noffice@sodematha.in\n+91 9483357005`,
        [{ text: 'Done', onPress: () => navigation.goBack() }]
      );
    } catch (error: unknown) {
      console.error('Room booking error:', error);
      Alert.alert('Error', 'Failed to submit booking request. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleClearAll = () => {
    setIsOldAge(false);
    setFormData(prev => ({
      ...prev,
      checkInDate: new Date(),
      checkOutDate: new Date(Date.now() + 86400000),
    }));
  };

  const handleProceedToBooking = () => {
    setStep(2);
  };

  const handleCheckInDateChange = (event: any, selectedDate: Date | undefined) => {
    setShowDatePicker(false);
    if (selectedDate) {
      setFormData(prev => ({ 
        ...prev, 
        checkInDate: selectedDate,
        checkOutDate: selectedDate > prev.checkOutDate ? new Date(selectedDate.getTime() + 86400000) : prev.checkOutDate
      }));
    }
  };

  const handleCheckOutDateChange = (event: any, selectedDate: Date | undefined) => {
    setShowEndDatePicker(false);
    if (selectedDate) {
      setFormData(prev => ({ ...prev, checkOutDate: selectedDate }));
    }
  };

  const renderHeader = () => (
    <View style={styles.header}>
      <TouchableOpacity 
        onPress={() => step === 2 ? setStep(1) : navigation.goBack()} 
        style={styles.closeButton}
      >
        <Icon name={step === 2 ? "arrow-left" : "close"} size={24} color="#4A3728" />
      </TouchableOpacity>
      <Text style={styles.headerTitle}>
        {step === 1 ? 'Room Booking' : 'Booking Details'}
      </Text>
      <Image source={SodeLogo} style={styles.headerLogo} resizeMode="contain" />
    </View>
  );

  const renderOldAgeToggle = () => (
    <View style={styles.toggleContainer}>
      <View style={styles.toggleInfo}>
        <Icon name="account-clock" size={24} color="#D4AF37" />
        <View style={styles.toggleTextContainer}>
          <Text style={styles.toggleLabel}>Senior Citizen (60+)</Text>
          <Text style={styles.toggleLabelKn}>ಹಿರಿಯ ನಾಗರಿಕ</Text>
        </View>
      </View>
      <Switch
        value={isOldAge}
        onValueChange={setIsOldAge}
        trackColor={{ false: '#E8D48A', true: '#D4AF37' }}
        thumbColor={isOldAge ? '#D4AF37' : '#8B7355'}
      />
    </View>
  );

  const renderFiltersStep = () => (
    <>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Vadiraja Icon */}
        <View style={styles.imageContainer}>
          <Image
            source={isDarkMode 
              ? require('../../../assets/vadiraja_icon_dark.png')
              : require('../../../assets/vadiraja_icon.png')
            }
            style={styles.vadirajaImage}
            resizeMode="contain"
          />
        </View>

        {/* Info Card */}
        <View style={styles.infoCard}>
          <Icon name="information" size={24} color="#D4AF37" />
          <View style={styles.infoContent}>
            <Text style={styles.infoTitle}>Room Availability</Text>
            <Text style={styles.infoText}>
              Limited rooms are available at Sode Matha for devotees. Booking is subject to availability and confirmation from the office.
            </Text>
          </View>
        </View>

        {/* Old Age Toggle */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Special Requirement</Text>
          <Text style={styles.sectionSubtitle}>ವಿಶೇಷ ಅವಶ್ಯಕತೆ</Text>
          {renderOldAgeToggle()}
          {isOldAge && (
            <View style={styles.discountBadge}>
              <Icon name="wheelchair-accessibility" size={16} color="#D4AF37" />
              <Text style={styles.discountText}>Priority assistance will be provided</Text>
            </View>
          )}
        </View>

        <View style={styles.divider} />

        {/* Dates Selection */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Select Dates</Text>
          <Text style={styles.sectionSubtitle}>ದಿನಾಂಕಗಳನ್ನು ಆಯ್ಕೆಮಾಡಿ</Text>
          <View style={styles.dateRow}>
            <TouchableOpacity
              style={styles.dateSelector}
              onPress={() => setShowDatePicker(true)}
            >
              <Icon name="calendar-arrow-right" size={22} color="#D4AF37" />
              <View>
                <Text style={styles.dateLabel}>Check-in</Text>
                <Text style={styles.dateValue}>{formatDate(formData.checkInDate)}</Text>
              </View>
            </TouchableOpacity>
            <View style={styles.dateArrow}>
              <Icon name="arrow-right" size={20} color="#8B7355" />
            </View>
            <TouchableOpacity
              style={styles.dateSelector}
              onPress={() => setShowEndDatePicker(true)}
            >
              <Icon name="calendar-arrow-left" size={22} color="#D4AF37" />
              <View>
                <Text style={styles.dateLabel}>Check-out</Text>
                <Text style={styles.dateValue}>{formatDate(formData.checkOutDate)}</Text>
              </View>
            </TouchableOpacity>
          </View>
          <Text style={styles.nightsText}>
            {calculateTotalDays()} night(s)
          </Text>
        </View>

        {showDatePicker && (
          <DateTimePicker
            value={formData.checkInDate}
            mode="date"
            minimumDate={new Date()}
            onChange={handleCheckInDateChange}
          />
        )}

        {showEndDatePicker && (
          <DateTimePicker
            value={formData.checkOutDate}
            mode="date"
            minimumDate={new Date(formData.checkInDate.getTime() + 86400000)}
            onChange={handleCheckOutDateChange}
          />
        )}
      </ScrollView>

      {/* Footer Buttons */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.clearButton} onPress={handleClearAll}>
          <Text style={styles.clearButtonText}>Clear all</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.showRoomsButton} 
          onPress={handleProceedToBooking}
        >
          <Text style={styles.showRoomsButtonText}>Continue to Book</Text>
        </TouchableOpacity>
      </View>
    </>
  );

  const renderInput = (
    label: string,
    field: string,
    placeholder: string,
    keyboardType: any = 'default',
    multiline: boolean = false
  ) => (
    <View style={styles.inputGroup}>
      <Text style={styles.label}>{label} *</Text>
      <TextInput
        style={[
          styles.input,
          multiline && styles.multilineInput,
          Boolean(errors[field]) && styles.inputError,
        ]}
        placeholder={placeholder}
        placeholderTextColor="#8B7355"
        value={formData[field as keyof typeof formData] as string}
        onChangeText={(value) => updateField(field, value)}
        keyboardType={keyboardType}
        multiline={multiline}
        numberOfLines={multiline ? 3 : 1}
      />
      {Boolean(errors[field]) && <Text style={styles.errorText}>{errors[field]}</Text>}
    </View>
  );

  const renderBookingFormStep = () => (
    <KeyboardAvoidingView 
      style={styles.flex} 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Booking Summary Card */}
        <View style={styles.summaryCard}>
          <View style={styles.summaryRow}>
            <Icon name="calendar-range" size={20} color="#D4AF37" />
            <Text style={styles.summaryText}>
              {formatDate(formData.checkInDate)} → {formatDate(formData.checkOutDate)}
            </Text>
          </View>
          <View style={styles.summaryRow}>
            <Icon name="clock-outline" size={20} color="#D4AF37" />
            <Text style={styles.summaryText}>
              {calculateTotalDays()} night(s)
            </Text>
          </View>
          {isOldAge && (
            <View style={styles.summaryRow}>
              <Icon name="wheelchair-accessibility" size={20} color="#D4AF37" />
              <Text style={styles.summaryText}>Senior Citizen - Priority assistance</Text>
            </View>
          )}
        </View>

        {/* Personal Details Section */}
        <View style={styles.formSection}>
          <Text style={styles.formSectionTitle}>Personal Details</Text>
          {renderInput('Full Name', 'name', 'Enter your full name')}
          {renderInput('Phone Number', 'phone', 'Enter 10-digit mobile number', 'phone-pad')}
          {renderInput('Email Address', 'email', 'Enter your email', 'email-address')}
        </View>

        {/* Address Section */}
        <View style={styles.formSection}>
          <Text style={styles.formSectionTitle}>Address</Text>
          {renderInput('Address', 'address', 'Enter your address', 'default', true)}
          <View style={styles.row}>
            <View style={styles.halfInput}>
              {renderInput('City', 'city', 'City')}
            </View>
            <View style={styles.halfInput}>
              {renderInput('State', 'state', 'State')}
            </View>
          </View>
          {renderInput('Pincode', 'pincode', 'Enter 6-digit pincode', 'number-pad')}
        </View>

        {/* Stay Details */}
        <View style={styles.formSection}>
          <Text style={styles.formSectionTitle}>Stay Details</Text>
          {renderInput('Number of Persons', 'numberOfPersons', 'Enter number', 'number-pad')}
          {renderInput('Purpose of Visit', 'purpose', 'e.g., Aradhana, Darshan', 'default', true)}
          
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Special Requirements (Optional)</Text>
            <TextInput
              style={[styles.input, styles.multilineInput]}
              placeholder="Any special requirements"
              placeholderTextColor="#8B7355"
              value={formData.specialRequirements}
              onChangeText={(value) => updateField('specialRequirements', value)}
              multiline
              numberOfLines={3}
            />
          </View>
        </View>

        {/* Consent */}
        <TouchableOpacity
          style={styles.consentContainer}
          onPress={() => setConsentChecked(!consentChecked)}
          activeOpacity={0.7}
        >
          <View style={[styles.checkbox, consentChecked && styles.checkboxChecked]}>
            {consentChecked && <Icon name="check" size={16} color="#FFF" />}
          </View>
          <Text style={styles.consentText}>
            I understand that room availability is subject to confirmation and I agree to follow the Matha's guidelines during my stay.
          </Text>
        </TouchableOpacity>
        {Boolean(errors.consent) && <Text style={styles.errorText}>{errors.consent}</Text>}

        {/* Contact Info */}
        <View style={styles.contactCard}>
          <Text style={styles.contactTitle}>For Queries</Text>
          <View style={styles.contactItem}>
            <Icon name="email" size={18} color="#D4AF37" />
            <Text style={styles.contactText}>office@sodematha.in</Text>
          </View>
          <View style={styles.contactItem}>
            <Icon name="phone" size={18} color="#D4AF37" />
            <Text style={styles.contactText}>+91 9483357005</Text>
          </View>
        </View>
      </ScrollView>

      {/* Submit Button */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.submitButton, loading && styles.submitButtonDisabled]}
          onPress={handleSubmit}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#FFF" />
          ) : (
            <>
              <Icon name="email-send" size={20} color="#FFF" />
              <Text style={styles.submitButtonText}>Send Booking Request</Text>
            </>
          )}
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {renderHeader()}
      {step === 1 ? renderFiltersStep() : renderBookingFormStep()}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFEF7',
  },
  flex: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F0E6D3',
    backgroundColor: '#FFFEF7',
  },
  closeButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#4A3728',
  },
  headerLogo: {
    width: 36,
    height: 36,
    borderRadius: 8,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 100,
  },
  imageContainer: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  vadirajaImage: {
    width: SCREEN_WIDTH * 0.5,
    height: SCREEN_WIDTH * 0.5,
    opacity: 0.9,
  },
  infoCard: {
    flexDirection: 'row',
    backgroundColor: '#FFF9E8',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#D4AF37',
  },
  infoContent: {
    flex: 1,
    marginLeft: 12,
  },
  infoTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#4A3728',
    marginBottom: 4,
  },
  infoText: {
    fontSize: 13,
    color: '#8B7355',
    lineHeight: 18,
  },
  section: {
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#4A3728',
    marginBottom: 2,
  },
  sectionSubtitle: {
    fontSize: 13,
    color: '#8B7355',
    marginBottom: 16,
  },
  divider: {
    height: 1,
    backgroundColor: '#F0E6D3',
    marginVertical: 20,
  },
  // Toggle
  toggleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFF',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#F0E6D3',
    marginTop: 8,
  },
  toggleInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  toggleTextContainer: {
    gap: 2,
  },
  toggleLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: '#4A3728',
  },
  toggleLabelKn: {
    fontSize: 12,
    color: '#8B7355',
  },
  discountBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF9E8',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    marginTop: 12,
    gap: 8,
  },
  discountText: {
    fontSize: 13,
    color: '#D4AF37',
    fontWeight: '500',
  },
  // Date Selection
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  dateSelector: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#F0E6D3',
    gap: 12,
  },
  dateArrow: {
    padding: 4,
  },
  dateLabel: {
    fontSize: 12,
    color: '#8B7355',
  },
  dateValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4A3728',
  },
  nightsText: {
    fontSize: 14,
    color: '#D4AF37',
    fontWeight: '500',
    marginTop: 12,
    textAlign: 'center',
  },
  // Footer
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    paddingBottom: 24,
    backgroundColor: '#FFFEF7',
    borderTopWidth: 1,
    borderTopColor: '#F0E6D3',
  },
  clearButton: {
    padding: 12,
  },
  clearButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#4A3728',
    textDecorationLine: 'underline',
  },
  showRoomsButton: {
    backgroundColor: '#4A3728',
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderRadius: 12,
  },
  showRoomsButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFF',
  },
  // Booking Form Styles
  summaryCard: {
    backgroundColor: '#FFF9E8',
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#D4AF37',
    gap: 12,
  },
  summaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  summaryText: {
    fontSize: 14,
    color: '#4A3728',
    fontWeight: '500',
  },
  formSection: {
    marginBottom: 24,
  },
  formSectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#4A3728',
    marginBottom: 16,
  },
  autoFillBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E8F5E9',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#C8E6C9',
  },
  autoFillText: {
    flex: 1,
    fontSize: 13,
    color: '#4A9960',
    marginLeft: 8,
  },
  inputGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4A3728',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 15,
    color: '#4A3728',
    borderWidth: 1,
    borderColor: '#F0E6D3',
  },
  multilineInput: {
    minHeight: 80,
    textAlignVertical: 'top',
  },
  inputError: {
    borderColor: '#E74C3C',
  },
  errorText: {
    fontSize: 12,
    color: '#E74C3C',
    marginTop: 4,
  },
  row: {
    flexDirection: 'row',
    gap: 12,
  },
  halfInput: {
    flex: 1,
  },
  consentContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: 8,
    marginBottom: 16,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#D4AF37',
    marginRight: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxChecked: {
    backgroundColor: '#D4AF37',
    borderColor: '#D4AF37',
  },
  consentText: {
    flex: 1,
    fontSize: 13,
    color: '#4A3728',
    lineHeight: 20,
  },
  contactCard: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#F0E6D3',
    marginTop: 8,
    marginBottom: 20,
  },
  contactTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#4A3728',
    marginBottom: 12,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 8,
  },
  contactText: {
    fontSize: 14,
    color: '#8B7355',
  },
  submitButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#D4AF37',
    paddingVertical: 16,
    borderRadius: 12,
    gap: 8,
  },
  submitButtonDisabled: {
    opacity: 0.7,
  },
  submitButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFF',
  },
});

export default RoomBookingScreen;
