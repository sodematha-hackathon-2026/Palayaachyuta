# 🚀 Backend Quick Reference

## Start Backend (After Setup)
```powershell
cd backend
mvn spring-boot:run
```

## Key URLs
- **Backend:** http://localhost:8080
- **Health Check:** http://localhost:8080/api/public/health
- **Swagger UI:** http://localhost:8080/swagger-ui.html
- **API Docs (JSON):** http://localhost:8080/api-docs

## Test Authentication

### 1. Get Firebase ID Token
Login via mobile app or use Firebase Auth REST API:
```bash
curl -X POST "https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@example.com","password":"password","returnSecureToken":true}'
```
Copy the `idToken` from response.

### 2. Call Admin Endpoint
```bash
curl -X GET "http://localhost:8080/api/admin/artifacts" \
  -H "Authorization: Bearer YOUR_ID_TOKEN_HERE"
```

## Database Commands

### Connect to PostgreSQL
```powershell
psql -U postgres -d sodematha
```

### Common Queries
```sql
-- List all admins
SELECT * FROM admin_users;

-- Check artifacts
SELECT id, title, category FROM artifacts;

-- See all sections
SELECT section_name, is_enabled FROM app_sections;

-- View payment history
SELECT user_email, amount, status FROM payments ORDER BY created_at DESC LIMIT 10;
```

### Add New Admin
```sql
INSERT INTO admin_users (firebase_uid, email, name, role, is_active, created_at, updated_at)
VALUES ('<firebase_uid_from_firebase>', 'newadmin@email.com', 'Admin Name', 'ADMIN', TRUE, NOW(), NOW());
```

## API Endpoints Quick Reference

### Public (No Auth Required)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/public/health` | Health check |
| GET | `/api/public/sections` | Get enabled app sections |
| POST | `/api/webhooks/razorpay` | Payment webhook |

### Admin - Artifacts (Auth Required)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/admin/artifacts` | List artifacts (paginated) |
| GET | `/api/admin/artifacts/{id}` | Get artifact by ID |
| POST | `/api/admin/artifacts` | Create artifact |
| PUT | `/api/admin/artifacts/{id}` | Update artifact |
| DELETE | `/api/admin/artifacts/{id}` | Delete artifact (soft) |
| GET | `/api/admin/artifacts/search?q=query` | Search artifacts |

### Request/Response Examples

**Create Artifact:**
```json
POST /api/admin/artifacts
Headers: Authorization: Bearer <token>

{
  "title": "Ancient Temple Photo",
  "description": "Historical photo from 1950",
  "category": "PHOTO",
  "imageUrl": "https://storage.googleapis.com/...",
  "language": "EN",
  "tags": "temple,historical,1950",
  "isActive": true
}

Response 201:
{
  "success": true,
  "message": "Artifact created successfully",
  "data": {
    "id": 1,
    "title": "Ancient Temple Photo",
    ...
  },
  "timestamp": "2026-02-08T10:30:00"
}
```

**Search Artifacts:**
```json
GET /api/admin/artifacts/search?q=temple&page=0&size=10

Response 200:
{
  "success": true,
  "data": {
    "content": [...],
    "pageNumber": 0,
    "pageSize": 10,
    "totalElements": 45,
    "totalPages": 5,
    "first": true,
    "last": false
  }
}
```

## Environment Variables

**Required:**
```bash
DB_PASSWORD=your_postgres_password
FIREBASE_CREDENTIALS_PATH=./firebase-service-account.json
```

**Optional (defaults work locally):**
```bash
DB_HOST=localhost
DB_PORT=5432
DB_NAME=sodematha
DB_USERNAME=postgres
SERVER_PORT=8080
SPRING_PROFILE=dev
```

**For Production:**
```bash
RAZORPAY_KEY_ID=rzp_live_...
RAZORPAY_KEY_SECRET=...
GCS_BUCKET_NAME=sodematha-media
```

## Troubleshooting

### "Connection refused" to PostgreSQL
```powershell
# Check service status
services.msc
# Find "postgresql-x64-16" and start it
```

