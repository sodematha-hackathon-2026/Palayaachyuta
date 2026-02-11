import React, { useState, useEffect } from 'react';
import { Modal, Pressable, StyleSheet, Text, View, ActivityIndicator } from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import { useTranslation } from 'react-i18next';

import { useVoiceSearch } from '@/hooks/useVoiceSearch';

interface VoiceSearchButtonProps {
  onSearchResult?: (text: string) => void;
  size?: number;
  color?: string;
}

export const VoiceSearchButton: React.FC<VoiceSearchButtonProps> = ({
  onSearchResult,
  size = 24,
  color = '#D4AF37',
}) => {
  const { t } = useTranslation();
  const { 
    isListening, 
    results, 
    error, 
    startListening, 
    stopListening,
    isAvailable 
  } = useVoiceSearch();
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    if (results.length > 0 && showModal) {
      onSearchResult?.(results[0]);
      setShowModal(false);
    }
  }, [results, showModal, onSearchResult]);

  useEffect(() => {
    if (error && showModal) {
      // Close modal on error after a delay
      const timer = setTimeout(() => {
        setShowModal(false);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [error, showModal]);

  const handlePress = async () => {
    if (!isAvailable) {
      // Voice not available - show message
      return;
    }
    setShowModal(true);
    await startListening();
  };

  const handleCancel = async () => {
    await stopListening();
    setShowModal(false);
  };

  if (!isAvailable) {
    return null; // Don't show button if voice recognition not available
  }

  return (
    <>
      <Pressable style={styles.button} onPress={handlePress}>
        <Icon name="mic" size={size} color={color} />
      </Pressable>

      <Modal
        visible={showModal}
        transparent
        animationType="fade"
        onRequestClose={handleCancel}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={[
              styles.microphoneCircle,
              isListening && styles.microphoneCircleActive
            ]}>
              <Icon 
                name={isListening ? 'mic' : 'mic-off'} 
                size={48} 
                color="#FFF" 
              />
            </View>
            
            <Text style={styles.listeningText}>
              {isListening 
                ? t('voice_search.listening')
                : t('voice_search.speak_now')}
            </Text>
            
            {isListening && (
              <View style={styles.waveContainer}>
                <ActivityIndicator size="large" color="#D4AF37" />
              </View>
            )}
            
            {error && (
              <Text style={styles.errorText}>
                {t('voice_search.error')}
              </Text>
            )}
            
            <Text style={styles.hintText}>
              {t('voice_search.speak_now')}
            </Text>
            
            <Pressable style={styles.cancelButton} onPress={handleCancel}>
              <Text style={styles.cancelButtonText}>
                {t('common.cancel')}
              </Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  button: {
    padding: 8,
    borderRadius: 20,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.75)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContent: {
    backgroundColor: '#1A1918',
    borderRadius: 24,
    padding: 32,
    alignItems: 'center',
    width: '100%',
    maxWidth: 300,
  },
  microphoneCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#6B5344',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
    borderWidth: 4,
    borderColor: '#D4AF37',
  },
  microphoneCircleActive: {
    backgroundColor: '#D4AF37',
  },
  listeningText: {
    fontSize: 22,
    fontWeight: '700',
    color: '#FFF',
    marginBottom: 12,
  },
  waveContainer: {
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  hintText: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.6)',
    textAlign: 'center',
    marginBottom: 24,
  },
  errorText: {
    fontSize: 14,
    color: '#E53935',
    textAlign: 'center',
    marginBottom: 16,
  },
  cancelButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    paddingHorizontal: 32,
    paddingVertical: 12,
    borderRadius: 24,
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFF',
  },
});

export default VoiceSearchButton;
