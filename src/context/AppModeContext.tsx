import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

// App Modes
export type AppMode = 'normal' | 'paryaya' | 'chaturmasya';

// Mode-specific features
export interface ModeFeatures {
  // Paryaya specific (every 2 years at Udupi)
  paryayaCountdown: boolean;
  paryayaSchedule: boolean;
  paryayaLiveStream: boolean;
  specialPooja: boolean;
  
  // Chaturmasya specific (4 months monsoon retreat)
  chaturmasyaSchedule: boolean;
  dailyPravachan: boolean;
  specialSeva: boolean;
  vratNiyama: boolean;
  
  // Common enhanced features
  liveStream: boolean;
  dailyNotifications: boolean;
}

interface AppModeConfig {
  mode: AppMode;
  startDate?: string;
  endDate?: string;
  location?: string;
  locationKannada?: string;
}

interface AppModeContextType {
  currentMode: AppMode;
  modeConfig: AppModeConfig;
  features: ModeFeatures;
  setMode: (mode: AppMode, config?: Partial<AppModeConfig>) => void;
  isFeatureEnabled: (feature: keyof ModeFeatures) => boolean;
}

const STORAGE_KEY = '@app_mode';

// Default features for each mode
const getModeFeatures = (mode: AppMode): ModeFeatures => {
  const baseFeatures: ModeFeatures = {
    paryayaCountdown: false,
    paryayaSchedule: false,
    paryayaLiveStream: false,
    specialPooja: false,
    chaturmasyaSchedule: false,
    dailyPravachan: false,
    specialSeva: false,
    vratNiyama: false,
    liveStream: true,
    dailyNotifications: true,
  };

  switch (mode) {
    case 'paryaya':
      return {
        ...baseFeatures,
        paryayaCountdown: true,
        paryayaSchedule: true,
        paryayaLiveStream: true,
        specialPooja: true,
        liveStream: true,
      };
    
    case 'chaturmasya':
      return {
        ...baseFeatures,
        chaturmasyaSchedule: true,
        dailyPravachan: true,
        specialSeva: true,
        vratNiyama: true,
        dailyNotifications: true,
      };
    
    case 'normal':
    default:
      return baseFeatures;
  }
};

const defaultModeConfig: AppModeConfig = {
  mode: 'normal',
};

const AppModeContext = createContext<AppModeContextType | undefined>(undefined);

interface AppModeProviderProps {
  children: ReactNode;
}

export const AppModeProvider: React.FC<AppModeProviderProps> = ({ children }) => {
  const [modeConfig, setModeConfig] = useState<AppModeConfig>(defaultModeConfig);
  const [features, setFeatures] = useState<ModeFeatures>(getModeFeatures('normal'));

  // Load mode from storage on mount
  useEffect(() => {
    loadMode();
  }, []);

  const loadMode = async () => {
    try {
      const stored = await AsyncStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed: AppModeConfig = JSON.parse(stored);
        setModeConfig(parsed);
        setFeatures(getModeFeatures(parsed.mode));
      }
    } catch (error) {
      console.error('Error loading app mode:', error);
    }
  };

  const setMode = async (mode: AppMode, config?: Partial<AppModeConfig>) => {
    const newConfig: AppModeConfig = {
      ...modeConfig,
      ...config,
      mode,
    };
    
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newConfig));
      setModeConfig(newConfig);
      setFeatures(getModeFeatures(mode));
    } catch (error) {
      console.error('Error saving app mode:', error);
    }
  };

  const isFeatureEnabled = (feature: keyof ModeFeatures): boolean => {
    return features[feature];
  };

  const contextValue: AppModeContextType = {
    currentMode: modeConfig.mode,
    modeConfig,
    features,
    setMode,
    isFeatureEnabled,
  };

  return (
    <AppModeContext.Provider value={contextValue}>
      {children}
    </AppModeContext.Provider>
  );
};

export const useAppMode = (): AppModeContextType => {
  const context = useContext(AppModeContext);
  if (!context) {
    throw new Error('useAppMode must be used within an AppModeProvider');
  }
  return context;
};

// Mode display info
export const modeInfo: Record<AppMode, { 
  title: string; 
  titleKannada: string; 
  description: string;
  color: string;
  icon: string;
}> = {
  normal: {
    title: 'Normal',
    titleKannada: 'Normal',
    description: 'Standard features',
    color: '#4A3728',
    icon: 'calendar-check',
  },
  paryaya: {
    title: 'Paryaya',
    titleKannada: 'Paryaya',
    description: 'Paryaya Mahotsava features',
    color: '#D4AF37',
    icon: 'crown',
  },
  chaturmasya: {
    title: 'Chaturmasya',
    titleKannada: 'Chaturmasya',
    description: '4-month retreat features',
    color: '#FF6B35',
    icon: 'weather-sunset',
  },
};

export default AppModeContext;
