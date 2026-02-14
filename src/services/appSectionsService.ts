/**
 * App Sections Service for Sode Matha
 * Controls which sections are enabled/disabled in the mobile app
 * 
 * HYBRID APPROACH:
 * 1. Try Spring Boot API first (PostgreSQL backed)
 * 2. Fall back to Firebase if API is down
 * 3. Cache locally for offline support
 */

import firestore from '@react-native-firebase/firestore';
import { storage } from '@/App';
import { apiClient } from './api/client';
import { API_CONFIG } from './api/config';

export interface AppSection {
  id: string;
  name: string;
  displayName: string;
  isEnabled: boolean;
  order: number;
  icon: string;
  description: string;
  lastModified: Date;
  modifiedBy: string;
}

const SECTIONS_CACHE_KEY = 'app_sections_cache';
const SECTIONS_CACHE_EXPIRY = 5 * 60 * 1000; // 5 minutes

class AppSectionsService {
  private readonly collection = 'appSections'; // Firebase collection (backup)
  private cachedSections: AppSection[] | null = null;
  private lastFetchTime: number = 0;

  /**
   * Get all app sections - tries Spring Boot API first, falls back to Firebase
   */
  async getSections(): Promise<AppSection[]> {
    try {
      // Check cache first
      const now = Date.now();
      if (this.cachedSections && now - this.lastFetchTime < SECTIONS_CACHE_EXPIRY) {
        return this.cachedSections;
      }

      // Try to get from local storage if offline
      const cachedData = storage.getString(SECTIONS_CACHE_KEY);
      if (cachedData) {
        const { sections, timestamp } = JSON.parse(cachedData);
        if (now - timestamp < SECTIONS_CACHE_EXPIRY) {
          this.cachedSections = sections;
          this.lastFetchTime = timestamp;
          return sections;
        }
      }

      // HYBRID: Try Spring Boot API first
      try {
        const response = await apiClient.get<AppSection[]>(
          API_CONFIG.ENDPOINTS.SECTIONS,
          undefined,
          false // public endpoint, no auth needed
        );
        
        if (response.success && response.data && Array.isArray(response.data)) {
          const sections = response.data;
          this.cachedSections = sections;
          this.lastFetchTime = now;
          storage.set(SECTIONS_CACHE_KEY, JSON.stringify({ sections, timestamp: now }));
          console.log('Sections loaded from Spring Boot API');
          return sections;
        }
      } catch (apiError: unknown) {
        // API unavailable - this is expected when backend is down, fall back to Firebase
        console.log('Spring Boot API not available, falling back to Firebase', apiError instanceof Error ? apiError.message : '');
      }

      // Fallback: Fetch from Firebase Firestore
      const snapshot = await firestore()
        .collection(this.collection)
        .orderBy('order')
        .get();

      const sections = snapshot.docs.map(doc => ({
        id: doc.id,
        name: doc.data().name || doc.id,
        displayName: doc.data().displayName || doc.data().name || doc.id,
        isEnabled: doc.data().isEnabled !== false,
        order: doc.data().order || 0,
        icon: doc.data().icon || 'grid',
        description: doc.data().description || '',
        lastModified: doc.data().lastModified?.toDate() || new Date(),
        modifiedBy: doc.data().modifiedBy || 'system',
      })) as AppSection[];

      // Update cache
      if (sections.length > 0) {
        this.cachedSections = sections;
        this.lastFetchTime = now;
        storage.set(SECTIONS_CACHE_KEY, JSON.stringify({ sections, timestamp: now }));
      }

      return sections.length > 0 ? sections : this.getDefaultSections();
    } catch (error) {
      console.error('Error fetching sections:', error);
      
      // Return cached data if available
      const cachedData = storage.getString(SECTIONS_CACHE_KEY);
      if (cachedData) {
        const { sections } = JSON.parse(cachedData);
        return sections;
      }
      
      return this.getDefaultSections();
    }
  }

  /**
   * Get enabled sections map
   */
  async getEnabledSectionsMap(): Promise<Record<string, boolean>> {
    const sections = await this.getSections();
    const map: Record<string, boolean> = {};
    
    sections.forEach(section => {
      map[section.name] = section.isEnabled;
    });
    
    return map;
  }

  /**
   * Check if a specific section is enabled
   */
  async isSectionEnabled(sectionName: string): Promise<boolean> {
    const sections = await this.getSections();
    const section = sections.find(s => s.name === sectionName);
    return section?.isEnabled ?? true;
  }

  /**
   * Subscribe to section changes (real-time)
   */
  subscribeToSections(callback: (sections: AppSection[]) => void): () => void {
    return firestore()
      .collection(this.collection)
      .orderBy('order')
      .onSnapshot(
        snapshot => {
          const sections = snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data(),
            lastModified: doc.data().lastModified?.toDate() || new Date(),
          })) as AppSection[];
          
          // Update cache
          this.cachedSections = sections;
          this.lastFetchTime = Date.now();
          storage.set(SECTIONS_CACHE_KEY, JSON.stringify({ 
            sections, 
            timestamp: this.lastFetchTime 
          }));
          
          callback(sections);
        },
        error => {
          console.error('Sections subscription error:', error);
        }
      );
  }

  /**
   * Clear cache (useful for testing)
   */
  clearCache(): void {
    this.cachedSections = null;
    this.lastFetchTime = 0;
    storage.delete(SECTIONS_CACHE_KEY);
  }

  /**
   * Get default sections (fallback)
   */
  private getDefaultSections(): AppSection[] {
    return [
      { id: 'home', name: 'home', displayName: 'Home', isEnabled: true, order: 0, icon: 'home', description: 'Home screen', lastModified: new Date(), modifiedBy: 'system' },
      { id: 'gallery', name: 'gallery', displayName: 'Gallery', isEnabled: true, order: 1, icon: 'images', description: 'Photo gallery', lastModified: new Date(), modifiedBy: 'system' },
      { id: 'artifacts', name: 'artifacts', displayName: 'Artifacts', isEnabled: true, order: 2, icon: 'gem', description: 'Temple artifacts', lastModified: new Date(), modifiedBy: 'system' },
      { id: 'sevas', name: 'sevas', displayName: 'Sevas', isEnabled: true, order: 3, icon: 'fire', description: 'Seva bookings', lastModified: new Date(), modifiedBy: 'system' },
      { id: 'news', name: 'news', displayName: 'News', isEnabled: true, order: 4, icon: 'newspaper', description: 'News & announcements', lastModified: new Date(), modifiedBy: 'system' },
      { id: 'panchanga', name: 'panchanga', displayName: 'Panchanga', isEnabled: true, order: 5, icon: 'calendar', description: 'Daily panchanga', lastModified: new Date(), modifiedBy: 'system' },
      { id: 'stotras', name: 'stotras', displayName: 'Stotras', isEnabled: true, order: 6, icon: 'music', description: 'Stotras & prayers', lastModified: new Date(), modifiedBy: 'system' },
      { id: 'branchDirectory', name: 'branchDirectory', displayName: 'Branch Directory', isEnabled: true, order: 7, icon: 'map', description: 'Branch locations', lastModified: new Date(), modifiedBy: 'system' },
      { id: 'contactUs', name: 'contactUs', displayName: 'Contact Us', isEnabled: true, order: 8, icon: 'phone', description: 'Contact information', lastModified: new Date(), modifiedBy: 'system' },
    ];
  }
}

export const appSectionsService = new AppSectionsService();
