# Sode Matha Backend

Hybrid backend system for Sode Matha mobile application.

## Architecture

**Hybrid Approach:**
- **Firebase**: User authentication, room/seva bookings (real-time)
- **PostgreSQL**: Artifacts, panchanga, stotras content (structured data)
- **Google Cloud Storage**: Media files (images, audio, video)

## Tech Stack

- **Java 21**
- **Spring Boot 3.4.2**
- **PostgreSQL 16+**
- **Firebase Admin SDK**
- **Razorpay Java SDK**
- **Flyway** (database migrations)
- **Maven**

## Prerequisites

- Java 21 (JDK)
- PostgreSQL 16+ installed and running
- Maven 3.8+
- Firebase service account JSON file
- Google Cloud service account JSON file (optional, for GCS)

## Setup

### 1. Database Setup

```bash
# Install PostgreSQL (Windows)
# Download from https://www.postgresql.org/download/windows/

# Create database
psql -U postgres
CREATE DATABASE sodematha;
\q
```

### 2. Firebase Setup

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project
3. Go to Project Settings → Service Accounts
4. Click "Generate new private key"
5. Save the JSON file as `firebase-service-account.json` in the `backend/` directory

### 3. Environment Variables

Create a `.env` file or set environment variables:

```bash
# Database
DB_HOST=localhost
DB_PORT=5432
DB_NAME=sodematha
DB_USERNAME=postgres
DB_PASSWORD=your_password

# Firebase
FIREBASE_CREDENTIALS_PATH=./firebase-service-account.json
FIREBASE_DATABASE_URL=https://your-project.firebaseio.com
FIREBASE_STORAGE_BUCKET=your-project.appspot.com

# Razorpay (get from https://dashboard.razorpay.com/)
RAZORPAY_KEY_ID=your_key_id
RAZORPAY_KEY_SECRET=your_key_secret
RAZORPAY_WEBHOOK_SECRET=your_webhook_secret

# Server
SERVER_PORT=8080
SPRING_PROFILE=dev
```

### 4. Build and Run

```bash
# Navigate to backend directory
cd backend

# Clean and build
./mvnw clean install

# Run application
./mvnw spring-boot:run

# Or run with specific profile
./mvnw spring-boot:run -Dspring-boot.run.profiles=dev
```

For Windows:
```cmd
# Build
mvnw.cmd clean install

# Run
mvnw.cmd spring-boot:run
```

## API Documentation

Once the application is running, access Swagger UI at:
- http://localhost:8080/swagger-ui.html
- API Docs JSON: http://localhost:8080/api-docs

## Database Migrations

Flyway automatically runs migrations on startup. Migration files are in:
```
src/main/resources/db/migration/
```

To manually run migrations:
```bash
./mvnw flyway:migrate
```

## Project Structure

```
backend/
├── src/main/java/com/sodematha/
│   ├── config/          # Configuration classes
│   ├── controller/      # REST controllers
│   ├── entity/          # JPA entities
│   ├── repository/      # Spring Data repositories
│   ├── service/         # Business logic services
│   ├── security/        # Security filters and auth
│   └── SodeMathaBackendApplication.java
├── src/main/resources/
│   ├── application.yml          # Main config
│   ├── application-dev.yml      # Dev config
│   ├── application-prod.yml     # Production config
│   └── db/migration/            # Flyway migrations
├── pom.xml
└── README.md
```

## Modules

1. **Auth Service**: Firebase token validation, role-based access
2. **Content Service**: Artifacts, panchanga, stotras CRUD
3. **Section Management**: Enable/disable app features
4. **Payment Service**: Razorpay integration
5. **Notification Service**: FCM push notifications
6. **Admin APIs**: Dashboard endpoints

## Testing

```bash
# Run all tests
./mvnw test

# Run with coverage
./mvnw test jacoco:report
```

## Deployment

### Local Development
```bash
./mvnw spring-boot:run -Dspring-boot.run.profiles=dev
```

### Production (Google Cloud Run)

1. Build Docker image:
```bash
./mvnw spring-boot:build-image
```

2. Push to Google Container Registry:
```bash
docker tag sode-matha-backend:1.0.0 gcr.io/your-project/sode-matha-backend
docker push gcr.io/your-project/sode-matha-backend
```

3. Deploy to Cloud Run:
```bash
gcloud run deploy sode-matha-backend \
  --image gcr.io/your-project/sode-matha-backend \
  --platform managed \
  --region asia-south1 \
  --allow-unauthenticated
```

## Endpoints

### Public Endpoints
- `GET /api/public/health` - Health check
- `GET /api/public/sections` - Get enabled app sections
- `POST /api/webhooks/razorpay` - Payment webhooks

### Admin Endpoints (Requires Authentication)
- `GET /api/admin/artifacts` - List artifacts
- `POST /api/admin/artifacts` - Create artifact
- `PUT /api/admin/artifacts/{id}` - Update artifact
- `DELETE /api/admin/artifacts/{id}` - Delete artifact
- *(More endpoints documented in Swagger)*

## Authentication

All admin endpoints require Firebase ID token in Authorization header:

```
Authorization: Bearer <firebase_id_token>
```

The backend validates the token and checks if the user has admin role in the database.

## Troubleshooting

### Database Connection Error
```
Check PostgreSQL is running: pg_ctl status
Verify credentials in application.yml
```

### Firebase Initialization Error
```
Ensure firebase-service-account.json exists
Check file path in FIREBASE_CREDENTIALS_PATH
```

### Port Already in Use
```
Change SERVER_PORT in application.yml
Or kill process: netstat -ano | findstr :8080
taskkill /PID <pid> /F
```

## License

Proprietary - Sode Matha Trust

## Contact

For issues or questions, contact: samanthabburr3333@gmail.com
