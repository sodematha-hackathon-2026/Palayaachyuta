import { useState, useEffect, useCallback } from 'react';
import { Platform, PermissionsAndroid } from 'react-native';

// Note: @react-native-voice/voice is deprecated
// Consider migrating to expo-speech-recognition in the future
let Voice: any = null;

try {
  Voice = require('@react-native-voice/voice').default;
} catch (e) {
  console.warn('Voice recognition module not available');
}

interface UseVoiceSearchReturn {
  isListening: boolean;
  results: string[];
  error: string | null;
  startListening: () => Promise<void>;
  stopListening: () => Promise<void>;
  isAvailable: boolean;
}

export const useVoiceSearch = (): UseVoiceSearchReturn => {
  const [isListening, setIsListening] = useState(false);
  const [results, setResults] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [isAvailable, setIsAvailable] = useState(false);

  useEffect(() => {
    if (!Voice) {
      setIsAvailable(false);
      return;
    }

    // Check if voice recognition is available
    Voice.isAvailable()
      .then((available: string) => {
        setIsAvailable(available === '1' || available === 'true' || available === true);
      })
      .catch(() => {
        setIsAvailable(false);
      });

    // Set up event listeners
    Voice.onSpeechStart = () => {
      setIsListening(true);
      setError(null);
    };

    Voice.onSpeechEnd = () => {
      setIsListening(false);
    };

    Voice.onSpeechResults = (e: { value?: string[] }) => {
      if (e.value) {
        setResults(e.value);
      }
    };

    Voice.onSpeechError = (e: { error?: { message?: string } }) => {
      setIsListening(false);
      setError(e.error?.message || 'Speech recognition error');
    };

    // Cleanup
    return () => {
      if (Voice) {
        Voice.destroy().then(Voice.removeAllListeners);
      }
    };
  }, []);

  const requestPermission = async (): Promise<boolean> => {
    if (Platform.OS === 'android') {
      try {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
          {
            title: 'Microphone Permission',
            message: 'This app needs access to your microphone for voice search.',
            buttonNeutral: 'Ask Me Later',
            buttonNegative: 'Cancel',
            buttonPositive: 'OK',
          }
        );
        return granted === PermissionsAndroid.RESULTS.GRANTED;
      } catch (err) {
        console.warn('Permission request error:', err);
        return false;
      }
    }
    return true; // iOS handles permissions automatically
  };

  const startListening = useCallback(async () => {
    if (!Voice || !isAvailable) {
      setError('Voice recognition not available');
      return;
    }

    const hasPermission = await requestPermission();
    if (!hasPermission) {
      setError('Microphone permission denied');
      return;
    }

    try {
      setError(null);
      setResults([]);
      await Voice.start('en-IN'); // Default to Indian English
    } catch (e: any) {
      setError(e.message || 'Failed to start voice recognition');
    }
  }, [isAvailable]);

  const stopListening = useCallback(async () => {
    if (!Voice) return;

    try {
      await Voice.stop();
      setIsListening(false);
    } catch (e: any) {
      setError(e.message || 'Failed to stop voice recognition');
    }
  }, []);

  return {
    isListening,
    results,
    error,
    startListening,
    stopListening,
    isAvailable,
  };
};

export default useVoiceSearch;
