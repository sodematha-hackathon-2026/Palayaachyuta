/**
 * Gallery Service for Sode Matha
 * Handles gallery albums and photos
 * 
 * HYBRID APPROACH:
 * 1. Try Spring Boot API first (PostgreSQL backed)
 * 2. Fall back to Firebase if API is down
 */

import firestore, { FirebaseFirestoreTypes } from '@react-native-firebase/firestore';
import { apiClient } from './api/client';
import { API_CONFIG } from './api/config';

export interface GalleryImage {
  id: string;
  url: string;
  thumbnailUrl?: string;
  title?: string;
  caption?: string;
  category: 'temple' | 'festival' | 'guru' | 'events' | 'visit';
  albumId?: string;
  order?: number;
  createdAt: Date;
  updatedAt?: Date;
}

export interface GalleryAlbum {
  id: string;
  title: string;
  titleKannada?: string;
  description?: string;
  coverImage: string;
  category: 'temple' | 'festival' | 'guru' | 'events' | 'visit';
  mediaCount: number;
  eventDate?: Date;
  isPublished: boolean;
  createdAt: Date;
  updatedAt?: Date;
}

class GalleryService {
  private readonly albumsCollection = 'galleryAlbums';
  private readonly imagesCollection = 'gallery';

  /**
   * Get all published albums - tries Spring Boot API first
   */
  async getAlbums(): Promise<GalleryAlbum[]> {
    try {
      // Try Spring Boot API first
      try {
        const response = await apiClient.get<{ content: GalleryAlbum[] }>(
          `${API_CONFIG.ENDPOINTS.GALLERY}/albums`,
          undefined,
          false
        );
        
        if (response.success && response.data?.content) {
          console.log('Gallery albums loaded from Spring Boot API');
          return response.data.content.map(album => ({
            ...album,
            eventDate: album.eventDate ? new Date(album.eventDate) : undefined,
            createdAt: new Date(album.createdAt),
            updatedAt: album.updatedAt ? new Date(album.updatedAt) : undefined,
          }));
        }
      } catch (apiError: unknown) {
        // API unavailable - expected when backend is down
        console.log('Spring Boot API not available for gallery, falling back to Firebase', apiError instanceof Error ? apiError.message : '');
      }

      // Fallback: Firebase
      const snapshot = await firestore()
        .collection(this.albumsCollection)
        .where('isPublished', '==', true)
        .orderBy('eventDate', 'desc')
        .get();

      return snapshot.docs.map(doc => this.mapDocToAlbum(doc));
    } catch (error) {
      console.error('Error fetching albums:', error);
      return [];
    }
  }

  /**
   * Get albums by category - tries Spring Boot API first
   */
  async getAlbumsByCategory(category: string): Promise<GalleryAlbum[]> {
    try {
      // Try Spring Boot API first
      try {
        const response = await apiClient.get<{ content: GalleryAlbum[] }>(
          `${API_CONFIG.ENDPOINTS.GALLERY}/albums?category=${category}`,
          undefined,
          false
        );
        
        if (response.success && response.data?.content) {
          return response.data.content.map(album => ({
            ...album,
            eventDate: album.eventDate ? new Date(album.eventDate) : undefined,
            createdAt: new Date(album.createdAt),
            updatedAt: album.updatedAt ? new Date(album.updatedAt) : undefined,
          }));
        }
      } catch (apiError: unknown) {
        // API unavailable - expected when backend is down
        console.log('Falling back to Firebase for gallery category', apiError instanceof Error ? apiError.message : '');
      }

      // Fallback: Firebase
      const snapshot = await firestore()
        .collection(this.albumsCollection)
        .where('isPublished', '==', true)
        .where('category', '==', category)
        .orderBy('eventDate', 'desc')
        .get();

      return snapshot.docs.map(doc => this.mapDocToAlbum(doc));
    } catch (error) {
      console.error('Error fetching albums by category:', error);
      return [];
    }
  }

