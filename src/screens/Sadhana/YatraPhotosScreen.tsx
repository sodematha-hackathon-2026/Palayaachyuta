import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  Pressable,
  StatusBar,
  Modal,
  Dimensions,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { launchImageLibrary, launchCamera } from 'react-native-image-picker';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';

import { AppHeader } from '@/components/molecules/AppHeader';

const { width } = Dimensions.get('window');
const PHOTO_SIZE = (width - 48) / 3;

const COLORS = {
  background: '#FFFEF7',
  gold: '#D4AF37',
  goldLight: '#E8D48A',
  brown: '#4A3728',
  brownLight: '#8B7355',
  cream: '#FFF9E8',
  white: '#FFFFFF',
  text: '#3A2A1E',
  border: '#F0EBE0',
};

const STORAGE_KEY = '@yatra_photos';

interface YatraPhoto {
  id: string;
  uri: string;
  caption: string;
  date: string;
  location?: string;
}

const YatraPhotosScreen: React.FC = () => {
  const [photos, setPhotos] = useState<YatraPhoto[]>([]);
  const [selectedPhoto, setSelectedPhoto] = useState<YatraPhoto | null>(null);
  const [showViewer, setShowViewer] = useState(false);
  const [showAddOptions, setShowAddOptions] = useState(false);

  useEffect(() => {
    loadPhotos();
  }, []);

  const loadPhotos = async () => {
    try {
      const stored = await AsyncStorage.getItem(STORAGE_KEY);
      if (stored) {
        setPhotos(JSON.parse(stored));
      }
    } catch (error) {
      console.error('Error loading photos:', error);
    }
  };

  const savePhotos = async (newPhotos: YatraPhoto[]) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newPhotos));
    } catch (error) {
      console.error('Error saving photos:', error);
    }
  };

  const addPhoto = async (uri: string) => {
    const newPhoto: YatraPhoto = {
      id: Date.now().toString(),
      uri,
      caption: '',
      date: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };
    const updatedPhotos = [newPhoto, ...photos];
    setPhotos(updatedPhotos);
    savePhotos(updatedPhotos);
  };

  const handlePickImage = async () => {
    setShowAddOptions(false);
    const result = await launchImageLibrary({
      mediaType: 'photo',
      quality: 0.8,
    });
    if (result.assets && result.assets[0]?.uri) {
      addPhoto(result.assets[0].uri);
    }
  };

  const handleTakePhoto = async () => {
    setShowAddOptions(false);
    const result = await launchCamera({
      mediaType: 'photo',
      quality: 0.8,
    });
    if (result.assets && result.assets[0]?.uri) {
      addPhoto(result.assets[0].uri);
    }
  };

  const handleDeletePhoto = (photoId: string) => {
    Alert.alert(
      'Delete Photo',
      'Are you sure you want to delete this photo?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            const updatedPhotos = photos.filter(p => p.id !== photoId);
            setPhotos(updatedPhotos);
            savePhotos(updatedPhotos);
            setShowViewer(false);
            setSelectedPhoto(null);
          },
        },
      ]
    );
  };

  const renderPhoto = ({ item, index }: { item: YatraPhoto; index: number }) => (
    <Animated.View entering={FadeIn.duration(300).delay(index * 50)}>
      <Pressable
        style={styles.photoCard}
        onPress={() => {
          setSelectedPhoto(item);
          setShowViewer(true);
        }}
      >
        <Image source={{ uri: item.uri }} style={styles.photoImage} />
        <View style={styles.photoOverlay}>
          <Text style={styles.photoDate}>{item.date}</Text>
        </View>
      </Pressable>
    </Animated.View>
  );

  const renderAddOptions = () => (
    <Modal
      visible={showAddOptions}
      transparent
      animationType="fade"
      onRequestClose={() => setShowAddOptions(false)}
    >
      <Pressable 
        style={styles.optionsOverlay}
        onPress={() => setShowAddOptions(false)}
      >
        <Animated.View 
          entering={FadeInDown.duration(200)}
          style={styles.optionsSheet}
        >
          <Text style={styles.optionsTitle}>Add Photo</Text>
          
          <Pressable style={styles.optionBtn} onPress={handleTakePhoto}>
            <View style={styles.optionIcon}>
              <Icon name="camera" size={24} color={COLORS.gold} />
            </View>
            <View>
              <Text style={styles.optionLabel}>Take Photo</Text>
              <Text style={styles.optionHint}>Use camera to capture</Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.optionBtn} onPress={handlePickImage}>
            <View style={styles.optionIcon}>
              <Icon name="image-multiple" size={24} color={COLORS.brown} />
            </View>
            <View>
              <Text style={styles.optionLabel}>Choose from Gallery</Text>
              <Text style={styles.optionHint}>Select existing photos</Text>
            </View>
          </Pressable>
          
          <Pressable 
            style={styles.cancelBtn}
            onPress={() => setShowAddOptions(false)}
          >
            <Text style={styles.cancelText}>Cancel</Text>
          </Pressable>
        </Animated.View>
      </Pressable>
    </Modal>
  );

  const renderPhotoViewer = () => (
    <Modal
      visible={showViewer}
      transparent
      animationType="fade"
      onRequestClose={() => setShowViewer(false)}
    >
      <View style={styles.viewerContainer}>
        <View style={styles.viewerHeader}>
          <Pressable onPress={() => setShowViewer(false)}>
            <Icon name="close" size={28} color={COLORS.white} />
          </Pressable>
          <Pressable onPress={() => selectedPhoto && handleDeletePhoto(selectedPhoto.id)}>
            <Icon name="delete-outline" size={28} color={COLORS.white} />
          </Pressable>
        </View>
        {selectedPhoto && (
          <Image
            source={{ uri: selectedPhoto.uri }}
            style={styles.viewerImage}
            resizeMode="contain"
          />
        )}
        {selectedPhoto && (
          <View style={styles.viewerInfo}>
            <Text style={styles.viewerDate}>{selectedPhoto.date}</Text>
          </View>
        )}
      </View>
    </Modal>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
      <AppHeader title="Yatra Photos" showBackButton />

      <View style={styles.content}>
        {/* Header Info */}
        <View style={styles.infoCard}>
          <View style={styles.infoIcon}>
            <Icon name="camera-burst" size={24} color={COLORS.gold} />
          </View>
          <View style={styles.infoContent}>
            <Text style={styles.infoTitle}>My Pilgrimage Photos</Text>
            <Text style={styles.infoSubtitle}>
              Capture and preserve memories from your visits to Sode Matha
            </Text>
          </View>
        </View>

        {/* Stats */}
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{photos.length}</Text>
            <Text style={styles.statLabel}>Photos</Text>
          </View>
        </View>

        {/* Photos Grid or Empty State */}
        {photos.length === 0 ? (
          <View style={styles.emptyState}>
            <View style={styles.emptyIconBg}>
              <Icon name="image-plus" size={48} color={COLORS.gold} />
            </View>
            <Text style={styles.emptyTitle}>No photos yet</Text>
            <Text style={styles.emptySubtitle}>
              Start capturing your pilgrimage memories
            </Text>
            <Pressable 
              style={styles.emptyAddBtn}
              onPress={() => setShowAddOptions(true)}
            >
              <Icon name="plus" size={20} color={COLORS.white} />
              <Text style={styles.emptyAddText}>Add Your First Photo</Text>
            </Pressable>
          </View>
        ) : (
          <FlatList
            data={photos}
            keyExtractor={(item) => item.id}
            renderItem={renderPhoto}
            numColumns={3}
            contentContainerStyle={styles.photosGrid}
            showsVerticalScrollIndicator={false}
          />
        )}
      </View>

      {/* FAB */}
      {photos.length > 0 && (
        <Pressable 
          style={styles.fab}
          onPress={() => setShowAddOptions(true)}
        >
          <Icon name="plus" size={28} color={COLORS.white} />
        </Pressable>
      )}

      {renderAddOptions()}
      {renderPhotoViewer()}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    flex: 1,
  },
  infoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.cream,
    marginHorizontal: 16,
    marginTop: 16,
    padding: 16,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: 14,
  },
  infoIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: `${COLORS.gold}18`,
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoContent: {
    flex: 1,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.brown,
    marginBottom: 4,
  },
  infoSubtitle: {
    fontSize: 13,
    color: COLORS.brownLight,
    lineHeight: 18,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingVertical: 16,
    marginHorizontal: 16,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.gold,
  },
  statLabel: {
    fontSize: 12,
    color: COLORS.brownLight,
    marginTop: 2,
  },
  photosGrid: {
    paddingHorizontal: 12,
    paddingBottom: 100,
  },
  photoCard: {
    width: PHOTO_SIZE,
    height: PHOTO_SIZE,
    margin: 4,
    borderRadius: 12,
    overflow: 'hidden',
  },
  photoImage: {
    width: '100%',
    height: '100%',
  },
  photoOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
    paddingVertical: 4,
    paddingHorizontal: 6,
  },
  photoDate: {
    fontSize: 10,
    color: COLORS.white,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
  },
  emptyIconBg: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: `${COLORS.gold}15`,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.brown,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 14,
    color: COLORS.brownLight,
    textAlign: 'center',
    marginBottom: 24,
  },
  emptyAddBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.gold,
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: 12,
    gap: 8,
  },
  emptyAddText: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.white,
  },
  fab: {
    position: 'absolute',
    bottom: 100,
    right: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: COLORS.gold,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.brown,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  optionsOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  optionsSheet: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
    paddingBottom: 40,
  },
  optionsTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.brown,
    textAlign: 'center',
    marginBottom: 20,
  },
  optionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    gap: 14,
  },
  optionIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.cream,
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionLabel: {
    fontSize: 16,
    fontWeight: '500',
    color: COLORS.text,
  },
  optionHint: {
    fontSize: 13,
    color: COLORS.brownLight,
    marginTop: 2,
  },
  cancelBtn: {
    alignItems: 'center',
    paddingVertical: 16,
    marginTop: 8,
  },
  cancelText: {
    fontSize: 16,
    color: COLORS.brownLight,
  },
  viewerContainer: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.95)',
  },
  viewerHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 20,
    paddingTop: 50,
  },
  viewerImage: {
    flex: 1,
    width: '100%',
  },
  viewerInfo: {
    padding: 20,
    paddingBottom: 50,
    alignItems: 'center',
  },
  viewerDate: {
    fontSize: 14,
    color: COLORS.white,
  },
});

export default YatraPhotosScreen;
