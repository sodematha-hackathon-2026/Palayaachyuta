// Guru Images mapping - maps guru IDs to their local photo assets
import { ImageSourcePropType } from 'react-native';

// Image imports - require() must be used with static paths
const guruPhotos: Record<number, ImageSourcePropType> = {
  // Available guru photos from assets/photos/
  1: require('../../assets/photos/vishnuteertharu.jpeg'),
  2: require('../../assets/photos/template.jpeg'),
  3: require('../../assets/photos/template.jpeg'),
  4: require('../../assets/photos/template.jpeg'),
  5: require('../../assets/photos/template.jpeg'),
  6: require('../../assets/photos/template.jpeg'),
  7: require('../../assets/photos/template.jpeg'),
  8: require('../../assets/photos/template.jpeg'),
  9: require('../../assets/photos/template.jpeg'),
  10: require('../../assets/photos/template.jpeg'),
  11: require('../../assets/photos/template.jpeg'),
  12: require('../../assets/photos/template.jpeg'),
  13: require('../../assets/photos/Vedangatirtha.jpg'),
  14: require('../../assets/photos/template.jpeg'), // Vishwateertharu - no photo yet
  15: require('../../assets/photos/Vishwavandyatirtha-II.jpg'),
  16: require('../../assets/photos/template.jpeg'),
  17: require('../../assets/photos/template.jpeg'),
  18: require('../../assets/photos/Varadarajatirtha-I.jpg'),
  19: require('../../assets/photos/Vagishatirtha.jpg'),
  20: require('../../assets/photos/vadiraja.jpeg'),
  21: require('../../assets/photos/Vedavedyatirtha.jpg'),
  22: require('../../assets/photos/Vidyanidhitirtha.jpg'),
  23: require('../../assets/photos/Vedanidhitirtha.jpg'),
  24: require('../../assets/photos/Varadarajatirtha-II.jpg'),
  25: require('../../assets/photos/Vishwadhirajatirtha.jpg'),
  26: require('../../assets/photos/Vadivandyatirtha.jpg'),
  27: require('../../assets/photos/template.jpeg'), // Vishwadhishatirtha-II - no photo yet
  28: require('../../assets/photos/Vibudhavaryatirtha.jpg'),
  29: require('../../assets/photos/Vishwanidhitirtha.jpg'),
  30: require('../../assets/photos/Vishwadhishwaratirtha.jpg'),
  31: require('../../assets/photos/Vishweshatirtha.jpg'),
  32: require('../../assets/photos/Vishwapriyatirtha.jpg'),
  33: require('../../assets/photos/Vishwadhishatirtha.jpg'),
  34: require('../../assets/photos/Vishwendratirtha.jpg'),
  35: require('../../assets/photos/Vishwottamatirtha.jpg'),
  36: require('../../assets/photos/Vishwavallabhatirtha.jpg'),
};

/**
 * Get the photo source for a guru by their ID
 * @param guruId - The ID of the guru
 * @returns ImageSourcePropType if photo exists, undefined otherwise
 */
export const getGuruPhoto = (guruId: number): ImageSourcePropType | undefined => {
  return guruPhotos[guruId];
};

/**
 * Check if a guru has a local photo available
 * @param guruId - The ID of the guru
 * @returns true if photo exists
 */
export const hasGuruPhoto = (guruId: number): boolean => {
  return guruId in guruPhotos;
};

export default guruPhotos;
