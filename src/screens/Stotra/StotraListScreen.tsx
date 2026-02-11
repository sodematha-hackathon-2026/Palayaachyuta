import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  ActivityIndicator,
  Image,
  Pressable,
  Animated,
  Platform,
  PermissionsAndroid,
  Alert,
} from 'react-native';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { Stotra } from '@/types';
import { stotraService } from '@/services/stotraService';
import { downloadManager } from '@/services/downloadManager';
import { demoStotraWithLyrics } from '@/data/stotraLyrics';

const SodeLogo = require('../../../assets/logo.png');

export const StotraListScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const [searchQuery, setSearchQuery] = useState('');
  const [stotras, setStotras] = useState<Stotra[]>([]);
  const [loading, setLoading] = useState(true);
  const [downloadProgress, setDownloadProgress] = useState<{ [key: string]: number }>({});
  const [isListening, setIsListening] = useState(false);
  const pulseAnim = useRef(new Animated.Value(1)).current;

  // Categories removed - all stotras are by Sri Vadiraja Tirtha

  const openDrawer = () => {
    navigation.openDrawer();
  };

  useFocusEffect(
    useCallback(() => {
      loadStotras();
    }, [])
  );

  const loadStotras = async () => {
    try {
      setLoading(true);
      const allStotras = await stotraService.getAllStotras();
      // Add demo stotra with lyrics at the beginning
      const stotrasWithDemo = [demoStotraWithLyrics as Stotra, ...allStotras.filter(s => s.id !== 'krishna-ashtakam')];
      setStotras(stotrasWithDemo);
    } catch (error) {
      console.error('Error loading stotras:', error);
    } finally {
      setLoading(false);
    }
  };

  // Voice search animation
  useEffect(() => {
    if (isListening) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.3,
            duration: 500,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 500,
            useNativeDriver: true,
          }),
        ])
      ).start();
    } else {
      pulseAnim.setValue(1);
    }
  }, [isListening]);

  const requestMicrophonePermission = async () => {
    if (Platform.OS === 'android') {
      try {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
          {
            title: 'Microphone Permission',
            message: 'App needs access to your microphone for voice search',
            buttonPositive: 'OK',
          }
        );
        return granted === PermissionsAndroid.RESULTS.GRANTED;
      } catch (err) {
        console.warn(err);
        return false;
      }
    }
    return true;
  };

  const startVoiceSearch = async () => {
    const hasPermission = await requestMicrophonePermission();
    if (!hasPermission) {
      Alert.alert('Permission Required', 'Microphone permission is needed for voice search.');
      return;
    }

    setIsListening(true);
    // In a real implementation, you would use react-native-voice or similar
    // For demo, we'll simulate voice input after 2 seconds
    setTimeout(() => {
      setIsListening(false);
      // Simulate voice recognition result
      setSearchQuery('Krishna');
      Alert.alert('Voice Search', 'Voice search feature will be connected to backend. Showing results for "Krishna"');
    }, 2000);
  };

  const stopVoiceSearch = () => {
    setIsListening(false);
  };

  const handleDownload = async (stotra: Stotra) => {
    if (stotra.source === 'local' || stotra.isDownloaded) {
      return;
    }

    try {
      await downloadManager.downloadStotra(
        stotra.id,
        (progress) => {
          setDownloadProgress((prev) => ({ ...prev, [stotra.id]: progress }));
        },
      );
      await loadStotras();
      setDownloadProgress((prev) => {
        const newProgress = { ...prev };
        delete newProgress[stotra.id];
        return newProgress;
      });
    } catch (error) {
      console.error('Download failed:', error);
    }
  };

  const handleStotraPress = (stotra: Stotra) => {
    // All stotras use the new player design
    navigation.navigate('StotraPlayer', { stotra });
  };

  const filteredStotras = stotras.filter((stotra) => {
    return stotra.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      stotra.titleKannada.includes(searchQuery) ||
      stotra.titleSanskrit.includes(searchQuery);
  });



  const renderStotraItem = ({ item, index }: { item: Stotra; index: number }) => {
    const isDownloading = downloadProgress[item.id] !== undefined;
    const progress = downloadProgress[item.id] || 0;
    const needsDownload = !item.audioUrl.startsWith('bundled://') && !item.isDownloaded;

    return (
      <TouchableOpacity
        style={styles.stotraRow}
        onPress={() => handleStotraPress(item)}
        activeOpacity={0.7}
      >
        {/* Play Icon */}
        <View style={styles.playIconContainer}>
          <Icon name="play-circle-outline" size={32} color="#D4AF37" />
        </View>

        {/* Content */}
        <View style={styles.stotraContent}>
          <Text style={styles.stotraTitle} numberOfLines={1}>{item.title}</Text>
          <Text style={styles.stotraTitleKannada} numberOfLines={1}>{item.titleKannada}</Text>
        </View>

        {/* Duration & Action */}
        <View style={styles.rightSection}>
          <Text style={styles.durationText}>{item.duration}</Text>
          {isDownloading ? (
            <View style={styles.miniProgress}>
              <ActivityIndicator size="small" color="#D4AF37" />
            </View>
          ) : needsDownload ? (
            <TouchableOpacity
              onPress={(e) => {
                e.stopPropagation();
                handleDownload(item);
              }}
            >
              <Icon name="cloud-download-outline" size={20} color="#8B7355" />
            </TouchableOpacity>
          ) : (
            <Icon name="chevron-right" size={20} color="#C9A227" />
          )}
        </View>
      </TouchableOpacity>
    );
  };



  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFCF5" />
      
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={openDrawer} style={styles.menuButton}>
          <Icon name="menu" size={24} color="#4A3728" />
        </Pressable>
        <Text style={styles.headerTitle}>Stotras</Text>
        <Image source={SodeLogo} style={styles.headerLogo} resizeMode="contain" />
      </View>

      {/* Search Section */}
      <View style={styles.searchSection}>
        <View style={styles.searchContainer}>
          <Icon name="magnify" size={22} color="#8B7355" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search stotras, authors..."
            placeholderTextColor="#B5A898"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')} style={styles.clearButton}>
              <Icon name="close-circle" size={18} color="#8B7355" />
            </TouchableOpacity>
          )}
          
          {/* Voice Search Button */}
          <Pressable
            onPressIn={startVoiceSearch}
            onPressOut={stopVoiceSearch}
            style={styles.voiceButton}
          >
            <Animated.View style={{ transform: [{ scale: pulseAnim }] }}>
              <Icon 
                name={isListening ? 'microphone' : 'microphone-outline'} 
                size={22} 
                color={isListening ? '#D4AF37' : '#8B7355'} 
              />
            </Animated.View>
          </Pressable>
        </View>
      </View>

      {/* Voice Search Overlay */}
      {isListening && (
        <View style={styles.listeningOverlay}>
          <Animated.View style={[styles.listeningIndicator, { transform: [{ scale: pulseAnim }] }]}>
            <Icon name="microphone" size={48} color="#D4AF37" />
          </Animated.View>
          <Text style={styles.listeningText}>Listening...</Text>
          <Text style={styles.listeningHint}>Speak the stotra name or author</Text>
        </View>
      )}

      {/* Stotra List */}
      {loading && (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#D4AF37" />
          <Text style={styles.loadingText}>Loading stotras...</Text>
        </View>
      )}
      {!loading && filteredStotras.length === 0 && (
        <View style={styles.emptyContainer}>
          <Icon name="music-note-off-outline" size={64} color="#D4AF37" />
          <Text style={styles.emptyTitle}>No stotras found</Text>
          <Text style={styles.emptyText}>Try searching with a different keyword</Text>
        </View>
      )}
      {!loading && filteredStotras.length > 0 && (
        <FlatList
          data={filteredStotras}
          renderItem={renderStotraItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFCF5',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFFCF5',
    borderBottomWidth: 1,
    borderBottomColor: '#F0E6D3',
  },
  menuButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#4A3728',
  },
  headerLogo: {
    width: 36,
    height: 36,
    borderRadius: 8,
  },
  searchSection: {
    backgroundColor: '#FFFFFF',
    paddingTop: 12,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0E6D3',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
    paddingHorizontal: 14,
    paddingVertical: 10,
    backgroundColor: '#FFF9E8',
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: '#E8D48A',
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: '#4A3728',
    paddingVertical: 0,
  },
  clearButton: {
    padding: 4,
    marginRight: 8,
  },
  voiceButton: {
    padding: 8,
    marginLeft: 4,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E8D48A',
  },
  listContainer: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 24,
  },
  stotraRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 4,
    borderBottomWidth: 1,
    borderBottomColor: '#F0E6D3',
  },
  playIconContainer: {
    marginRight: 12,
  },
  stotraContent: {
    flex: 1,
  },
  stotraTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#4A3728',
  },
  stotraTitleKannada: {
    fontSize: 13,
    color: '#8B7355',
    marginTop: 2,
  },
  rightSection: {
    alignItems: 'flex-end',
    gap: 4,
  },
  durationText: {
    fontSize: 11,
    fontWeight: '500',
    color: '#8B7355',
  },
  miniProgress: {
    marginTop: 4,
  },
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  loadingText: {
    fontSize: 15,
    color: '#8B7355',
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#4A3728',
    marginTop: 16,
  },
  emptyText: {
    fontSize: 14,
    color: '#8B7355',
    marginTop: 6,
    textAlign: 'center',
  },
  listeningOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(255, 252, 245, 0.95)',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 100,
  },
  listeningIndicator: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#FFF9E8',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: '#D4AF37',
    marginBottom: 24,
  },
  listeningText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#4A3728',
    marginBottom: 8,
  },
  listeningHint: {
    fontSize: 14,
    color: '#8B7355',
  },
});
