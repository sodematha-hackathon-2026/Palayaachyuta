<<<<<<< HEAD
# Sode Matha - Full Stack Application

This repository contains the Sode Matha mobile application and backend services.

## 📁 Project Structure

```
BOSSSS/
├── src/                    # React Native mobile app source
├── android/                # Android native code
├── ios/                    # iOS native code  
├── backend/               # ⭐ NEW: Spring Boot backend
├── firebase-functions/    # Cloud Functions (email notifications)
├── scripts/               # Data upload scripts
└── [other mobile app files]
```

## 🚀 Quick Start

### Mobile App (React Native)
```bash
npm install
npm run android  # or npm run ios
```

See existing mobile app documentation for details.

### Backend (Spring Boot - NEW!)
```bash
cd backend
# Follow setup instructions in backend/SETUP_GUIDE.md
mvn spring-boot:run
```

**📚 Backend Documentation:**
- **[Setup Guide](backend/SETUP_GUIDE.md)** - Step-by-step setup instructions
- **[Implementation Summary](BACKEND_IMPLEMENTATION_SUMMARY.md)** - What's been built
- **[Quick Reference](backend/QUICK_REFERENCE.md)** - Commands and API reference
- **[README](backend/README.md)** - Complete backend documentation

## 🏗️ Architecture

### Hybrid Backend Approach

**Firebase** (Existing - Keep Using):
- User authentication (Phone OTP, Email, Google)
- Room bookings (Firestore)
- Seva bookings (Firestore)
- Cloud Functions (Email notifications)

**Spring Boot Backend** (NEW):
- Artifacts management (PostgreSQL)
- Panchanga data (PostgreSQL)
- Stotras content feed (PostgreSQL)
- Payment processing (Razorpay)
- Full-text search (PostgreSQL)
- Admin dashboard APIs
- Analytics & reporting

**Mobile App:**
- React Native 0.80.2
- Firebase SDK for auth & bookings
- REST API calls to Spring Boot for content

## 📊 Current Implementation Status

### ✅ Completed (Phase 1)
- [x] Spring Boot project setup
- [x] PostgreSQL database schema
- [x] Firebase Admin SDK integration
- [x] Security & authentication
- [x] Artifact management APIs
- [x] Full-text search
- [x] API documentation (Swagger)

### 🏗️ In Progress (Phase 2)
- [ ] Panchanga CRUD APIs
- [ ] Stotra content APIs
- [ ] Announcement APIs
- [ ] Section toggle API

### 📋 Planned (Phase 3+)
- [ ] Firebase integration endpoints (bookings, users)
- [ ] Razorpay payment integration
- [ ] FCM notifications
- [ ] Analytics dashboard
- [ ] Admin web frontend
- [ ] Mobile app integration

See [BACKEND_IMPLEMENTATION_SUMMARY.md](BACKEND_IMPLEMENTATION_SUMMARY.md) for complete status.

## 👥 Team Roles

### Backend Team
1. **Backend Dev 1:** Content APIs (Panchanga, Stotras, Announcements)
2. **Backend Dev 2:** Firebase integration, Payment service

### Frontend Team
3. **Frontend Dev:** Admin dashboard (React/Next.js)

### Mobile Team
4. **Mobile Dev:** API integration, Payment flow

### DevOps
5. **DevOps/Full-stack:** PostgreSQL setup, Cloud deployment

## 🔐 Environment Setup

### Prerequisites
- **Node.js 18+** (for mobile app)
- **Java 21** (for backend)
- **PostgreSQL 16+** (for backend)
- **Maven 3.8+** (for backend)
- **Firebase project** (already exists)

### Get Started

1. **Clone repository** (already done)

2. **Mobile App:**
   ```bash
   npm install
   # Configure Firebase (already done)
   npm run android
   ```

3. **Backend:**
   ```bash
   cd backend
   # Follow backend/SETUP_GUIDE.md for detailed steps
   # 1. Install PostgreSQL
   # 2. Create database
   # 3. Copy firebase-service-account.json
   # 4. Run: mvn spring-boot:run
   ```

## 📖 Documentation

### For Mobile Developers
- [APP_STRUCTURE.md](APP_STRUCTURE.md) - Mobile app structure
- [FIREBASE_SETUP.md](FIREBASE_SETUP.md) - Firebase configuration
- [IMPLEMENTATION_COMPLETE.md](IMPLEMENTATION_COMPLETE.md) - Mobile features

### For Backend Developers
- [backend/SETUP_GUIDE.md](backend/SETUP_GUIDE.md) - ⭐ START HERE
- [backend/README.md](backend/README.md) - Complete backend docs
- [backend/QUICK_REFERENCE.md](backend/QUICK_REFERENCE.md) - Quick commands
- [BACKEND_IMPLEMENTATION_SUMMARY.md](BACKEND_IMPLEMENTATION_SUMMARY.md) - Implementation status

### For Frontend Developers
- Wait for backend APIs to be ready
- Check Swagger UI for API contracts
- Reference design specs in DESIGN_SPEC.md

## 🌐 URLs

**Development:**
- Mobile app: Expo DevTools
- Backend API: http://localhost:8080
- Swagger UI: http://localhost:8080/swagger-ui.html
- PostgreSQL: localhost:5432

**Production (Future):**
- Backend: https://api.sodematha.org (Cloud Run)
- Admin Dashboard: https://admin.sodematha.org (Firebase Hosting)
- Mobile App: Play Store / App Store

