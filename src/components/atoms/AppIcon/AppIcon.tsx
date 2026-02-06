/**
 * Centralized Icon System for Palayaachyuta App
 * 
 * Uses Feather icons for minimal, elegant UI with MaterialCommunityIcons
 * as fallback for brand logos and spiritual/religious icons.
 */
import React from 'react';
import { StyleProp, ViewStyle } from 'react-native';
import FeatherIcon from 'react-native-vector-icons/Feather';
import MaterialIcon from 'react-native-vector-icons/MaterialCommunityIcons';

export type IconFamily = 'feather' | 'material';

interface AppIconProps {
  name: string;
  size?: number;
  color?: string;
  style?: StyleProp<ViewStyle>;
}

// Map common icon names to Feather equivalents
const FEATHER_ICON_MAP: Record<string, string> = {
  // Navigation
  'arrow-left': 'arrow-left',
  'arrow-right': 'arrow-right',
  'arrow-up': 'arrow-up',
  'arrow-down': 'arrow-down',
  'chevron-left': 'chevron-left',
  'chevron-right': 'chevron-right',
  'chevron-up': 'chevron-up',
  'chevron-down': 'chevron-down',
  'x': 'x',
  'close': 'x',
  'menu': 'menu',
  
  // Actions
  'check': 'check',
  'plus': 'plus',
  'minus': 'minus',
  'edit': 'edit-2',
  'trash': 'trash-2',
  'share': 'share-2',
  'share-variant': 'share-2',
  'refresh': 'refresh-cw',
  'search': 'search',
  'magnify': 'search',
  'filter': 'filter',
  'settings': 'settings',
  'logout': 'log-out',
  'login': 'log-in',
  
  // Media
  'play': 'play',
  'play-circle': 'play-circle',
  'pause': 'pause',
  'image': 'image',
  'image-multiple': 'image',
  'camera': 'camera',
  'video': 'video',
  'mic': 'mic',
  'microphone': 'mic',
  'volume': 'volume-2',
  
  // Communication
  'phone': 'phone',
  'phone-call': 'phone-call',
  'mail': 'mail',
  'email': 'mail',
  'message': 'message-circle',
  'send': 'send',
  
  // Location
  'map': 'map',
  'map-pin': 'map-pin',
  'map-marker': 'map-pin',
  'navigation': 'navigation',
  'compass': 'compass',
  'home': 'home',
  'building': 'briefcase',
  'city': 'briefcase',
  
  // User
  'user': 'user',
  'account': 'user',
  'users': 'users',
  'account-group': 'users',
  
  // Time/Calendar
  'calendar': 'calendar',
  'calendar-check': 'calendar',
  'calendar-clock': 'calendar',
  'clock': 'clock',
  
  // Status
  'check-circle': 'check-circle',
  'alert-circle': 'alert-circle',
  'info': 'info',
  'help-circle': 'help-circle',
  'help-circle-outline': 'help-circle',
  'alert-triangle': 'alert-triangle',
  
  // UI Elements
  'star': 'star',
  'heart': 'heart',
  'bookmark': 'bookmark',
  'tag': 'tag',
  'link': 'link',
  'external-link': 'external-link',
  'download': 'download',
  'upload': 'upload',
  'file': 'file',
  'folder': 'folder',
  'copy': 'copy',
  'eye': 'eye',
  'eye-off': 'eye-off',
  'lock': 'lock',
  'unlock': 'unlock',
  'globe': 'globe',
  'web': 'globe',
  
  // Misc
  'sun': 'sun',
  'moon': 'moon',
  'award': 'award',
  'trophy': 'award',
  'trophy-variant': 'award',
  'zap': 'zap',
  'fire': 'zap',
  'gift': 'gift',
  'bell': 'bell',
  'lightbulb': 'sun',
  'lightbulb-on': 'sun',
  'book': 'book',
  'book-open': 'book-open',
  'layers': 'layers',
  'grid': 'grid',
  'list': 'list',
  'more-horizontal': 'more-horizontal',
  'more-vertical': 'more-vertical',
  
  // Arrows with circles
  'arrow-up-circle': 'arrow-up-circle',
  'arrow-down-circle': 'arrow-down-circle',
  'arrow-left-circle': 'arrow-left-circle',
  'arrow-right-circle': 'arrow-right-circle',
  
  // Close variants
  'close-circle': 'x-circle',
  'x-circle': 'x-circle',
};

// Icons that must use MaterialCommunityIcons (brands, religious, special)
const MATERIAL_ONLY_ICONS = new Set([
  // Brands
  'facebook',
  'youtube',
  'instagram',
  'twitter',
  'whatsapp',
  'google',
  'google-maps',
  
  // Religious/Spiritual
  'om',
  'hands-pray',
  'star-david',
  'church',
  'temple',
  
  // Special/Unique
  'bank',
  'podium',
  'weather-sunny',
  'weather-night',
  'moon-waning-crescent',
  'account-off',
  'map-marker-off',
  'image-off-outline',
]);

/**
 * Smart Icon component that uses Feather for minimal UI icons
 * and MaterialCommunityIcons for brands/religious icons
 */
export const AppIcon: React.FC<AppIconProps> = ({
  name,
  size = 24,
  color = '#000',
  style,
}) => {
  // Force MaterialCommunityIcons for specific icons
  if (MATERIAL_ONLY_ICONS.has(name)) {
    return <MaterialIcon name={name} size={size} color={color} style={style} />;
  }
  
  // Try to map to Feather icon
  const featherName = FEATHER_ICON_MAP[name];
  if (featherName) {
    return <FeatherIcon name={featherName} size={size} color={color} style={style} />;
  }
  
  // Fallback to MaterialCommunityIcons for unmapped icons
  return <MaterialIcon name={name} size={size} color={color} style={style} />;
};

/**
 * Direct Feather icon access
 */
export const Feather: React.FC<AppIconProps> = ({
  name,
  size = 24,
  color = '#000',
  style,
}) => {
  return <FeatherIcon name={name} size={size} color={color} style={style} />;
};

/**
 * Direct Material icon access (for brands/religious)
 */
export const Material: React.FC<AppIconProps> = ({
  name,
  size = 24,
  color = '#000',
  style,
}) => {
  return <MaterialIcon name={name} size={size} color={color} style={style} />;
};

// Re-export for convenience
export { FeatherIcon, MaterialIcon };
export default AppIcon;
