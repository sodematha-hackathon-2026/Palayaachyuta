// Branch/Matha Locations Data

export interface MathaBranch {
  id: string;
  name: string;
  nameKannada: string;
  address: string;
  addressKannada?: string;
  city: string;
  state: string;
  pincode?: string;
  phone: string[];
  email?: string;
  latitude: number;
  longitude: number;
  type: 'main' | 'branch' | 'pro';
}

export interface PublicRelationsOfficer {
  id: string;
  name: string;
  phone: string[];
  region: string;
  regionKannada?: string;
  address?: string;
}

// Main Matha Branches
export const mathaBranches: MathaBranch[] = [
  {
    id: 'sode-main',
    name: 'Sri Sode Vadiraja Matha - Sode (Main)',
    nameKannada: 'ಶ್ರೀ ಸೋದೆ ವಾದಿರಾಜ ಮಠ - ಸೋದೆ (ಮುಖ್ಯ)',
    address: 'Sonda, Sirsi Taluk, Uttara Kannada District',
    city: 'Sonda',
    state: 'Karnataka',
    pincode: '581340',
    phone: ['+91 9483357005', '+91 8277123333'],
    email: 'office@sodematha.in',
    latitude: 14.4547,
    longitude: 74.7127,
    type: 'main',
  },
  {
    id: 'udupi-branch',
    name: 'Sri Sode Vadiraja Matha - Udupi',
    nameKannada: 'ಶ್ರೀ ಸೋದೆ ವಾದಿರಾಜ ಮಠ - ಉಡುಪಿ',
    address: 'Car Street, Udupi',
    city: 'Udupi',
    state: 'Karnataka',
    pincode: '576101',
    phone: ['+91 820 2524004'],
    latitude: 13.34034,
    longitude: 74.75271,
    type: 'branch',
  },
  {
    id: 'gokarna-branch',
    name: 'Sri Sode Vadiraja Matha - Gokarna',
    nameKannada: 'ಶ್ರೀ ಸೋದೆ ವಾದಿರಾಜ ಮಠ - ಗೋಕರ್ಣ',
    address: 'Gokarna, Uttara Kannada District',
    city: 'Gokarna',
    state: 'Karnataka',
    pincode: '581326',
    phone: ['+91 9449640074', '+91 8386 25785'],
    latitude: 14.5479,
    longitude: 74.3188,
    type: 'branch',
  },
];

// Public Relations Officers
export const publicRelationsOfficers: PublicRelationsOfficer[] = [
  {
    id: 'pro-blr-1',
    name: 'Shri Manjunatha Hatwar',
    phone: ['+91 94482 24633', '+91 8618 532637'],
    region: 'Bangalore',
    regionKannada: 'ಬೆಂಗಳೂರು',
    address: '3rd Cross, Arehalli, S K V Paradise, No.302, Ittamadu Main Road, Bangalore - 560061',
  },
  {
    id: 'pro-blr-2',
    name: 'Shri Vasudev G',
    phone: ['+91 97310 55695'],
    region: 'Bangalore',
    regionKannada: 'ಬೆಂಗಳೂರು',
  },
  {
    id: 'pro-blr-3',
    name: 'Shri Sudhanva G M',
    phone: ['+91 98450 55006'],
    region: 'Bangalore',
    regionKannada: 'ಬೆಂಗಳೂರು',
  },
  {
    id: 'pro-blr-4',
    name: 'Shri Nagaraj D Jannu',
    phone: ['+91 93412 39838'],
    region: 'Bangalore',
    regionKannada: 'ಬೆಂಗಳೂರು',
  },
  {
    id: 'pro-mys',
    name: 'Shri Shrinivas B V',
    phone: ['+91 98865 45993'],
    region: 'Mysore',
    regionKannada: 'ಮೈಸೂರು',
  },
  {
    id: 'pro-hubli',
    name: 'Shri Girish Raikar',
    phone: ['+91 99801 97166'],
    region: 'Hubli and Dharwad',
    regionKannada: 'ಹುಬ್ಬಳ್ಳಿ ಮತ್ತು ಧಾರವಾಡ',
  },
  {
    id: 'pro-blr-other',
    name: 'Shri Adaviraya Uttanuru',
    phone: ['+91 94484 49333'],
    region: 'Bangalore and Other Cities of Karnataka',
    regionKannada: 'ಬೆಂಗಳೂರು ಮತ್ತು ಕರ್ನಾಟಕದ ಇತರ ನಗರಗಳು',
  },
  {
    id: 'pro-tumkur',
    name: 'Shri Kishore Bhat',
    phone: ['+91 99169 40151', '+91 78923 78840'],
    region: 'Tumakuru',
    regionKannada: 'ತುಮಕೂರು',
  },
  {
    id: 'pro-hyd',
    name: 'Shri Shripad',
    phone: ['+91 94400 12345'],
    region: 'NarayanPet, Hyderabad, AP and Telangana',
    regionKannada: 'ನಾರಾಯಣಪೇಟೆ, ಹೈದರಾಬಾದ್, ಆಂಧ್ರಪ್ರದೇಶ ಮತ್ತು ತೆಲಂಗಾಣ',
  },
];

// Contact Information
export const contactInfo = {
  mainPhone: '+91 948 335 7005',
  mainEmail: 'office@sodematha.in',
  email: 'office@sodematha.in',
  whatsapp: '+919483357005',
  website: 'https://www.sodematha.in',
  socialMedia: {
    facebook: 'https://www.facebook.com/SodeMatha/',
    twitter: 'https://twitter.com/sodematha',
    instagram: 'https://www.instagram.com/sodematha/',
    youtube: 'https://www.youtube.com/@sodematha',
  },
};