## 🐛 Troubleshooting

### Mobile App Issues
See existing mobile app documentation

### Backend Issues
See [backend/QUICK_REFERENCE.md](backend/QUICK_REFERENCE.md) - Troubleshooting section

### Common Issues

**"Cannot connect to backend"**
- Check backend is running: `curl http://localhost:8080/api/public/health`
- Check firewall settings
- Use local IP (not localhost) for mobile: `http://192.168.x.x:8080`

**"Database connection failed"**
- Ensure PostgreSQL is running
- Check password in application-dev.yml
- Verify database 'sodematha' exists

**"Firebase initialization failed"**
- Check firebase-service-account.json exists in backend/
- Verify file is valid JSON
- Ensure path is correct in application.yml

## 📞 Support

**Technical Issues:**
- Backend: Check backend/QUICK_REFERENCE.md
- Mobile: Check existing docs
- Database: See backend/SETUP_GUIDE.md

**Contact:** samanthabburr3333@gmail.com

## 🎯 Next Steps for Team

### Immediate (This Week)
1. **All:** Review BACKEND_IMPLEMENTATION_SUMMARY.md
2. **Backend team:** Get backend running locally (backend/SETUP_GUIDE.md)
3. **Backend Dev 1:** Implement Panchanga/Stotra APIs (copy artifact pattern)
4. **Backend Dev 2:** Start Firebase integration planning
5. **Frontend:** Wait for backend on network, then start admin dashboard

### Short Term (Next 2 Weeks)
1. Complete all content APIs
2. Implement Firebase integration endpoints
3. Start admin dashboard frontend
4. Begin payment integration

### Medium Term (Next 4 Weeks)
1. Complete admin dashboard
2. Integrate mobile app with backend
3. Payment flow end-to-end
4. Deploy to Google Cloud

See [BACKEND_IMPLEMENTATION_SUMMARY.md](BACKEND_IMPLEMENTATION_SUMMARY.md) for detailed timeline.

## 📄 License

Proprietary - Sode Matha Trust

---

**🚀 Ready to start?**
- **Mobile dev:** Continue with existing workflow
- **Backend dev:** Go to [backend/SETUP_GUIDE.md](backend/SETUP_GUIDE.md)
- **Frontend dev:** Wait for backend APIs, review Swagger docs
- **DevOps:** Help team set up PostgreSQL

Last updated: February 8, 2026
=======
[![Review Assignment Due Date](https://classroom.github.com/assets/deadline-readme-button-22041afd0340ce965d47ae6ef1cefeee28c7c493a6346c4f15d667ab976d596c.svg)](https://classroom.github.com/a/Op9BxO3Q)
# hackathon-starter (Seva Platform)

Hackathon Starter Repo

Seva Platform is a modern, scalable, full-stack application designed to serve mobile users, web users, and backend services through a secure and modular architecture.

This repository is the **starter blueprint** for the Seva Platform. It defines:
- What the project is
- How the repository is organized
- What technologies (latest stable) should be used
- The standard directory structure each module must follow

The platform consists of:
- A **mobile application** for Android and iOS
- A **web application** for browser-based access
- A **backend platform** providing APIs, business logic, and data persistence


All components communicate through secure REST APIs and follow cloud-ready, production-grade design principles.


```text
.
├── seva_mobile/        # React Native mobile application
├── seva_ui/            # Web UI application (React or Angular)
├── seva_platform/      # Backend platform (Java + Spring Boot)
└── README.md           # Project documentation


---

## High-Level Architecture

> Both Mobile and Web clients communicate only with the backend APIs (clients do not talk to the database directly).

```text
Mobile App (React Native) ──┐
                            ├──> Backend APIs (Spring Boot) ───> Database (MySQL 8.x)
Web UI (React / Angular) ───┘



# Application project structre to be followed

seva_mobile/
├── android/                 # Android native project
├── ios/                     # iOS native project
├── src/
│   ├── components/          # Reusable UI components
│   ├── screens/             # App screens
│   ├── navigation/          # Navigation setup
│   ├── services/            # API services
│   ├── store/               # State management
│   ├── hooks/               # Custom hooks
│   ├── utils/               # Utilities
│   └── assets/              # Images, fonts, icons
├── .env
├── package.json
└── tsconfig.json




seva_ui/
├── src/
│   ├── components/          # Shared UI components
│   ├── pages/               # Route-based pages
│   ├── layouts/             # App layouts
│   ├── services/            # API clients
│   ├── hooks/               # Custom hooks
│   ├── utils/               # Helper utilities
│   └── assets/              # Static assets
├── public/
├── .env
├── package.json
└── tsconfig.json



seva_platform/
├── src/
│   ├── main/
│   │   ├── java/
│   │   │   └── com/seva/platform/
│   │   │       ├── controller/     # REST controllers
│   │   │       ├── service/        # Business logic
│   │   │       ├── repository/     # Database repositories
│   │   │       ├── model/          # Entity models
│   │   │       ├── dto/            # Request/response DTOs
│   │   │       ├── security/       # Authentication & security
│   │   │       └── config/         # Configuration classes
│   │   └── resources/
│   │       ├── application.yml
│   │       ├── application-dev.yml
│   │       ├── application-prod.yml
│   │       └── db/migration/       # Flyway migrations
│   └── test/
├── Dockerfile
├── pom.xml / build.gradle
└── README.md


>>>>>>> db9148200581454acd652f74ebdd92b33764443b
