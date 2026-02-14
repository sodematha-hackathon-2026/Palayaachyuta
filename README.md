# 🙏 Sri Sode Vadiraja Matha - Palayaachyuta

> **ಶ್ರೀ ಸೋದೆ ವಾದಿರಾಜ ಮಠ - ಪಾಲಯಾಚ್ಯುತ**

A comprehensive digital ecosystem for Sri Sode Vadiraja Matha, one of the eight Ashta Mathas of Udupi, Karnataka. This project encompasses a React Native mobile application, a Spring Boot backend, an admin dashboard, and Firebase cloud functions - all working together to serve devotees worldwide.

---

## 📋 Table of Contents

- [Project Overview](#-project-overview)
- [Architecture](#-architecture)
- [Technology Stack](#-technology-stack)
- [Project Structure](#-project-structure)
- [Mobile App (React Native)](#-mobile-app-react-native)
- [Backend (Spring Boot)](#-backend-spring-boot)
- [Admin Dashboard](#-admin-dashboard)
- [Firebase Integration](#-firebase-integration)
- [Data Models](#-data-models)
- [Getting Started](#-getting-started)
- [Development Workflow](#-development-workflow)
- [Deployment](#-deployment)

---

## 🎯 Project Overview

### Purpose
Palayaachyuta serves as the official digital platform for Sri Sode Vadiraja Matha, providing:

- **Devotee Services**: Seva bookings, room reservations, event registrations
- **Spiritual Content**: Stotras, Akhyana Mandira (discourse hall), Panchanga (calendar)
- **Information Portal**: News, gallery, matha history, guru parampara
- **Community Features**: Youth quiz, Vidwat programs, branch directory
- **Travel Assistance**: Routes to Sode and other pilgrimage centers

### Key Features
| Feature | Description |
|---------|-------------|
| **Guru Parampara** | Complete lineage of 36 Peetadhipathis with detailed biographies |
| **Seva Booking** | Online booking for various religious services |
| **Stotra Library** | Collection of sacred hymns with audio playback |
| **Panchanga** | Hindu calendar with tithi, nakshatra, yoga details |
| **News & Events** | Latest updates from the Matha |
| **Multi-language** | Kannada, English, Hindi support |
| **Voice Search** | Search stotras and content using voice |

---

## 🏗 Architecture

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                              PALAYAACHYUTA ECOSYSTEM                         │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  ┌──────────────────┐    ┌──────────────────┐    ┌──────────────────┐       │
│  │   Mobile App     │    │  Admin Dashboard  │    │   Web Portal     │       │
│  │  (React Native)  │    │  (Astro + HTML)   │    │   (Future)       │       │
│  └────────┬─────────┘    └────────┬─────────┘    └────────┬─────────┘       │
│           │                       │                       │                  │
│           └───────────────────────┼───────────────────────┘                  │
│                                   │                                          │
│                                   ▼                                          │
│  ┌──────────────────────────────────────────────────────────────────────┐   │
│  │                         API Gateway Layer                             │   │
│  └──────────────────────────────────────────────────────────────────────┘   │
│                                   │                                          │
│           ┌───────────────────────┼───────────────────────┐                  │
│           │                       │                       │                  │
│           ▼                       ▼                       ▼                  │
│  ┌────────────────┐     ┌────────────────┐     ┌────────────────┐           │
│  │  Spring Boot   │     │    Firebase    │     │   Cloud        │           │
│  │   Backend      │     │   Services     │     │   Functions    │           │
│  │   (REST API)   │     │ (Auth/Storage) │     │   (Serverless) │           │
│  └────────┬───────┘     └────────┬───────┘     └────────┬───────┘           │
│           │                       │                       │                  │
│           └───────────────────────┼───────────────────────┘                  │
│                                   │                                          │
│                                   ▼                                          │
│  ┌──────────────────────────────────────────────────────────────────────┐   │
│  │                          Data Layer                                   │   │
│  │   ┌──────────────┐  ┌──────────────┐  ┌──────────────┐               │   │
│  │   │  PostgreSQL  │  │  Firestore   │  │ Cloud Storage│               │   │
│  │   │   (Backend)  │  │  (NoSQL)     │  │   (Media)    │               │   │
│  │   └──────────────┘  └──────────────┘  └──────────────┘               │   │
│  └──────────────────────────────────────────────────────────────────────┘   │
│                                                                              │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## 🛠 Technology Stack

### Mobile Application
| Technology | Version | Purpose |
|------------|---------|---------|
| React Native | 0.80.2 | Cross-platform mobile framework |
| TypeScript | 5.x | Type-safe JavaScript |
| React Navigation | 7.x | Navigation and routing |
| Firebase SDK | 23.8.x | Authentication, Firestore, Storage |
| React Query | 5.x | Server state management |
| i18next | 25.x | Internationalization |
| Reanimated | 3.x | Smooth animations |
| MMKV | 3.x | High-performance storage |

### Backend
| Technology | Version | Purpose |
|------------|---------|---------|
| Spring Boot | 3.4.2 | Java REST API framework |
| Java | 21 | Programming language |
| PostgreSQL | 18 | Relational database |
| Firebase Admin | 9.4.2 | Server-side Firebase |
| Razorpay | 1.4.7 | Payment gateway |
| Swagger/OpenAPI | 2.8.3 | API documentation |

### Admin Dashboard
| Technology | Purpose |
|------------|---------|
| Astro | Static site generation |
| HTML/CSS/JS | Core web technologies |
| Firebase SDK | Real-time data sync |
| Bootstrap/Custom CSS | Responsive design |

### Infrastructure
| Service | Purpose |
|---------|---------|
| Firebase Auth | User authentication (Phone, Google, Email) |
| Cloud Firestore | NoSQL document database |
| Cloud Storage | Media file storage |
| Cloud Functions | Serverless backend logic |

---

## 📁 Project Structure

```
Palayaachyuta/
│
├── 📱 src/                          # React Native Mobile App Source
│   ├── App.tsx                      # Root application component
│   ├── components/                  # Reusable UI components
│   │   ├── atoms/                   # Basic building blocks
│   │   │   ├── AppIcon/            # Custom icon component
│   │   │   ├── Skeleton/           # Loading skeletons
│   │   │   └── AssetByVariant/     # Theme-aware assets
│   │   ├── molecules/              # Composite components
│   │   │   ├── AppHeader/          # Application header
│   │   │   ├── LanguageSelector/   # Language picker
│   │   │   ├── VoiceSearchButton/  # Voice input
│   │   │   └── StotraProgressBar/  # Audio progress
│   │   ├── organisms/              # Complex components
│   │   │   ├── FlashCarousel/      # Image carousel
│   │   │   ├── GuruCardSlider/     # Guru cards
│   │   │   ├── ParamparaGrid/      # Lineage grid
│   │   │   ├── PanchangaCalendar/  # Calendar widget
│   │   │   └── NewsTiles/          # News display
│   │   └── templates/              # Page templates
│   │
│   ├── screens/                     # Application screens
│   │   ├── Home/                   # Home screen
│   │   ├── GuruDetail/             # Guru biography screen
│   │   ├── History/                # Matha history
│   │   ├── Sevas/                  # Seva listing & booking
│   │   ├── Stotra/                 # Stotra library
│   │   ├── AkhyanaMandira/         # Discourse hall
│   │   ├── Panchanga/              # Hindu calendar
│   │   ├── Gallery/                # Photo gallery
│   │   ├── News/                   # News & events
│   │   ├── BranchDirectory/        # Matha branches
│   │   ├── RoomBooking/            # Accommodation booking
│   │   ├── YouthQuiz/              # Quiz for youth
│   │   ├── Vidwat/                 # Scholar programs
│   │   ├── TravelRoutes/           # Pilgrimage routes
│   │   ├── Library/                # Digital library
│   │   ├── Sadhana/                # Spiritual practices
│   │   ├── Login/                  # Authentication
│   │   ├── Register/               # User registration
│   │   ├── Profile/                # User profile
│   │   ├── Settings/               # App settings
│   │   └── Splash/                 # Splash screen
│   │
│   ├── navigation/                  # Navigation configuration
│   │   ├── Application.tsx         # Main navigator
│   │   ├── BottomTabNavigator.tsx  # Tab bar navigation
│   │   ├── DrawerContent.tsx       # Side drawer menu
│   │   ├── paths.ts                # Route definitions
│   │   └── types.ts                # Navigation types
│   │
│   ├── context/                     # React Context providers
│   │   ├── AuthContext.tsx         # Authentication state
│   │   ├── LanguageContext.tsx     # Language preferences
│   │   ├── AppModeContext.tsx      # App mode (guest/user)
│   │   └── index.ts                # Context exports
│   │
│   ├── services/                    # API & business logic
│   │   ├── firebase.ts             # Firebase configuration
│   │   ├── api/                    # API client modules
│   │   ├── sevaService.ts          # Seva operations
│   │   ├── bookingService.ts       # Booking operations
│   │   ├── newsService.ts          # News operations
│   │   ├── galleryService.ts       # Gallery operations
│   │   ├── stotraService.ts        # Stotra operations
│   │   ├── userService.ts          # User operations
│   │   └── downloadManager.ts      # File downloads
│   │
│   ├── data/                        # Static & mock data
│   │   ├── paramparaData.ts        # 36 Guru biographies
│   │   ├── sevaData.ts             # Seva definitions
│   │   ├── stotras.ts              # Stotra metadata
│   │   ├── stotraLyrics.ts         # Stotra lyrics
│   │   ├── branchData.ts           # Branch locations
│   │   ├── quizData.ts             # Quiz questions
│   │   ├── sancharaData.ts         # Pontiff tour data
│   │   ├── akhyanaData.ts          # Discourse data
│   │   ├── vidwatData.ts           # Scholar data
│   │   ├── libraryData.ts          # Library catalog
│   │   └── mockData.ts             # Development mocks
│   │
│   ├── hooks/                       # Custom React hooks
│   ├── theme/                       # Styling & theming
│   ├── translations/                # i18n JSON files
│   ├── i18n/                        # i18n configuration
│   ├── types/                       # TypeScript definitions
│   ├── utils/                       # Utility functions
│   └── tests/                       # Unit tests
│
├── 🖥️ backend/                      # Spring Boot Backend
│   ├── pom.xml                     # Maven configuration
│   ├── src/main/java/com/sodematha/
│   │   ├── SodeMathaApplication.java  # Main entry point
│   │   ├── config/                 # Configuration classes
│   │   │   ├── SecurityConfig.java
│   │   │   ├── FirebaseConfig.java
│   │   │   └── CorsConfig.java
│   │   ├── controller/             # REST controllers
│   │   │   ├── SevaController.java
│   │   │   ├── BookingController.java
│   │   │   ├── NewsController.java
│   │   │   ├── UserController.java
│   │   │   └── admin/              # Admin endpoints
│   │   ├── service/                # Business logic
│   │   │   ├── SevaService.java
│   │   │   ├── BookingService.java
│   │   │   ├── PaymentService.java
│   │   │   └── NotificationService.java
│   │   ├── repository/             # Data access layer
│   │   ├── entity/                 # JPA entities
│   │   ├── dto/                    # Data transfer objects
│   │   ├── model/                  # Domain models
│   │   ├── security/               # Security components
│   │   └── exception/              # Custom exceptions
│   └── src/main/resources/
│       ├── application.properties  # App configuration
│       └── application-dev.properties
│
├── 📊 Admin-dashboard/              # Admin Portal
│   ├── src/
│   │   ├── html/                   # HTML pages
│   │   │   └── pages/              # Page templates
│   │   ├── scss/                   # SASS stylesheets
│   │   ├── ts/                     # TypeScript files
│   │   ├── assets/                 # Static assets
│   │   └── config/                 # Configuration
│   ├── sodematha-admin/            # Simplified HTML admin
│   │   ├── index.html              # Dashboard home
│   │   ├── news.html               # News management
│   │   ├── gallery.html            # Gallery management
│   │   ├── sevas.html              # Seva management
│   │   ├── bookings.html           # Booking management
│   │   └── sections.html           # Content sections
│   └── package.json                # Dependencies
│
├── ☁️ firebase-functions/           # Cloud Functions
│   ├── index.js                    # Function definitions
│   └── package.json                # Dependencies
│
├── 📱 android/                      # Android native code
│   ├── app/
│   │   ├── build.gradle            # App build config
│   │   ├── google-services.json    # Firebase config
│   │   └── src/                    # Java/Kotlin source
│   ├── build.gradle                # Project build config
│   └── gradle.properties           # Gradle settings
│
├── 🍎 ios/                          # iOS native code
│   ├── Podfile                     # CocoaPods dependencies
│   ├── MuttMobile/
│   │   ├── Info.plist              # App configuration
│   │   └── AppDelegate.swift       # App delegate
│   └── MuttMobile.xcworkspace/     # Xcode workspace
│
├── 🎨 assets/                       # Shared assets
│   ├── music/                      # Audio files
│   └── photos/                     # Image files
│
├── 📜 Configuration Files
│   ├── package.json                # Node.js dependencies
│   ├── tsconfig.json               # TypeScript config
│   ├── babel.config.js             # Babel config
│   ├── metro.config.js             # Metro bundler config
│   ├── firebase.json               # Firebase config
│   ├── .firebaserc                 # Firebase project
│   ├── app.json                    # React Native config
│   └── jest.config.js              # Jest test config
│
└── 📖 Documentation
    ├── QUICKSTART.md               # Quick start guide
    ├── DESIGN_SPEC.md              # Design specification
    ├── FIREBASE_SETUP.md           # Firebase setup
    ├── APP_STRUCTURE.md            # App structure doc
    └── IMPLEMENTATION_SUMMARY.md   # Implementation notes
```

---

## 📱 Mobile App (React Native)

### Screen Flow

```
                    ┌─────────────┐
                    │   Splash    │
                    └──────┬──────┘
                           │
                    ┌──────▼──────┐
                    │   Startup   │
                    │ (Auth Check)│
                    └──────┬──────┘
                           │
           ┌───────────────┼───────────────┐
           │               │               │
    ┌──────▼──────┐ ┌──────▼──────┐ ┌──────▼──────┐
    │    Login    │ │   Register  │ │  Guest Mode │
    └──────┬──────┘ └──────┬──────┘ └──────┬──────┘
           │               │               │
           └───────────────┼───────────────┘
                           │
                    ┌──────▼──────┐
                    │    Home     │
                    │  (Drawer)   │
                    └──────┬──────┘
                           │
    ┌──────────────────────┼──────────────────────┐
    │                      │                      │
    │        ┌─────────────┼─────────────┐       │
    │        │             │             │       │
┌───▼───┐ ┌──▼──┐ ┌───────▼───────┐ ┌───▼───┐ ┌──▼──┐
│History│ │Sevas│ │BottomTabNav   │ │Gallery│ │News │
└───────┘ └─────┘ │               │ └───────┘ └─────┘
                  │ ┌───┐ ┌───┐   │
                  │ │ 🏠│ │ 📿│   │
                  │ │   │ │   │   │
                  │ │ 📅│ │ ⚙️│   │
                  │ └───┘ └───┘   │
                  └───────────────┘
```

### Component Architecture (Atomic Design)

```
┌─────────────────────────────────────────────────────────────┐
│                        TEMPLATES                             │
│  (Page layouts that arrange organisms)                       │
└─────────────────────────────────────────────────────────────┘
                              │
┌─────────────────────────────▼───────────────────────────────┐
│                        ORGANISMS                             │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐         │
│  │FlashCarousel │ │GuruCardSlider│ │ParamparaGrid │         │
│  └──────────────┘ └──────────────┘ └──────────────┘         │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐         │
│  │PanchangaCal  │ │NewsTiles     │ │MathaHistory  │         │
│  └──────────────┘ └──────────────┘ └──────────────┘         │
└─────────────────────────────────────────────────────────────┘
                              │
┌─────────────────────────────▼───────────────────────────────┐
│                        MOLECULES                             │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐         │
│  │  AppHeader   │ │LangSelector  │ │VoiceSearch   │         │
│  └──────────────┘ └──────────────┘ └──────────────┘         │
│  ┌──────────────┐ ┌──────────────┐                          │
│  │StotraProgress│ │DefaultError  │                          │
│  └──────────────┘ └──────────────┘                          │
└─────────────────────────────────────────────────────────────┘
                              │
┌─────────────────────────────▼───────────────────────────────┐
│                          ATOMS                               │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐        │
│  │ AppIcon  │ │ Skeleton │ │IconByVar │ │AssetByVar│        │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘        │
└─────────────────────────────────────────────────────────────┘
```

### Key Data Structures

#### Guru Interface (paramparaData.ts)
```typescript
interface Guru {
  id: number;
  name: string;
  nameKannada: string;
  titles?: string[];
  lineagePosition?: number;
  guru?: string;
  asramaGuru?: number;
  asramaShishya?: number;
  poorvashramaName?: string;
  peethaFrom?: string;
  peethaTo?: string;
  aradhana?: string;
  biography?: {
    earlyLife?: string;
    initiationStory?: string;
    asceticPractices?: object;
    currentStatus?: string;
    futureMission?: string;
  };
  personalityAttributes?: string[];
  worksAuthored?: (string | WorkAuthored)[];
  artifactsAssociated?: Artifact[];
  disciples?: Disciple[];
  miracles?: Miracle[];
  importantDates?: object;
  vrindavanaLocation?: object;
  description: string;
}
```

---

## 🖥 Backend (Spring Boot)

### API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| **Authentication** |
| POST | `/api/auth/login` | User login |
| POST | `/api/auth/register` | User registration |
| POST | `/api/auth/verify-token` | Verify Firebase token |
| **Sevas** |
| GET | `/api/sevas` | List all sevas |
| GET | `/api/sevas/{id}` | Get seva details |
| POST | `/api/sevas/book` | Book a seva |
| **Bookings** |
| GET | `/api/bookings/user/{userId}` | User bookings |
| POST | `/api/bookings` | Create booking |
| PUT | `/api/bookings/{id}/cancel` | Cancel booking |
| **News** |
| GET | `/api/news` | List news articles |
| GET | `/api/news/{id}` | Get article details |
| **Admin** |
| POST | `/api/admin/news` | Create news |
| PUT | `/api/admin/news/{id}` | Update news |
| DELETE | `/api/admin/news/{id}` | Delete news |
| GET | `/api/admin/bookings` | All bookings |
| GET | `/api/admin/statistics` | Dashboard stats |

### Backend Architecture

```
┌──────────────────────────────────────────────────────────────┐
│                     SPRING BOOT APPLICATION                   │
├──────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │                   CONTROLLER LAYER                       │ │
│  │  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐     │ │
│  │  │SevaController│ │BookingCtrl   │ │NewsController│     │ │
│  │  └──────────────┘ └──────────────┘ └──────────────┘     │ │
│  │  ┌──────────────┐ ┌──────────────┐                      │ │
│  │  │UserController│ │AdminController│                     │ │
│  │  └──────────────┘ └──────────────┘                      │ │
│  └───────────────────────────┬─────────────────────────────┘ │
│                              │                                │
│  ┌───────────────────────────▼─────────────────────────────┐ │
│  │                    SERVICE LAYER                         │ │
│  │  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐     │ │
│  │  │ SevaService  │ │BookingService│ │PaymentService│     │ │
│  │  └──────────────┘ └──────────────┘ └──────────────┘     │ │
│  │  ┌──────────────┐ ┌──────────────┐                      │ │
│  │  │NotificationSvc│ │ UserService │                      │ │
│  │  └──────────────┘ └──────────────┘                      │ │
│  └───────────────────────────┬─────────────────────────────┘ │
│                              │                                │
│  ┌───────────────────────────▼─────────────────────────────┐ │
│  │                  REPOSITORY LAYER                        │ │
│  │  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐     │ │
│  │  │SevaRepository│ │BookingRepo   │ │ UserRepo     │     │ │
│  │  └──────────────┘ └──────────────┘ └──────────────┘     │ │
│  └───────────────────────────┬─────────────────────────────┘ │
│                              │                                │
│  ┌───────────────────────────▼─────────────────────────────┐ │
│  │                     DATA LAYER                           │ │
│  │           ┌────────────────────────────┐                 │ │
│  │           │       PostgreSQL           │                 │ │
│  │           └────────────────────────────┘                 │ │
│  └─────────────────────────────────────────────────────────┘ │
│                                                               │
└──────────────────────────────────────────────────────────────┘
```

---

## 📊 Admin Dashboard

### Features
- **Dashboard**: Overview statistics, recent bookings, revenue charts
- **News Management**: Create, edit, delete news articles
- **Gallery Management**: Upload, organize, delete photos
- **Seva Management**: Configure sevas, pricing, availability
- **Booking Management**: View, approve, cancel bookings
- **Content Sections**: Manage app content dynamically

### Structure
```
Admin-dashboard/
├── sodematha-admin/         # Simplified HTML admin
│   ├── index.html          # Main dashboard
│   ├── news.html           # News CRUD
│   ├── gallery.html        # Image management
│   ├── sevas.html          # Seva configuration
│   ├── bookings.html       # Booking list
│   └── sections.html       # Content management
│
└── src/                     # Astro-based admin (advanced)
    ├── html/pages/         # Page templates
    ├── scss/               # Styles
    ├── ts/                 # TypeScript logic
    └── assets/             # Static files
```

---

## 🔥 Firebase Integration

### Services Used

| Service | Purpose |
|---------|---------|
| **Authentication** | Phone, Google, Email sign-in |
| **Cloud Firestore** | Real-time document database |
| **Cloud Storage** | Media file storage (images, audio) |
| **Cloud Functions** | Serverless backend logic |
| **Analytics** | Usage tracking |
| **Crashlytics** | Crash reporting |

### Firestore Collections

```
firestore/
├── users/
│   └── {userId}/
│       ├── profile
│       ├── bookings/
│       └── preferences
│
├── sevas/
│   └── {sevaId}/
│       ├── name
│       ├── price
│       ├── description
│       └── availability
│
├── bookings/
│   └── {bookingId}/
│       ├── userId
│       ├── sevaId
│       ├── date
│       ├── status
│       └── payment
│
├── news/
│   └── {newsId}/
│       ├── title
│       ├── content
│       ├── imageUrl
│       └── publishDate
│
├── gallery/
│   └── {imageId}/
│       ├── url
│       ├── category
│       └── caption
│
└── appConfig/
    └── settings/
        ├── features
        └── maintenance
```

### Configuration Files
- `android/app/google-services.json` - Android Firebase config
- `ios/MuttMobile/GoogleService-Info.plist` - iOS Firebase config
- `firebase.json` - Firebase project configuration
- `.firebaserc` - Firebase project aliases

---

## 📦 Data Models

### Core Entities

```
┌────────────────────────────────────────────────────────────────┐
│                        DATA RELATIONSHIPS                       │
├────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌─────────┐      ┌─────────┐      ┌─────────┐                │
│  │  User   │──┬──▶│ Booking │◀─────│  Seva   │                │
│  └─────────┘  │   └─────────┘      └─────────┘                │
│               │                                                 │
│               │   ┌─────────┐                                  │
│               └──▶│ Payment │                                  │
│                   └─────────┘                                  │
│                                                                 │
│  ┌─────────┐      ┌─────────┐                                  │
│  │  Guru   │──────│Vrindavan│                                  │
│  └─────────┘      └─────────┘                                  │
│       │                                                         │
│       │           ┌─────────┐                                  │
│       └──────────▶│ Works   │                                  │
│                   └─────────┘                                  │
│                                                                 │
│  ┌─────────┐      ┌─────────┐      ┌─────────┐                │
│  │  News   │      │ Gallery │      │ Branch  │                │
│  └─────────┘      └─────────┘      └─────────┘                │
│                                                                 │
└────────────────────────────────────────────────────────────────┘
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** 18+ and npm/yarn
- **Java** 21 (for backend)
- **Android Studio** (for Android development)
- **Xcode** (for iOS development, macOS only)
- **PostgreSQL** 15+ (for backend database)
- **Firebase CLI** (`npm install -g firebase-tools`)

### Installation

#### 1. Clone the Repository
```bash
git clone https://github.com/your-org/palayaachyuta.git
cd palayaachyuta
```

#### 2. Install Mobile App Dependencies
```bash
npm install
# or
yarn install
```

#### 3. Set Up Firebase
```bash
# Login to Firebase
firebase login

# Initialize Firebase (if not done)
firebase init
```

#### 4. Configure Android
- Place `google-services.json` in `android/app/`
- Ensure `ANDROID_HOME` environment variable is set

#### 5. Configure iOS (macOS only)
```bash
cd ios
pod install
cd ..
```

#### 6. Set Up Backend
```bash
cd backend

# Configure database
# Edit src/main/resources/application.properties

# Build and run
mvn spring-boot:run
```

### Running the App

#### Start Metro Bundler
```bash
npx react-native start
```

#### Run on Android
```bash
npx react-native run-android
```

#### Run on iOS
```bash
npx react-native run-ios
```

#### Run Admin Dashboard
```bash
cd Admin-dashboard/sodematha-admin
python -m http.server 5500
# Open http://localhost:5500
```

---

## 👨‍💻 Development Workflow

### Branch Strategy
```
main (production)
  │
  ├── develop (integration)
  │     │
  │     ├── feature/seva-booking
  │     ├── feature/stotra-player
  │     └── bugfix/auth-issue
  │
  └── release/v1.0.0
```

### Code Style
- **TypeScript**: Strict mode enabled
- **ESLint**: Configured with recommended rules
- **Prettier**: Code formatting
- **Atomic Design**: Component organization

### Testing
```bash
# Run tests
npm test

# Run with coverage
npm run test:report
```

---

## 🚢 Deployment

### Mobile App
1. **Android**: Generate signed APK/AAB via Android Studio
2. **iOS**: Archive and upload via Xcode

### Backend
```bash
cd backend
mvn clean package
java -jar target/sode-matha-backend-1.0.0.jar
```

### Firebase Functions
```bash
cd firebase-functions
firebase deploy --only functions
```

### Admin Dashboard
```bash
# Build for production
npm run build

# Deploy to hosting
firebase deploy --only hosting
```

---

## 📞 Contact & Support

- **Matha Website**: [https://sodematha.org](https://sodematha.org)
- **Email**: info@sodematha.org
- **Location**: Sode (Sonda), Uttara Kannada, Karnataka, India

---

## 🙏 Acknowledgments

- **Sri Vishwavallabhatirtha Swamiji** - Current Peetadhipati
- **Sri Vishwottamatirtha Swamiji** - Previous Peetadhipati
- **Sri Vadirajatirtha** - The luminous Crest Jewel of the lineage
- **Sri Madhwacharya** - Founder of Dvaita Siddhanta

---

<p align="center">
  <b>ಶ್ರೀ ಕೃಷ್ಣಾರ್ಪಣಮಸ್ತು</b><br>
  <i>Sri Krishnarpanamastu</i>
</p>

