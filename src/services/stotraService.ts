import storage from '@react-native-firebase/storage';
import { Stotra } from '@/types';
import { stotrasData } from '@/data/stotras';
import { stotraApiService } from './api/stotraApiService';

/**
 * Service for managing stotras
 * HYBRID ARCHITECTURE:
 * - Fetches stotras from backend API when online
 * - Falls back to bundled data when offline
 * - Audio files can be bundled or in Firebase Storage (cloud)
 */
class StotraService {
  private cachedStotras: Stotra[] | null = null;
  private lastFetchTime: number = 0;
  private readonly CACHE_DURATION = 5 * 60 * 1000; // 5 minutes cache

  /**
   * Get all stotras (from API or local fallback)
   * @param category - Filter by category (stotra/song)
   * @returns List of all stotras
   */
  async getAllStotras(category?: 'stotra' | 'song'): Promise<Stotra[]> {
    let stotras: Stotra[];

    // Check cache validity
    const now = Date.now();
    if (this.cachedStotras && (now - this.lastFetchTime < this.CACHE_DURATION)) {
      stotras = this.cachedStotras;
    } else {
      try {
        // Try fetching from API
        const apiStotras = await stotraApiService.getAll();
        if (apiStotras && apiStotras.length > 0) {
          this.cachedStotras = apiStotras;
          this.lastFetchTime = now;
          stotras = apiStotras;
        } else {
          // Fallback to bundled data
          stotras = stotrasData;
        }
      } catch (error) {
        console.warn('Failed to fetch stotras from API, using bundled data:', error);
        stotras = stotrasData;
      }
    }

    // Filter by category if specified
    if (category) {
      stotras = stotras.filter(s => s.category === category);
    }

    // Sort: featured first, then alphabetically
    return stotras.sort((a, b) => {
      if (a.featured && !b.featured) return -1;
      if (!a.featured && b.featured) return 1;
      return a.title.localeCompare(b.title);
    });
  }

  /**
   * Search stotras by title, author, or category
   * @param searchQuery - Search string
   * @returns Matching stotras
   */
  async searchStotras(searchQuery: string): Promise<Stotra[]> {
    try {
      // Try API search first
      const results = await stotraApiService.search(searchQuery);
      if (results && results.length > 0) {
        return results;
      }
    } catch (error) {
      console.warn('API search failed, using local search:', error);
    }

    // Fallback to local search
    const allStotras = await this.getAllStotras();
    const query = searchQuery.toLowerCase();

    return allStotras.filter(
      stotra =>
        stotra.title.toLowerCase().includes(query) ||
        stotra.titleKannada.includes(searchQuery) ||
        stotra.titleSanskrit.includes(searchQuery) ||
        stotra.author.toLowerCase().includes(query) ||
        stotra.subcategory?.toLowerCase().includes(query)
    );
  }

  /**
   * Get stotra by ID
   * @param stotraId - Stotra ID
   * @returns Stotra details
   */
  async getStotraById(stotraId: string): Promise<Stotra | null> {
    try {
      // Try API first
      const stotra = await stotraApiService.getById(stotraId);
      if (stotra) {
        return stotra;
      }
    } catch (error) {
      console.warn(`API fetch for stotra ${stotraId} failed:`, error);
    }

    // Fallback to bundled data
    const stotra = stotrasData.find(s => s.id === stotraId);
    return stotra || null;
  }

  /**
   * Get featured stotras
   * @returns List of featured stotras
   */
  async getFeaturedStotras(): Promise<Stotra[]> {
    try {
      const featured = await stotraApiService.getFeatured();
      if (featured && featured.length > 0) {
        return featured;
      }
    } catch (error) {
      console.warn('Failed to fetch featured stotras from API:', error);
    }

    // Fallback to bundled data
    return stotrasData.filter(s => s.featured);
  }

  /**
   * Get stotras by category
   * @param category - Category to filter by
   * @returns List of stotras in category
   */
  async getStotrasByCategory(category: 'stotra' | 'song'): Promise<Stotra[]> {
    try {
      const stotras = await stotraApiService.getByCategory(category);
      if (stotras && stotras.length > 0) {
        return stotras;
      }
    } catch (error) {
      console.warn(`Failed to fetch ${category}s from API:`, error);
    }

    // Fallback
    return stotrasData.filter(s => s.category === category);
  }

  /**
   * Get available categories
   * @returns List of category names
   */
  async getCategories(): Promise<string[]> {
    try {
      return await stotraApiService.getCategories();
    } catch (error) {
      console.warn('Failed to fetch categories:', error);
      return ['stotra', 'song'];
    }
  }

  /**
   * Get available subcategories
   * @returns List of subcategory names
   */
  async getSubcategories(): Promise<string[]> {
    try {
      return await stotraApiService.getSubcategories();
    } catch (error) {
      console.warn('Failed to fetch subcategories:', error);
      const subs = new Set<string>();
      stotrasData.forEach(s => {
        if (s.subcategory) subs.add(s.subcategory);
      });
      return Array.from(subs);
    }
  }

  /**
   * Record play event for analytics
   * @param stotraId - Stotra ID
   */
  async recordPlay(stotraId: string): Promise<void> {
    try {
      await stotraApiService.recordPlay(stotraId);
    } catch (error) {
      console.warn(`Failed to record play for ${stotraId}:`, error);
    }
  }

  /**
   * Record download event for analytics
   * @param stotraId - Stotra ID
   */
  async recordDownload(stotraId: string): Promise<void> {
    try {
      await stotraApiService.recordDownload(stotraId);
    } catch (error) {
      console.warn(`Failed to record download for ${stotraId}:`, error);
    }
  }

  /**
   * Get audio download URL from Firebase Storage
   * Only for stotras that need cloud audio download
   * @param audioUrl - Audio path (e.g., 'audio/123.mp3')
   * @returns Download URL
   */
  async getAudioDownloadUrl(audioUrl: string): Promise<string> {
    try {
      // If bundled audio, return as-is (handled by audio player)
      if (audioUrl.startsWith('bundled://')) {
        return audioUrl;
      }

      // Get download URL from Firebase Storage
      const reference = storage().ref(audioUrl);
      return await reference.getDownloadURL();
    } catch (error) {
      console.error('Error getting audio URL:', error);
      throw new Error('Failed to get audio URL');
    }
  }

  /**
   * Clear cached stotras to force refresh
   */
  clearCache(): void {
    this.cachedStotras = null;
    this.lastFetchTime = 0;
  }

  /**
   * Get stotras updated since a given date (for sync)
   * @param since - Date to check updates from
   * @returns List of updated stotras
   */
  async getUpdatedStotras(since: Date): Promise<Stotra[]> {
    try {
      return await stotraApiService.getUpdatedSince(since);
    } catch (error) {
      console.warn('Failed to fetch updated stotras:', error);
      return [];
    }
  }
}

export const stotraService = new StotraService();

// Note: Backend URL configured in src/services/api/config.ts
// Stotras are fetched from backend API, with fallback to bundled data
// Audio files: bundled with app or stored in Firebase Storage
