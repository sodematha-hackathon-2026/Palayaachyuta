# Sode Vadiraja Matha - App Structure & Features

## 📱 Navigation Structure

### Bottom Tabs (5 tabs)
| Tab | Screen | Status | Description |
|-----|--------|--------|-------------|
| 🏠 Home | `Home.tsx` | ✅ Complete | Main landing page with header, flash updates, quick actions, news |
| 📖 History | `HistoryScreen.tsx` | ✅ Complete | Matha history and Guru Parampara |
| 📅 Panchanga | `Panchanga.tsx` | ✅ Complete | Hindu calendar with language toggle (EN/KN/TU) |
| 🕉️ Stotra | `StotraListScreen.tsx` | ✅ Complete | Sacred hymns list with detail view |
| 📰 Feed | *Placeholder* | 🔜 Coming Soon | News feed, updates, announcements |

### Drawer Menu
| Menu Item | Screen | Status | Description |
|-----------|--------|--------|-------------|
| Home | `MainTabs` | ✅ Working | Navigate to home tab |
| Panchanga | `PanchangaTab` | ✅ Working | Hindu calendar |
| Stotras | `StotraTab` | ✅ Working | Hymns and prayers |
| History & Parampara | `HistoryTab` | ✅ Working | Matha history |
| Sevas | `SevasScreen.tsx` | ✅ Complete | Booking divine services |
| Gallery | `GalleryScreen.tsx` | ✅ Complete | Photo albums |
| Room Booking | `RoomBookingScreen.tsx` | ✅ Complete | Accommodation booking |
| Youth Quiz | `YouthQuizScreen.tsx` | ✅ Complete | Knowledge quiz with leaderboard |
| Branch Directory | `BranchDirectoryScreen.tsx` | ✅ Complete | Matha branches map |
| Devotee Registration | `DevoteeRegistrationScreen.tsx` | ✅ Complete | User registration |
| Contact Us | `ContactUsScreen.tsx` | ✅ Complete | Contact information |

### Stack Screens (Nested)
| Screen | Parent | Status | Description |
|--------|--------|--------|-------------|
| `GuruDetailScreen` | History | ✅ Complete | Individual guru biography |
| `AlbumDetailScreen` | Gallery | ✅ Complete | Photo album viewer |
| `ArtefactDetailScreen` | Artefacts | ✅ Complete | Artefact details |
| `StotraDetailScreen` | Stotra | ✅ Complete | Full stotra with audio |
| `DevoteeFormScreen` | Sevas | ✅ Complete | Booking form |
| `QuizPlayScreen` | YouthQuiz | ✅ Complete | Quiz gameplay |
| `NewsListScreen` | Feed | ✅ Complete | News articles list |

---

## 🎨 App Features

### 1. Home Screen
- **AppHeader**: Hamburger menu, search icon (language toggle DISABLED)
- **MathaHeader**: Logo and Swamiji photos
- **Flash Carousel**: Auto-scrolling updates/announcements
- **Quick Actions**: 4 buttons (Sevas, Gallery, Room Booking, Contact)
- **News Tiles**: Latest news articles grid
- **Darshan Timings**: Temple timings card
- **Social Media Bar**: Links to social platforms

### 2. Panchanga (Calendar)
- **Language Toggle**: English, Kannada, Tulu (ONLY in this screen)
- **Calendar View**: Monthly calendar with events
- **Tithi/Nakshatra/Yoga/Karana**: Daily panchanga details
- **Special Days**: Festival and event markers

### 3. Stotra (Hymns)
- **List View**: All stotras with categories
- **Detail View**: Full text with meaning
- **Audio Player**: Play/pause functionality
- **Favorites**: Save favorite stotras
- **Share**: Share stotra text

### 4. History
- **Guru Parampara**: Timeline of gurus
- **Guru Detail**: Biography, teachings, photos
- **Matha History**: About Sri Sode Vadiraja Matha
- **Sri Madhwacharya**: Philosophy and teachings
- **Sri Vadiraja**: Life and works

