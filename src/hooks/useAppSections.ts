/**
 * useAppSections Hook
 * Fetches and manages app section visibility from Firebase
 */

import { useState, useEffect, useCallback } from 'react';
import { appSectionsService } from '@/services/appSectionsService';
import { storage } from '@/App';

interface SectionVisibility {
  home: boolean;
  parampara: boolean;
  sevas: boolean;
  news: boolean;
  gallery: boolean;
  calendar: boolean;
  donations: boolean;
  music: boolean;
  videos: boolean;
  branches: boolean;
  contact: boolean;
  quiz: boolean;
  stotra: boolean;
  library: boolean;
  vidwat: boolean;
  pontiff: boolean;
}

const defaultVisibility: SectionVisibility = {
  home: true,
  parampara: true,
  sevas: true,
  news: true,
  gallery: true,
  calendar: true,
  donations: true,
  music: true,
  videos: true,
  branches: true,
  contact: true,
  quiz: true,
  stotra: true,
  library: true,
  vidwat: true,
  pontiff: true,
};

const SECTIONS_VISIBILITY_KEY = 'sections_visibility_cache';

export const useAppSections = () => {
  const [sections, setSections] = useState<SectionVisibility>(defaultVisibility);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchSections = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      // Get from Firebase
      const enabledMap = await appSectionsService.getEnabledSectionsMap();
      
      // Merge with defaults (if section not in Firebase, show it by default)
      const newVisibility: SectionVisibility = {
        ...defaultVisibility,
        ...Object.keys(enabledMap).reduce((acc, key) => {
          acc[key as keyof SectionVisibility] = enabledMap[key];
          return acc;
        }, {} as Partial<SectionVisibility>),
      };

      setSections(newVisibility);
      
      // Cache locally
      storage.set(SECTIONS_VISIBILITY_KEY, JSON.stringify(newVisibility));
    } catch (err) {
      console.error('Error fetching sections:', err);
      setError('Failed to load sections');
      
      // Try to load from cache
      const cached = storage.getString(SECTIONS_VISIBILITY_KEY);
      if (cached) {
        setSections(JSON.parse(cached));
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    // Load cached first for instant display
    const cached = storage.getString(SECTIONS_VISIBILITY_KEY);
    if (cached) {
      try {
        setSections(JSON.parse(cached));
      } catch (e) {
        console.warn('Error loading cached sections:', e);
      }
    }

    // Then fetch fresh data
    fetchSections();
  }, [fetchSections]);

  const isSectionEnabled = useCallback(
    (sectionName: keyof SectionVisibility): boolean => {
      return sections[sectionName] ?? true;
    },
    [sections]
  );

  const refresh = useCallback(() => {
    return fetchSections();
  }, [fetchSections]);

  return {
    sections,
    loading,
    error,
    isSectionEnabled,
    refresh,
  };
};

/**
 * Simple hook to check a single section
 */
export const useSectionEnabled = (sectionName: keyof SectionVisibility): boolean => {
  const [enabled, setEnabled] = useState(true);

  useEffect(() => {
    const checkSection = async () => {
      const isEnabled = await appSectionsService.isSectionEnabled(sectionName);
      setEnabled(isEnabled);
    };
    checkSection();
  }, [sectionName]);

  return enabled;
};

export type { SectionVisibility };