### "Firebase initialization failed"
```powershell
# Check file exists
Test-Path backend/firebase-service-account.json
# Should return: True
```

### "Port 8080 already in use"
```powershell
# Find and kill process
netstat -ano | findstr :8080
taskkill /PID <process_id> /F
```

### "Flyway migration failed"
```sql
-- Check current version
psql -U postgres -d sodematha
SELECT * FROM flyway_schema_history;

-- Drop database and recreate (DEV ONLY!)
DROP DATABASE sodematha;
CREATE DATABASE sodematha;
```

## Maven Commands

```bash
# Clean build
mvn clean install

# Run tests
mvn test

# Skip tests
mvn clean install -DskipTests

# Run specific test
mvn test -Dtest=ArtifactServiceTest

# Check dependencies
mvn dependency:tree

# Update dependencies
mvn versions:display-dependency-updates
```

## Logs

**Console Output:** Real-time in terminal

**Log File:** `backend/logs/application.log`

**Tail logs:**
```powershell
Get-Content -Path backend/logs/application.log -Tail 50 -Wait
```

## Common HTTP Status Codes

| Code | Meaning | When |
|------|---------|------|
| 200 | OK | Successful GET, PUT, DELETE |
| 201 | Created | Successful POST |
| 400 | Bad Request | Validation failed |
| 401 | Unauthorized | Missing/invalid token |
| 403 | Forbidden | Not admin role |
| 404 | Not Found | Resource doesn't exist |
| 500 | Server Error | Backend error (check logs) |

## Firebase Service Account Setup

1. Go to: https://console.firebase.google.com/
2. Select your project
3. Settings (gear icon) → Project Settings
4. Service Accounts tab
5. Click "Generate new private key"
6. Save as `firebase-service-account.json`
7. Copy to `backend/` folder
8. **NEVER commit this file to git!**

## Spring Profiles

**Development (default):**
```bash
mvn spring-boot:run
# Uses application-dev.yml
# Detailed logging
# Debug mode enabled
```

**Production:**
```bash
mvn spring-boot:run -Dspring-boot.run.profiles=prod
# Uses application-prod.yml
# Minimal logging
# Performance optimized
```

## Docker Commands (Future)

```bash
# Build image
mvn spring-boot:build-image

# Run container
docker run -p 8080:8080 \
  -e DB_PASSWORD=password \
  -v $(pwd)/firebase-service-account.json:/app/firebase-service-account.json \
  sode-matha-backend:1.0.0
```

## Hot Reload (Development)

Backend auto-reloads when you save files (Spring Boot DevTools enabled).

**No restart needed for:**
- Service method changes
- Controller changes
- Configuration updates

**Restart needed for:**
- New dependencies in pom.xml
- Entity changes (database schema)
- Security configuration changes

## Performance Tips

### Database Queries
- Use pagination (`page` and `size` params)
- Limit results to what's needed
- Use category filters to reduce dataset

### Search Queries
- Keep search terms specific
- Use quotes for exact phrases: `"exact match"`
- Limit results with `size` parameter

### File Uploads
- Max sizes configured in application.yml
- Images: 5MB
- Audio: 20MB
- Video: 50MB
- PDFs: 10MB

## Team Workflow

**Backend changes:**
1. Pull latest code: `git pull`
2. Make changes
3. Test locally
4. Commit: `git add . && git commit -m "message"`
5. Push: `git push`
6. Notify team via chat

**Database changes:**
1. Create new migration file: `V2__Description.sql`
2. Place in `src/main/resources/db/migration/`
3. Restart backend (auto-applies migration)
4. Commit migration file

**Adding new endpoints:**
1. Create/update entity (if needed)
2. Create/update repository
3. Create/update service
4. Create/update controller
5. Test in Swagger
6. Document in API docs

## Get Help

**Setup issues:** See SETUP_GUIDE.md

**API questions:** Check Swagger UI

**Database errors:** Check Flyway migrations

**Authentication issues:** Verify Firebase token

**Contact:** samanthabburr3333@gmail.com

---
✅ **Ready to start? Run:** `mvn spring-boot:run`