  /**
   * Get all images (for flat gallery view) - tries Spring Boot API first
   */
  async getImages(limitCount: number = 50): Promise<GalleryImage[]> {
    try {
      // Try Spring Boot API first
      try {
        const response = await apiClient.get<{ content: GalleryImage[] }>(
          `${API_CONFIG.ENDPOINTS.GALLERY}/images?size=${limitCount}`,
          undefined,
          false
        );
        
        if (response.success && response.data?.content) {
          console.log('Gallery images loaded from Spring Boot API');
          return response.data.content.map(image => ({
            ...image,
            createdAt: new Date(image.createdAt),
            updatedAt: image.updatedAt ? new Date(image.updatedAt) : undefined,
          }));
        }
      } catch (apiError: unknown) {
        // API unavailable - expected when backend is down
        console.log('Falling back to Firebase for gallery images', apiError instanceof Error ? apiError.message : '');
      }

      // Fallback: Firebase
      const snapshot = await firestore()
        .collection(this.imagesCollection)
        .orderBy('createdAt', 'desc')
        .limit(limitCount)
        .get();

      return snapshot.docs.map(doc => this.mapDocToImage(doc));
    } catch (error) {
      console.error('Error fetching images:', error);
      return [];
    }
  }

  /**
   * Get images by category
   */
  async getImagesByCategory(category: string, limitCount: number = 50): Promise<GalleryImage[]> {
    try {
      const snapshot = await firestore()
        .collection(this.imagesCollection)
        .where('category', '==', category)
        .orderBy('createdAt', 'desc')
        .limit(limitCount)
        .get();

      return snapshot.docs.map(doc => this.mapDocToImage(doc));
    } catch (error) {
      console.error('Error fetching images by category:', error);
      return [];
    }
  }

  /**
   * Get images for a specific album
   */
  async getAlbumImages(albumId: string): Promise<GalleryImage[]> {
    try {
      const snapshot = await firestore()
        .collection(this.imagesCollection)
        .where('albumId', '==', albumId)
        .orderBy('order')
        .get();

      return snapshot.docs.map(doc => this.mapDocToImage(doc));
    } catch (error) {
      console.error('Error fetching album images:', error);
      return [];
    }
  }

  /**
   * Subscribe to real-time gallery updates
   */
  subscribeToImages(
    callback: (images: GalleryImage[]) => void,
    limitCount: number = 50
  ): () => void {
    return firestore()
      .collection(this.imagesCollection)
      .orderBy('createdAt', 'desc')
      .limit(limitCount)
      .onSnapshot(
        snapshot => {
          const images = snapshot.docs.map(doc => this.mapDocToImage(doc));
          callback(images);
        },
        error => {
          console.error('Gallery subscription error:', error);
        }
      );
  }

  /**
   * Subscribe to real-time album updates
   */
  subscribeToAlbums(
    callback: (albums: GalleryAlbum[]) => void
  ): () => void {
    return firestore()
      .collection(this.albumsCollection)
      .where('isPublished', '==', true)
      .orderBy('eventDate', 'desc')
      .onSnapshot(
        snapshot => {
          const albums = snapshot.docs.map(doc => this.mapDocToAlbum(doc));
          callback(albums);
        },
        error => {
          console.error('Albums subscription error:', error);
        }
      );
  }

  private mapDocToAlbum(doc: FirebaseFirestoreTypes.QueryDocumentSnapshot): GalleryAlbum {
    const data = doc.data();
    return {
      id: doc.id,
      title: data.title || '',
      titleKannada: data.titleKannada,
      description: data.description,
      coverImage: data.coverImage || data.url || '',
      category: data.category || 'temple',
      mediaCount: data.mediaCount || 0,
      eventDate: data.eventDate?.toDate(),
      isPublished: data.isPublished !== false,
      createdAt: data.createdAt?.toDate() || new Date(),
      updatedAt: data.updatedAt?.toDate(),
    };
  }

  private mapDocToImage(doc: FirebaseFirestoreTypes.QueryDocumentSnapshot): GalleryImage {
    const data = doc.data();
    return {
      id: doc.id,
      url: data.url || '',
      thumbnailUrl: data.thumbnailUrl,
      title: data.title,
      caption: data.caption,
      category: data.category || 'temple',
      albumId: data.albumId,
      order: data.order || 0,
      createdAt: data.createdAt?.toDate() || new Date(),
      updatedAt: data.updatedAt?.toDate(),
    };
  }
}

export const galleryService = new GalleryService();
