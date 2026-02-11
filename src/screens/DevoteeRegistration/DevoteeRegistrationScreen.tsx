import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import DateTimePicker from '@react-native-community/datetimepicker';
import { rashis, nakshatras, gothras } from '@/data/sevaData';

interface FormData {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  dateOfBirth: Date;
  gender: string;
  rashi: string;
  nakshatra: string;
  gothra: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  occupation: string;
  familyMembers: string;
  consentUpdates: boolean;
  consentWhatsapp: boolean;
  consentDataUsage: boolean;
}

const DevoteeRegistrationScreen = ({ navigation }: any) => {
  const [formData, setFormData] = useState<FormData>({
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    dateOfBirth: new Date(1990, 0, 1),
    gender: '',
    rashi: '',
    nakshatra: '',
    gothra: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    occupation: '',
    familyMembers: '',
    consentUpdates: false,
    consentWhatsapp: false,
    consentDataUsage: false,
  });

  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showRashiPicker, setShowRashiPicker] = useState(false);
  const [showNakshatraPicker, setShowNakshatraPicker] = useState(false);
  const [showGothraPicker, setShowGothraPicker] = useState(false);
  const [showGenderPicker, setShowGenderPicker] = useState(false);

  const genderOptions = [
    { id: 'male', label: 'Male', labelKannada: 'ಪುರುಷ' },
    { id: 'female', label: 'Female', labelKannada: 'ಮಹಿಳೆ' },
    { id: 'other', label: 'Other', labelKannada: 'ಇತರೆ' },
  ];

  const updateField = (field: keyof FormData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleDateChange = (event: any, selectedDate?: Date) => {
    setShowDatePicker(Platform.OS === 'ios');
    if (selectedDate) {
      updateField('dateOfBirth', selectedDate);
    }
  };

  const validateForm = (): boolean => {
    if (!formData.firstName.trim()) {
      Alert.alert('Required Field', 'Please enter your first name');
      return false;
    }
    if (!formData.phone.trim() || formData.phone.length < 10) {
      Alert.alert('Required Field', 'Please enter a valid phone number');
      return false;
    }
    if (!formData.consentDataUsage) {
      Alert.alert('Consent Required', 'Please agree to the data usage policy');
      return false;
    }
    return true;
  };

  const handleSubmit = () => {
    if (!validateForm()) return;

    Alert.alert(
      'Registration Successful',
      'Thank you for registering as a devotee. You will receive updates about matha activities.',
      [{ text: 'OK', onPress: () => navigation.goBack() }]
    );
  };

  const renderHeader = () => (
    <View style={styles.header}>
      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
        <Icon name="arrow-left" size={24} color="#4A3728" />
      </TouchableOpacity>
      <View style={styles.headerCenter}>
        <Text style={styles.headerTitle}>Devotee Registration</Text>
        <Text style={styles.headerSubtitle}>ಭಕ್ತರ ನೋಂದಣಿ</Text>
      </View>
      <View style={styles.headerRight} />
    </View>
  );

  const renderTextField = (
    label: string,
    value: string,
    field: keyof FormData,
    options?: { 
      placeholder?: string; 
      keyboardType?: 'default' | 'email-address' | 'phone-pad' | 'numeric';
      multiline?: boolean;
      required?: boolean;
    }
  ) => (
    <View style={styles.fieldContainer}>
      <Text style={styles.fieldLabel}>
        {label} {options?.required && <Text style={styles.required}>*</Text>}
      </Text>
      <TextInput
        style={[styles.textInput, options?.multiline && styles.textInputMultiline]}
        value={value}
        onChangeText={(text) => updateField(field, text)}
        placeholder={options?.placeholder}
        placeholderTextColor="#8B7355"
        keyboardType={options?.keyboardType || 'default'}
        multiline={options?.multiline}
        numberOfLines={options?.multiline ? 3 : 1}
      />
    </View>
  );

  const renderPickerField = (
    label: string,
    value: string,
    placeholder: string,
    onPress: () => void,
    required?: boolean
  ) => (
    <View style={styles.fieldContainer}>
      <Text style={styles.fieldLabel}>
        {label} {required && <Text style={styles.required}>*</Text>}
      </Text>
      <TouchableOpacity style={styles.pickerButton} onPress={onPress}>
        <Text style={[styles.pickerButtonText, !value && styles.pickerPlaceholder]}>
          {value || placeholder}
        </Text>
        <Icon name="chevron-down" size={24} color="#8B7355" />
      </TouchableOpacity>
    </View>
  );

  const renderPickerModal = (
    visible: boolean,
    title: string,
    options: { id: string; label: string; labelKannada?: string }[],
    selectedValue: string,
    onSelect: (value: string) => void,
    onClose: () => void
  ) => {
    if (!visible) return null;
    
    return (
      <View style={styles.pickerModal}>
        <View style={styles.pickerModalContent}>
          <View style={styles.pickerModalHeader}>
            <Text style={styles.pickerModalTitle}>{title}</Text>
            <TouchableOpacity onPress={onClose}>
              <Icon name="close" size={24} color="#4A3728" />
            </TouchableOpacity>
          </View>
          <ScrollView style={styles.pickerList}>
            {options.map((option) => (
              <TouchableOpacity
                key={option.id}
                style={[
                  styles.pickerOption,
                  selectedValue === option.id && styles.pickerOptionSelected,
                ]}
                onPress={() => {
                  onSelect(option.id);
                  onClose();
                }}
              >
                <Text style={[
                  styles.pickerOptionText,
                  selectedValue === option.id && styles.pickerOptionTextSelected,
                ]}>
                  {option.label}
                </Text>
                {option.labelKannada && (
                  <Text style={styles.pickerOptionKannada}>{option.labelKannada}</Text>
                )}
                {selectedValue === option.id && (
                  <Icon name="check" size={20} color="#D4AF37" />
                )}
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      </View>
    );
  };

  const renderConsentCheckbox = (
    label: string,
    value: boolean,
    field: keyof FormData,
    required?: boolean
  ) => (
    <TouchableOpacity 
      style={styles.consentRow}
      onPress={() => updateField(field, !value)}
    >
      <View style={[styles.checkbox, value && styles.checkboxChecked]}>
        {value && <Icon name="check" size={16} color="#FFF" />}
      </View>
      <Text style={styles.consentText}>
        {label} {required && <Text style={styles.required}>*</Text>}
      </Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {renderHeader()}
      
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Personal Information */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Icon name="account" size={22} color="#D4AF37" />
            <Text style={styles.sectionTitle}>Personal Information</Text>
          </View>

          <View style={styles.row}>
            <View style={styles.halfField}>
              {renderTextField('First Name', formData.firstName, 'firstName', { required: true })}
            </View>
            <View style={styles.halfField}>
              {renderTextField('Last Name', formData.lastName, 'lastName')}
            </View>
          </View>

          {renderTextField('Phone Number', formData.phone, 'phone', { 
            keyboardType: 'phone-pad', 
            required: true,
            placeholder: '+91 XXXXX XXXXX'
          })}

          {renderTextField('Email Address', formData.email, 'email', { 
            keyboardType: 'email-address',
            placeholder: 'example@email.com'
          })}

          <View style={styles.fieldContainer}>
            <Text style={styles.fieldLabel}>Date of Birth</Text>
            <TouchableOpacity 
              style={styles.pickerButton} 
              onPress={() => setShowDatePicker(true)}
            >
              <Text style={styles.pickerButtonText}>
                {formData.dateOfBirth.toLocaleDateString('en-IN')}
              </Text>
              <Icon name="calendar" size={22} color="#8B7355" />
            </TouchableOpacity>
          </View>

          {showDatePicker && (
            <DateTimePicker
              value={formData.dateOfBirth}
              mode="date"
              display="default"
              onChange={handleDateChange}
              maximumDate={new Date()}
            />
          )}

          {renderPickerField('Gender', 
            genderOptions.find(g => g.id === formData.gender)?.label || '', 
            'Select Gender',
            () => setShowGenderPicker(true)
          )}
        </View>

        {/* Spiritual Details */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Icon name="star-david" size={22} color="#D4AF37" />
            <Text style={styles.sectionTitle}>Spiritual Details</Text>
          </View>

          {renderPickerField('Rashi (Zodiac)', 
            rashis.find(r => r.id === formData.rashi)?.name || '', 
            'Select Rashi',
            () => setShowRashiPicker(true)
          )}

          {renderPickerField('Nakshatra (Star)', 
            nakshatras.find(n => n.id === formData.nakshatra)?.name || '', 
            'Select Nakshatra',
            () => setShowNakshatraPicker(true)
          )}

          {renderPickerField('Gothra', 
            gothras.find(g => g.id === formData.gothra)?.name || '', 
            'Select Gothra',
            () => setShowGothraPicker(true)
          )}
        </View>

        {/* Address */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Icon name="home" size={22} color="#D4AF37" />
            <Text style={styles.sectionTitle}>Address</Text>
          </View>

          {renderTextField('Address', formData.address, 'address', { 
            multiline: true,
            placeholder: 'Street address, building name, etc.'
          })}

          <View style={styles.row}>
            <View style={styles.halfField}>
              {renderTextField('City', formData.city, 'city')}
            </View>
            <View style={styles.halfField}>
              {renderTextField('State', formData.state, 'state')}
            </View>
          </View>

          {renderTextField('Pincode', formData.pincode, 'pincode', { 
            keyboardType: 'numeric' 
          })}
        </View>

        {/* Additional Information */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Icon name="information" size={22} color="#D4AF37" />
            <Text style={styles.sectionTitle}>Additional Information</Text>
          </View>

          {renderTextField('Occupation', formData.occupation, 'occupation')}
          {renderTextField('Number of Family Members', formData.familyMembers, 'familyMembers', { 
            keyboardType: 'numeric' 
          })}
        </View>

        {/* Consent */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Icon name="shield-check" size={22} color="#D4AF37" />
            <Text style={styles.sectionTitle}>Consent & Preferences</Text>
          </View>

          {renderConsentCheckbox(
            'I agree to receive updates about matha activities, festivals, and events via SMS/Email',
            formData.consentUpdates,
            'consentUpdates'
          )}

          {renderConsentCheckbox(
            'I agree to receive WhatsApp notifications from Sode Vadiraja Matha',
            formData.consentWhatsapp,
            'consentWhatsapp'
          )}

          {renderConsentCheckbox(
            'I consent to the collection and use of my personal data for matha records and communication purposes',
            formData.consentDataUsage,
            'consentDataUsage',
            true
          )}
        </View>

        {/* Submit Button */}
        <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
          <Icon name="check-circle" size={22} color="#FFF" />
          <Text style={styles.submitButtonText}>Register as Devotee</Text>
        </TouchableOpacity>

        <Text style={styles.privacyNote}>
          Your information is secure and will only be used for matha-related communications.
        </Text>
      </ScrollView>

      {/* Picker Modals */}
      {renderPickerModal(
        showGenderPicker,
        'Select Gender',
        genderOptions,
        formData.gender,
        (value) => updateField('gender', value),
        () => setShowGenderPicker(false)
      )}

      {renderPickerModal(
        showRashiPicker,
        'Select Rashi',
        rashis.map(r => ({ id: r.id, label: r.name, labelKannada: r.nameKannada })),
        formData.rashi,
        (value) => updateField('rashi', value),
        () => setShowRashiPicker(false)
      )}

      {renderPickerModal(
        showNakshatraPicker,
        'Select Nakshatra',
        nakshatras.map(n => ({ id: n.id, label: n.name, labelKannada: n.nameKannada })),
        formData.nakshatra,
        (value) => updateField('nakshatra', value),
        () => setShowNakshatraPicker(false)
      )}

      {renderPickerModal(
        showGothraPicker,
        'Select Gothra',
        gothras.map(g => ({ id: g.id, label: g.name, labelKannada: g.nameKannada })),
        formData.gothra,
        (value) => updateField('gothra', value),
        () => setShowGothraPicker(false)
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFEF7',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0E6D3',
  },
  backButton: {
    padding: 8,
  },
  headerCenter: {
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#4A3728',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#8B7355',
  },
  headerRight: {
    width: 40,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 40,
  },
  section: {
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#F0E6D3',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    gap: 10,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#4A3728',
  },
  row: {
    flexDirection: 'row',
    gap: 12,
  },
  halfField: {
    flex: 1,
  },
  fieldContainer: {
    marginBottom: 16,
  },
  fieldLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4A3728',
    marginBottom: 8,
  },
  required: {
    color: '#E74C3C',
  },
  textInput: {
    backgroundColor: '#FFF9E8',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: '#4A3728',
    borderWidth: 1,
    borderColor: '#F0E6D3',
  },
  textInputMultiline: {
    minHeight: 80,
    textAlignVertical: 'top',
  },
  pickerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFF9E8',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: '#F0E6D3',
  },
  pickerButtonText: {
    fontSize: 15,
    color: '#4A3728',
  },
  pickerPlaceholder: {
    color: '#8B7355',
  },
  consentRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
    gap: 12,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#D4AF37',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  checkboxChecked: {
    backgroundColor: '#D4AF37',
    borderColor: '#D4AF37',
  },
  consentText: {
    flex: 1,
    fontSize: 14,
    color: '#4A3728',
    lineHeight: 20,
  },
  submitButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#D4AF37',
    paddingVertical: 16,
    borderRadius: 12,
    gap: 10,
    marginTop: 8,
  },
  submitButtonText: {
    fontSize: 17,
    fontWeight: '700',
    color: '#FFF',
  },
  privacyNote: {
    fontSize: 12,
    color: '#8B7355',
    textAlign: 'center',
    marginTop: 16,
    lineHeight: 18,
  },
  pickerModal: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  pickerModalContent: {
    backgroundColor: '#FFFEF7',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: '70%',
  },
  pickerModalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F0E6D3',
  },
  pickerModalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#4A3728',
  },
  pickerList: {
    padding: 8,
  },
  pickerOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 10,
    marginBottom: 4,
  },
  pickerOptionSelected: {
    backgroundColor: '#FFF9E8',
  },
  pickerOptionText: {
    flex: 1,
    fontSize: 15,
    color: '#4A3728',
  },
  pickerOptionTextSelected: {
    fontWeight: '600',
    color: '#D4AF37',
  },
  pickerOptionKannada: {
    fontSize: 13,
    color: '#8B7355',
    marginLeft: 8,
  },
});

export default DevoteeRegistrationScreen;
