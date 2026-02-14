/**
 * News Service for Sode Matha
 * Handles news/announcements
 * 
 * HYBRID APPROACH:
 * 1. Try Spring Boot API first (PostgreSQL backed)
 * 2. Fall back to Firebase if API is down
 */

import firestore from '@react-native-firebase/firestore';
import { apiClient } from './api/client';
import { API_CONFIG } from './api/config';

export interface NewsItem {
  id: string;
  title: string;
  content: string;
  summary?: string;
  imageUrl?: string;
  category: 'announcement' | 'event' | 'news' | 'update';
  priority: 'high' | 'normal' | 'low';
  isPublished: boolean;
  publishedAt: Date;
  createdAt: Date;
  updatedAt: Date;
  createdBy: string;
  tags?: string[];
  viewCount?: number;
}

export interface CreateNewsInput {
  title: string;
  content: string;
  summary?: string;
  imageUrl?: string;
  category: 'announcement' | 'event' | 'news' | 'update';
  priority: 'high' | 'normal' | 'low';
  isPublished: boolean;
  tags?: string[];
}

class NewsService {
  private readonly collection = 'news';

  /**
   * Get all published news items - tries Spring Boot API first
   */
  async getPublishedNews(limitCount: number = 20): Promise<NewsItem[]> {
    try {
      // Try Spring Boot API first
      try {
        const response = await apiClient.get<{ content: NewsItem[] }>(
          `${API_CONFIG.ENDPOINTS.ANNOUNCEMENTS}?size=${limitCount}&active=true`,
          undefined,
          false
        );
        
        if (response.success && response.data?.content) {
          console.log('News loaded from Spring Boot API');
          return response.data.content.map(item => ({
            ...item,
            publishedAt: new Date(item.publishedAt),
            createdAt: new Date(item.createdAt),
            updatedAt: new Date(item.updatedAt),
          }));
        }
      } catch (apiError: unknown) {
        // API unavailable - expected when backend is down
        console.log('Spring Boot API not available for news, falling back to Firebase', apiError instanceof Error ? apiError.message : '');
      }

      // Fallback: Firebase
      const snapshot = await firestore()
        .collection(this.collection)
        .where('isPublished', '==', true)
        .orderBy('publishedAt', 'desc')
        .limit(limitCount)
        .get();

      return snapshot.docs.map(doc => this.mapDocToNews(doc));
    } catch (error) {
      console.error('Error fetching news:', error);
      return [];
    }
  }

  /**
   * Get news by category
   */
  async getNewsByCategory(category: string, limitCount: number = 20): Promise<NewsItem[]> {
    try {
      const snapshot = await firestore()
        .collection(this.collection)
        .where('isPublished', '==', true)
        .where('category', '==', category)
        .orderBy('publishedAt', 'desc')
        .limit(limitCount)
        .get();

      return snapshot.docs.map(doc => this.mapDocToNews(doc));
    } catch (error) {
      console.error('Error fetching news by category:', error);
      return [];
    }
  }

  /**
   * Get single news item by ID
   */
  async getNewsById(id: string): Promise<NewsItem | null> {
    try {
      const doc = await firestore()
        .collection(this.collection)
        .doc(id)
        .get();

      if (!doc.exists) {
        return null;
      }

      // Increment view count
      await firestore()
        .collection(this.collection)
        .doc(id)
        .update({
          viewCount: firestore.FieldValue.increment(1),
        });

      return this.mapDocToNews(doc);
    } catch (error) {
      console.error('Error fetching news by ID:', error);
      return null;
    }
  }

  /**
   * Get latest announcements (high priority)
   */
  async getLatestAnnouncements(limitCount: number = 5): Promise<NewsItem[]> {
    try {
      const snapshot = await firestore()
        .collection(this.collection)
        .where('isPublished', '==', true)
        .where('category', '==', 'announcement')
        .orderBy('publishedAt', 'desc')
        .limit(limitCount)
        .get();

      return snapshot.docs.map(doc => this.mapDocToNews(doc));
    } catch (error) {
      console.error('Error fetching announcements:', error);
      return [];
    }
  }

  /**
   * Create new news item (Admin only)
   */
  async createNews(input: CreateNewsInput, userId: string): Promise<NewsItem | null> {
    try {
      const now = new Date();
      const newsData = {
        ...input,
        publishedAt: input.isPublished ? now : null,
        createdAt: now,
        updatedAt: now,
        createdBy: userId,
        viewCount: 0,
      };

      const docRef = await firestore()
        .collection(this.collection)
        .add(newsData);

      return {
        id: docRef.id,
        ...newsData,
        publishedAt: newsData.publishedAt || now,
      } as NewsItem;
    } catch (error) {
      console.error('Error creating news:', error);
      return null;
    }
  }

  /**
   * Update news item (Admin only)
   */
  async updateNews(id: string, updates: Partial<CreateNewsInput>): Promise<boolean> {
    try {
      const updateData: any = {
        ...updates,
        updatedAt: new Date(),
      };

      // If publishing for the first time, set publishedAt
      if (updates.isPublished) {
        const doc = await firestore().collection(this.collection).doc(id).get();
        const docExists = Boolean(doc.exists); // eslint-disable-line @typescript-eslint/no-unnecessary-condition
        if (docExists) {
          const docData = doc.data();
          if (docData && !docData.publishedAt) {
            updateData.publishedAt = new Date();
          }
        }
      }

      await firestore()
        .collection(this.collection)
        .doc(id)
        .update(updateData);

      return true;
    } catch (error) {
      console.error('Error updating news:', error);
      return false;
    }
  }

  /**
   * Delete news item (Admin only)
   */
  async deleteNews(id: string): Promise<boolean> {
    try {
      await firestore()
        .collection(this.collection)
        .doc(id)
        .delete();

      return true;
    } catch (error) {
      console.error('Error deleting news:', error);
      return false;
    }
  }

  /**
   * Get all news for admin (including unpublished)
   */
  async getAllNewsForAdmin(): Promise<NewsItem[]> {
    try {
      const snapshot = await firestore()
        .collection(this.collection)
        .orderBy('createdAt', 'desc')
        .get();

      return snapshot.docs.map(doc => this.mapDocToNews(doc));
    } catch (error) {
      console.error('Error fetching all news:', error);
      return [];
    }
  }

  /**
   * Map Firestore document to NewsItem
   */
  private mapDocToNews(doc: any): NewsItem {
    const data = doc.data();
    return {
      id: doc.id,
      title: data.title,
      content: data.content,
      summary: data.summary,
      imageUrl: data.imageUrl,
      category: data.category,
      priority: data.priority,
      isPublished: data.isPublished,
      publishedAt: data.publishedAt?.toDate() || new Date(),
      createdAt: data.createdAt?.toDate() || new Date(),
      updatedAt: data.updatedAt?.toDate() || new Date(),
      createdBy: data.createdBy,
      tags: data.tags,
      viewCount: data.viewCount || 0,
    };
  }

  /**
   * Subscribe to news updates (real-time)
   */
  subscribeToNews(
    callback: (news: NewsItem[]) => void,
    limitCount: number = 20
  ): () => void {
    return firestore()
      .collection(this.collection)
      .where('isPublished', '==', true)
      .orderBy('publishedAt', 'desc')
      .limit(limitCount)
      .onSnapshot(
        snapshot => {
          const news = snapshot.docs.map(doc => this.mapDocToNews(doc));
          callback(news);
        },
        error => {
          console.error('News subscription error:', error);
        }
      );
  }
}

export const newsService = new NewsService();
