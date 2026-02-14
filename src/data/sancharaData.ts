// Pontiff Sanchara (Travel/Tour) Data
// Tracking the pontiff's current location and upcoming visits

export interface SancharaLocation {
  id: string;
  placeName: string;
  placeNameKannada: string;
  address: string;
  city: string;
  state: string;
  startDate: string; // ISO date string
  endDate?: string;
  activities: string[];
  contactPerson?: string;
  contactPhone?: string;
  isCurrentLocation: boolean;
  coordinates?: {
    latitude: number;
    longitude: number;
  };
}

export interface UpcomingEvent {
  id: string;
  title: string;
  titleKannada: string;
  date: string;
  time?: string;
  location: string;
  locationKannada: string;
  description?: string;
  eventType: 'pooja' | 'pravachan' | 'visit' | 'function' | 'aradhana';
}

// Mock data - will be replaced with API data
export const currentLocation: SancharaLocation = {
  id: 'loc-1',
  placeName: 'Sri Sode Vadiraja Matha (Main)',
  placeNameKannada: 'ಶ್ರೀ ಸೋದೆ ವಾದಿರಾಜ ಮಠ (ಮುಖ್ಯ)',
  address: 'Sonde, Savanur Taluk',
  city: 'Haveri District',
  state: 'Karnataka',
  startDate: '2025-01-15',
  activities: ['Daily Pooja', 'Bhiksha', 'Pravachan'],
  isCurrentLocation: true,
  coordinates: {
    latitude: 14.9706,
    longitude: 75.3344,
  },
};

export const upcomingLocations: SancharaLocation[] = [
  {
    id: 'loc-2',
    placeName: 'Bangalore Sode Matha',
    placeNameKannada: 'ಬೆಂಗಳೂರು ಸೋದೆ ಮಠ',
    address: 'Malleshwaram',
    city: 'Bangalore',
    state: 'Karnataka',
    startDate: '2025-02-01',
    endDate: '2025-02-10',
    activities: ['Special Pooja', 'Bhiksha', 'Devotee Meetings', 'Pravachan'],
    contactPerson: 'Sri Ramachandra Achar',
    contactPhone: '+91 98450 12345',
    isCurrentLocation: false,
    coordinates: {
      latitude: 13.0012,
      longitude: 77.5645,
    },
  },
  {
    id: 'loc-3',
    placeName: 'Mumbai Sode Matha',
    placeNameKannada: 'ಮುಂಬೈ ಸೋದೆ ಮಠ',
    address: 'Matunga',
    city: 'Mumbai',
    state: 'Maharashtra',
    startDate: '2025-02-15',
    endDate: '2025-02-22',
    activities: ['Pooja', 'Community Programs', 'Pravachan'],
    contactPerson: 'Sri Krishna Bhat',
    contactPhone: '+91 98765 43210',
    isCurrentLocation: false,
    coordinates: {
      latitude: 19.0228,
      longitude: 72.8561,
    },
  },
  {
    id: 'loc-4',
    placeName: 'Udupi Sri Krishna Matha',
    placeNameKannada: 'ಉಡುಪಿ ಶ್ರೀ ಕೃಷ್ಣ ಮಠ',
    address: 'Car Street, Udupi',
    city: 'Udupi',
    state: 'Karnataka',
    startDate: '2025-03-01',
    endDate: '2025-03-05',
    activities: ['Paryaya Visit', 'Krishna Darshan', 'Pooja'],
    isCurrentLocation: false,
    coordinates: {
      latitude: 13.3416,
      longitude: 74.7517,
    },
  },
];

export const upcomingEvents: UpcomingEvent[] = [
  {
    id: 'evt-1',
    title: 'Makara Sankranti Special Pooja',
    titleKannada: 'ಮಕರ ಸಂಕ್ರಾಂತಿ ವಿಶೇಷ ಪೂಜೆ',
    date: '2025-01-15',
    time: '06:00 AM',
    location: 'Sonde Main Matha',
    locationKannada: 'ಸೋಂದೆ ಮುಖ್ಯ ಮಠ',
    description: 'Special Makara Sankranti celebrations with Ratha Utsava',
    eventType: 'pooja',
  },
  {
    id: 'evt-2',
    title: 'Bhagavata Saptaha Pravachan',
    titleKannada: 'ಭಾಗವತ ಸಪ್ತಾಹ ಪ್ರವಚನ',
    date: '2025-02-02',
    time: '05:00 PM',
    location: 'Bangalore Matha',
    locationKannada: 'ಬೆಂಗಳೂರು ಮಠ',
    description: 'Seven-day discourse on Bhagavata Purana',
    eventType: 'pravachan',
  },
  {
    id: 'evt-3',
    title: 'Maha Shivaratri',
    titleKannada: 'ಮಹಾ ಶಿವರಾತ್ರಿ',
    date: '2025-02-26',
    time: '06:00 PM',
    location: 'Mumbai Matha',
    locationKannada: 'ಮುಂಬೈ ಮಠ',
    eventType: 'pooja',
  },
  {
    id: 'evt-4',
    title: 'Vadiraja Aradhana Mahotsava',
    titleKannada: 'ವಾದಿರಾಜ ಆರಾಧನಾ ಮಹೋತ್ಸವ',
    date: '2025-03-10',
    time: '05:00 AM',
    location: 'Sonde Main Matha',
    locationKannada: 'ಸೋಂದೆ ಮುಖ್ಯ ಮಠ',
    description: 'Annual Aradhana celebrations of Sri Vadiraja Tirtha',
    eventType: 'aradhana',
  },
];

export const sancharaInfo = {
  title: 'Pontiff Sanchara',
  titleKannada: 'ಶ್ರೀಪಾದರ ಸಂಚಾರ',
  currentPontiff: 'H.H. Sri Vishwapriya Tirtha Swamiji',
  currentPontiffKannada: 'ಶ್ರೀ ಶ್ರೀ ವಿಶ್ವಪ್ರಿಯ ತೀರ್ಥ ಶ್ರೀಪಾದಂಗಳವರು',
  description: 'Track the current location and upcoming visits of our beloved Pontiff.',
  descriptionKannada: 'ಶ್ರೀಗಳವರ ಪ್ರಸ್ತುತ ಸ್ಥಳ ಮತ್ತು ಮುಂದಿನ ಭೇಟಿಗಳನ್ನು ತಿಳಿಯಿರಿ.',
};
