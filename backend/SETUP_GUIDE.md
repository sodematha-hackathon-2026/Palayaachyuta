# Backend Setup Guide

## Quick Start (5 minutes)

### Step 1: Install PostgreSQL

**Windows:**
1. Download PostgreSQL 16 from: https://www.postgresql.org/download/windows/
2. Run installer, use default port 5432
3. Set password for `postgres` user (remember this!)
4. Complete installation

**Verify installation:**
```powershell
psql --version
# Should show: psql (PostgreSQL) 16.x
```

### Step 2: Create Database

```powershell
# Open Command Prompt or PowerShell as Administrator
psql -U postgres
```

In PostgreSQL prompt:
```sql
CREATE DATABASE sodematha;
\l
# Verify database is created
\q
# Exit
```

### Step 3: Copy Firebase Credentials

1. Open Firebase Console: https://console.firebase.google.com/
2. Select your project (sodematha or similar)
3. Click gear icon → Project Settings
4. Go to "Service Accounts" tab
5. Click "Generate new private key"
6. Save the downloaded JSON file
7. **IMPORTANT**: Rename it to `firebase-service-account.json`
8. Copy to: `C:\Users\SAMANTH\Desktop\BOSSSS\backend\firebase-service-account.json`

### Step 4: Update Configuration

Edit `backend\src\main\resources\application-dev.yml`:

```yaml
spring:
  datasource:
    password: YOUR_POSTGRES_PASSWORD_HERE  # Change this!
```

### Step 5: Build and Run

```powershell
cd C:\Users\SAMANTH\Desktop\BOSSSS\backend

# First time build (downloads dependencies - takes 2-3 minutes)
mvn clean install

# Run the application
mvn spring-boot:run
```

**Expected output:**
```
Started SodeMathaBackendApplication in X.XXX seconds
```

### Step 6: Test API

Open browser and go to:
- http://localhost:8080/api/public/health

Should see:
```json
{
  "status": "UP",
  "timestamp": "2026-02-08T...",
  "service": "Sode Matha Backend",
  "version": "1.0.0"
}
```

### Step 7: Access Swagger UI

Open: http://localhost:8080/swagger-ui.html

You'll see all available API endpoints with documentation.

## Common Issues

### Issue: "Connection refused" to PostgreSQL

**Solution:**
```powershell
# Check if PostgreSQL is running
services.msc
# Find "postgresql-x64-16" service
# Right-click → Start
```

### Issue: "Failed to initialize Firebase"

**Solution:**
- Verify `firebase-service-account.json` exists in `backend/` folder
- Check the file is valid JSON (open in notepad)
- Ensure file path in `application.yml` is correct

### Issue: "Port 8080 already in use"

**Solution:**
```powershell
# Find process using port 8080
netstat -ano | findstr :8080
# Kill it (replace <PID> with actual process ID)
taskkill /PID <PID> /F

# Or change port in application-dev.yml:
server:
  port: 8081
```

### Issue: Maven not found

**Solution:**
```powershell
# Install Maven:
# 1. Download from https://maven.apache.org/download.cgi
# 2. Extract to C:\Program Files\Maven
# 3. Add to PATH:
setx PATH "%PATH%;C:\Program Files\Maven\bin"
# 4. Restart terminal and verify:
mvn -version
```

## Creating First Admin User

After the backend starts successfully:

1. Check `admin_users` table in database:
```sql
psql -U postgres -d sodematha
SELECT * FROM admin_users;
```

2. You should see the default admin:
   - Email: samanthabburr3333@gmail.com
   - Role: SUPER_ADMIN

3. This user needs to login via Firebase Auth in the mobile app first
4. Then their Firebase UID will be linked to admin role

## Next Steps

Once backend is running:

1. **Test Authentication**
   - Login to mobile app with admin email
   - Get Firebase ID token
   - Use Postman to test admin endpoints

2. **Add More Admins** (via database for now):
```sql
INSERT INTO admin_users (firebase_uid, email, name, role, is_active, created_at, updated_at)
VALUES ('<firebase_uid>', 'newadmin@example.com', 'New Admin', 'ADMIN', TRUE, NOW(), NOW());
```

3. **Upload Sample Data**
   - Use Swagger UI to upload artifacts
   - Add panchanga data
   - Create sample announcements

4. **Test Mobile Integration**
   - Update mobile app API URL to http://192.168.x.x:8080 (your local IP)
   - Test artifacts, panchanga, search features

## Development Workflow

```powershell
# Start PostgreSQL (if not running)
# Already automatic on Windows after installation

# Start backend
cd backend
mvn spring-boot:run

# Make code changes
# Backend auto-reloads with spring-boot-devtools

# Run tests
mvn test

# Check logs
# See console output or check logs/application.log
```

## Team Coordination

**Backend Developer Tasks:**
1. Review this setup guide
2. Get backend running locally
3. Test all endpoints in Swagger
4. Implement remaining controllers (already scaffolded)
5. Add error handling and validation

**Frontend Developer Tasks:**
1. Wait for backend to be accessible on network
2. Get API URL and sample tokens
3. Build admin dashboard using React/Next.js
4. Reference Swagger docs for API contracts

**Mobile Developer Tasks:**
1. Wait for content APIs to be ready
2. Replace local data with API calls
3. Implement search functionality
4. Add payment integration (after Razorpay setup)

## Production Deployment (Later)

Will deploy to Google Cloud Run (free tier):
- Database: Google Cloud SQL (free tier: db-f1-micro)
- Backend: Cloud Run (2M requests/month free)
- Total cost: ₹0-200/month

Steps will be provided when ready for production.

## Support

**Blocked? Contact:**
- Backend issues: [Backend developer]
- Database setup: [DevOps/Full-stack]
- Firebase issues: [Mobile developer]
- Email: samanthabburr3333@gmail.com