### 5. Sevas
- **Categories**: Daily, Special, Annual sevas
- **Booking Form**: Devotee details, date selection
- **Payment**: (Future integration)
- **Confirmation**: Booking receipt

### 6. Gallery
- **Albums**: Categorized photo albums
- **Photo Viewer**: Full-screen image viewing
- **Zoom/Pan**: Image manipulation

### 7. Room Booking
- **Calendar**: Date selection
- **Room Types**: Available accommodations
- **Guest Details**: Booking form
- **Confirmation**: Booking details

### 8. Youth Quiz
- **Categories**: Different topics
- **Gameplay**: Timed questions
- **Leaderboard**: Top scorers
- **Badges**: Achievement rewards

### 9. Branch Directory
- **Map View**: All branch locations
- **List View**: Branch details
- **Directions**: Navigate to branch

### 10. Contact
- **Phone**: Direct call
- **Email**: Send email
- **WhatsApp**: Quick message
- **Directions**: Map navigation
- **Address**: Physical location

---

## 🌐 Internationalization (i18n)

### Languages Supported
| Language | Code | Primary Use |
|----------|------|-------------|
| English | `en` | App-wide default |
| Kannada | `kn` | Panchanga, Stotras |
| Tulu | `tulu` | Panchanga, Local content |

### Language Toggle Locations
- **Panchanga Screen**: Full language switch (EN/KN/TU)
- Other screens use English as primary

---

## 🔐 Authentication

- **Phone OTP**: Firebase Auth
- **Splash Screen**: Animated entry
- **Protected Routes**: Main app requires auth

---

## 📁 Folder Structure

```
src/
├── components/
│   ├── atoms/          # Basic UI elements
│   ├── molecules/      # Compound components (AppHeader, etc.)
│   ├── organisms/      # Complex components (FlashCarousel, etc.)
│   └── templates/      # Page layouts
├── context/
│   ├── AuthContext.tsx
│   └── LanguageContext.tsx
├── data/
│   └── mockData.ts     # Placeholder data
├── hooks/
│   ├── useVoiceSearch.ts
│   └── domain/
├── i18n/
│   ├── index.ts        # i18next config
│   ├── en.json
│   ├── kn.json
│   └── tulu.json
├── navigation/
│   ├── Application.tsx
│   ├── BottomTabNavigator.tsx
│   └── DrawerContent.tsx
├── screens/
│   ├── Home/
│   ├── Panchanga/
│   ├── Stotra/
│   ├── History/
│   ├── Sevas/
│   ├── Gallery/
│   └── ...
├── services/
│   └── firebase.ts
├── theme/
│   └── (color/font configs)
├── types/
│   └── index.ts
└── utils/
    └── stotraLocalization.ts
```

---

## 🎯 Next Steps (TODO)

### High Priority
1. [ ] Implement Feed screen with actual data
2. [ ] Connect to Firebase Firestore for real data
3. [ ] Add payment gateway for Seva booking
4. [ ] Complete audio player for Stotras

### Medium Priority
5. [ ] Push notifications for events
6. [ ] Offline mode support
7. [ ] User profile management
8. [ ] Booking history

### Low Priority
9. [ ] Dark mode theme
10. [ ] Accessibility improvements
11. [ ] Performance optimization
12. [ ] Analytics integration

---

## 🎨 Design System

### Colors
- **Primary (Maroon)**: `#922B3E`
- **Gold Accent**: `#D4AF37`
- **Dark Brown**: `#4A3728`
- **Warm Background**: `#FFFEF7`
- **Dark Background**: `#1A1918`

### Typography
- **Headers**: Bold, sizes 18-24
- **Body**: Regular, sizes 14-16
- **Kannada**: Native script support

---

*Last updated: February 6, 2026*
