# Palayaachyuta - AI-Powered Farmer Advisory Chatbot

A comprehensive multilingual voice-enabled chatbot designed specifically for Indian farmers, providing real-time agricultural advice, weather updates, market prices, and government scheme information through an intuitive conversational interface.

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [Key Features](#key-features)
3. [System Architecture](#system-architecture)
4. [Technology Stack](#technology-stack)
5. [File Structure](#file-structure)
6. [Detailed Component Documentation](#detailed-component-documentation)
7. [Installation & Setup](#installation--setup)
8. [Configuration](#configuration)
9. [API Endpoints](#api-endpoints)
10. [Database Schema](#database-schema)
11. [Flow Diagrams](#flow-diagrams)
12. [Usage Guide](#usage-guide)
13. [Contributing](#contributing)
14. [License](#license)

---

## Project Overview

**Palayaachyuta** (meaning "Protector of Crops" in Sanskrit) is an AI-powered agricultural advisory system that bridges the technology gap for Indian farmers. The platform leverages Google's Gemini AI, real-time weather APIs, and market data to provide personalized farming recommendations in multiple Indian languages.

### Mission
To empower farmers with instant access to agricultural knowledge, weather forecasts, market intelligence, and government schemes through natural voice conversations in their native language.

### Target Users
- Small and marginal farmers across India
- Agricultural extension workers
- Rural agricultural cooperatives
- Farming communities seeking real-time advisory

---

## Key Features

### 1. Multilingual Voice Interface
- **Supported Languages**: Hindi, Telugu, Tamil, Kannada, Malayalam, Bengali, Marathi, Gujarati, Punjabi, Odia, English
- **Speech-to-Text**: Real-time voice input processing using Web Speech API
- **Text-to-Speech**: Natural voice responses in selected language
- **Language Detection**: Automatic detection with manual override option

### 2. AI-Powered Advisory (Google Gemini)
- Crop-specific farming advice
- Pest and disease identification
- Soil health recommendations
- Seasonal planting guidance
- Organic farming techniques
- Water management strategies

### 3. Real-Time Weather Integration
- 7-day weather forecasts
- Location-based weather alerts
- Rainfall predictions
- Temperature and humidity tracking
- Agricultural weather advisories
- Frost and heat wave warnings

### 4. Market Price Intelligence
- Live mandi (market) prices
- Price trend analysis
- Best selling time recommendations
- Nearby market locations
- Commodity price comparisons
- Historical price data

### 5. Government Schemes Database
- Central government schemes (PM-KISAN, PMFBY, etc.)
- State-specific schemes
- Eligibility checker
- Application guidance
- Subsidy information
- Loan schemes for farmers

### 6. Conversation Management
- Persistent chat history
- Context-aware responses
- Session management
- Conversation export functionality
- Multi-device sync capability

---

## System Architecture

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                              CLIENT LAYER                                    │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │                     Web Browser (HTML5/CSS3/JS)                      │   │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌────────────┐  │   │
│  │  │   Voice     │  │   Chat      │  │  Weather    │  │  Market    │  │   │
│  │  │   Input     │  │   Interface │  │  Widget     │  │  Widget    │  │   │
│  │  └─────────────┘  └─────────────┘  └─────────────┘  └────────────┘  │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────────────────┘
                                      │
                                      ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                            APPLICATION LAYER                                 │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │                     Flask Web Server (Python)                        │   │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌────────────┐  │   │
│  │  │   Routes    │  │   Session   │  │   Auth      │  │  Template  │  │   │
│  │  │   Handler   │  │   Manager   │  │   Handler   │  │  Engine    │  │   │
│  │  └─────────────┘  └─────────────┘  └─────────────┘  └────────────┘  │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────────────────┘
                                      │
                                      ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                             SERVICE LAYER                                    │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐    │
│  │   Gemini     │  │   Weather    │  │   Market     │  │   Schemes    │    │
│  │   AI Client  │  │   Service    │  │   Service    │  │   Service    │    │
│  └──────────────┘  └──────────────┘  └──────────────┘  └──────────────┘    │
└─────────────────────────────────────────────────────────────────────────────┘
                                      │
                                      ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                           EXTERNAL APIs                                      │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐    │
│  │   Google     │  │   Weather    │  │   Agmarknet  │  │   Govt       │    │
│  │   Gemini     │  │   API        │  │   API        │  │   Portal     │    │
│  └──────────────┘  └──────────────┘  └──────────────┘  └──────────────┘    │
└─────────────────────────────────────────────────────────────────────────────┘
                                      │
                                      ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                            DATA LAYER                                        │
│  ┌──────────────────────────────────────────────────────────────────────┐  │
│  │                      SQLite Database                                  │  │
│  │  ┌────────────┐  ┌────────────┐  ┌────────────┐  ┌────────────┐     │  │
│  │  │   Users    │  │   Chats    │  │   Weather  │  │   Schemes  │     │  │
│  │  │   Table    │  │   Table    │  │   Cache    │  │   Table    │     │  │
│  │  └────────────┘  └────────────┘  └────────────┘  └────────────┘     │  │
│  └──────────────────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## Technology Stack

### Backend
| Technology | Version | Purpose |
|------------|---------|---------|
| Python | 3.9+ | Core programming language |
| Flask | 2.3.x | Web framework |
| Google Generative AI | Latest | Gemini AI integration |
| SQLite | 3.x | Local database |
| Requests | 2.31.x | HTTP client for APIs |
| python-dotenv | 1.0.x | Environment management |

### Frontend
| Technology | Purpose |
|------------|---------|
| HTML5 | Structure and semantics |
| CSS3 | Styling and animations |
| JavaScript (Vanilla) | Client-side logic |
| Web Speech API | Voice input/output |
| Font Awesome | Icons |
| Google Fonts | Typography (Poppins) |

### External APIs
| API | Purpose |
|-----|---------|
| Google Gemini | AI-powered responses |
| OpenWeatherMap / WeatherAPI | Weather data |
| Agmarknet | Market prices |
| Data.gov.in | Government schemes |

---

## File Structure

```
Palayaachyuta/
│
├── app.py                          # Main Flask application entry point
├── requirements.txt                # Python dependencies
├── .env                            # Environment variables (API keys)
├── .gitignore                      # Git ignore rules
├── README.md                       # Basic documentation
├── README_COMPLETE.md              # This comprehensive documentation
│
├── assets/                         # Static assets directory
│   ├── css/                        # Stylesheet files
│   │   └── styles.css              # Main application styles
│   │
│   ├── js/                         # JavaScript files
│   │   └── script.js               # Main client-side logic
│   │
│   └── images/                     # Image assets
│       ├── logo.png                # Application logo
│       ├── farmer-bg.jpg           # Background images
│       └── icons/                  # Custom icons
│
├── templates/                      # Jinja2 HTML templates
│   ├── index.html                  # Main chat interface
│   ├── base.html                   # Base template with common elements
│   ├── login.html                  # User authentication page
│   ├── register.html               # User registration page
│   ├── dashboard.html              # User dashboard
│   ├── weather.html                # Weather information page
│   ├── market.html                 # Market prices page
│   ├── schemes.html                # Government schemes page
│   └── about.html                  # About page
│
├── services/                       # Backend service modules
│   ├── __init__.py                 # Services package initializer
│   ├── gemini_service.py           # Google Gemini AI integration
│   ├── weather_service.py          # Weather API integration
│   ├── market_service.py           # Market price data service
│   ├── schemes_service.py          # Government schemes service
│   └── translation_service.py      # Language translation utilities
│
├── models/                         # Database models
│   ├── __init__.py                 # Models package initializer
│   ├── user.py                     # User model
│   ├── chat.py                     # Chat/conversation model
│   └── database.py                 # Database connection utilities
│
├── utils/                          # Utility functions
│   ├── __init__.py                 # Utils package initializer
│   ├── helpers.py                  # General helper functions
│   ├── validators.py               # Input validation utilities
│   └── constants.py                # Application constants
│
├── config/                         # Configuration files
│   ├── __init__.py                 # Config package initializer
│   ├── settings.py                 # Application settings
│   └── languages.py                # Language configuration
│
├── data/                           # Static data files
│   ├── schemes.json                # Government schemes database
│   ├── crops.json                  # Crop information database
│   ├── markets.json                # Market location data
│   └── translations/               # Translation files
│       ├── hi.json                 # Hindi translations
│       ├── te.json                 # Telugu translations
│       ├── ta.json                 # Tamil translations
│       └── ...                     # Other language files
│
├── tests/                          # Test suite
│   ├── __init__.py                 # Tests package initializer
│   ├── test_app.py                 # Application tests
│   ├── test_gemini.py              # Gemini service tests
│   ├── test_weather.py             # Weather service tests
│   └── test_market.py              # Market service tests
│
└── docs/                           # Additional documentation
    ├── API.md                      # API documentation
    ├── DEPLOYMENT.md               # Deployment guide
    └── CONTRIBUTING.md             # Contribution guidelines
```

---

## Detailed Component Documentation

### 1. Main Application (`app.py`)

The entry point of the application that initializes Flask and defines all routes.

```python
# Core Responsibilities:
# - Initialize Flask application
# - Configure session management
# - Register all route handlers
# - Initialize database connections
# - Set up error handlers
# - Configure CORS and security headers
```

#### Route Definitions:

| Route | Method | Description |
|-------|--------|-------------|
| `/` | GET | Home page / Chat interface |
| `/chat` | POST | Process chat messages |
| `/voice` | POST | Process voice input |
| `/weather` | GET | Get weather data |
| `/weather/<location>` | GET | Get weather for specific location |
| `/market` | GET | Get market prices |
| `/market/<commodity>` | GET | Get prices for specific commodity |
| `/schemes` | GET | List government schemes |
| `/schemes/<scheme_id>` | GET | Get scheme details |
| `/login` | GET, POST | User authentication |
| `/register` | GET, POST | User registration |
| `/logout` | GET | User logout |
| `/history` | GET | Get chat history |
| `/clear-history` | POST | Clear chat history |
| `/settings` | GET, POST | User settings |
| `/language/<lang_code>` | POST | Change language |

### 2. Gemini AI Service (`services/gemini_service.py`)

Handles all interactions with Google's Gemini AI model.

```python
class GeminiService:
    """
    Manages AI-powered conversations for agricultural advice.
    
    Key Methods:
    - initialize(): Set up Gemini client with API key
    - generate_response(prompt, context): Get AI response
    - get_farming_advice(query, crop, location): Specialized farming advice
    - identify_pest(image_data): Pest identification from images
    - get_crop_recommendation(soil_type, season, location): Crop suggestions
    """
```

#### System Prompt Configuration:
The Gemini model is configured with a specialized agricultural system prompt:

```
You are Palayaachyuta, an expert agricultural advisor for Indian farmers.
You provide advice on:
- Crop selection and cultivation techniques
- Pest and disease management
- Soil health and fertilizer recommendations
- Irrigation and water management
- Weather-based farming decisions
- Government schemes and subsidies
- Market prices and selling strategies

Always respond in the user's preferred language.
Provide practical, actionable advice suitable for small-scale farmers.
Consider local conditions, seasons, and traditional farming practices.
```

### 3. Weather Service (`services/weather_service.py`)

Provides real-time weather data and agricultural weather advisories.

```python
class WeatherService:
    """
    Fetches and processes weather data for farming decisions.
    
    Key Methods:
    - get_current_weather(location): Current conditions
    - get_forecast(location, days): Multi-day forecast
    - get_agricultural_advisory(location): Farming-specific weather advice
    - get_rainfall_prediction(location): Rainfall forecasts
    - check_weather_alerts(location): Weather warnings
    """
```

#### Weather Data Structure:
```json
{
    "location": "Hyderabad, Telangana",
    "current": {
        "temperature": 32,
        "humidity": 65,
        "wind_speed": 12,
        "condition": "Partly Cloudy",
        "uv_index": 7
    },
    "forecast": [
        {
            "date": "2026-02-14",
            "max_temp": 34,
            "min_temp": 22,
            "rainfall_chance": 20,
            "condition": "Sunny"
        }
    ],
    "agricultural_advisory": {
        "irrigation": "Reduce watering - rainfall expected",
        "spraying": "Avoid spraying - windy conditions",
        "harvesting": "Good conditions for harvesting"
    }
}
```

### 4. Market Service (`services/market_service.py`)

Provides real-time market prices and trading recommendations.

```python
class MarketService:
    """
    Fetches market prices and provides trading intelligence.
    
    Key Methods:
    - get_commodity_prices(commodity, state): Current prices
    - get_nearby_markets(location): Local market information
    - get_price_trends(commodity, period): Historical trends
    - get_best_selling_time(commodity): Optimal selling advice
    - compare_markets(commodity, markets): Price comparison
    """
```

#### Market Data Structure:
```json
{
    "commodity": "Rice",
    "state": "Telangana",
    "markets": [
        {
            "market_name": "Warangal",
            "min_price": 2100,
            "max_price": 2350,
            "modal_price": 2200,
            "date": "2026-02-14"
        }
    ],
    "trend": "increasing",
    "recommendation": "Good time to sell - prices above average"
}
```

### 5. Schemes Service (`services/schemes_service.py`)

Database of government agricultural schemes and subsidies.

```python
class SchemesService:
    """
    Provides information on government schemes for farmers.
    
    Key Methods:
    - get_all_schemes(): List all available schemes
    - get_scheme_details(scheme_id): Detailed scheme info
    - check_eligibility(farmer_profile, scheme_id): Eligibility check
    - get_state_schemes(state_code): State-specific schemes
    - get_application_process(scheme_id): How to apply
    """
```

#### Supported Government Schemes:

| Scheme | Description | Benefit |
|--------|-------------|---------|
| PM-KISAN | Pradhan Mantri Kisan Samman Nidhi | ₹6,000/year direct transfer |
| PMFBY | Pradhan Mantri Fasal Bima Yojana | Crop insurance |
| KCC | Kisan Credit Card | Low-interest farm loans |
| PM-KUSUM | Solar pump subsidy | 60-90% subsidy on solar pumps |
| Soil Health Card | Free soil testing | Fertilizer recommendations |
| eNAM | Electronic National Agriculture Market | Online trading platform |

### 6. Frontend Interface (`templates/index.html` & `assets/js/script.js`)

The main user interface providing chat functionality.

#### UI Components:

1. **Header Section**
   - Logo and branding
   - Language selector dropdown
   - User profile/settings access
   - Navigation menu

2. **Chat Container**
   - Message display area
   - Auto-scroll to latest messages
   - Message timestamps
   - Typing indicators

3. **Input Section**
   - Text input field
   - Voice input button (microphone)
   - Send button
   - Quick action buttons

4. **Sidebar Widgets**
   - Weather widget
   - Market prices ticker
   - Scheme highlights
   - Quick links

#### JavaScript Functions:

```javascript
// Core Functions
initializeApp()           // App initialization
setupSpeechRecognition()  // Voice input setup
setupSpeechSynthesis()    // Voice output setup
changeLanguage(langCode)  // Language switching

// Chat Functions
sendMessage(message)      // Send user message
displayMessage(msg, type) // Display in chat
processResponse(data)     // Handle AI response
clearChat()               // Clear conversation

// Voice Functions
startListening()          // Begin voice capture
stopListening()           // End voice capture
speakResponse(text)       // Text-to-speech output

// API Functions
fetchWeather(location)    // Get weather data
fetchMarketPrices(crop)   // Get market prices
fetchSchemes()            // Get scheme list

// Utility Functions
formatTimestamp(date)     // Format message times
sanitizeInput(text)       // Clean user input
showLoading()             // Display loader
hideLoading()             // Hide loader
showError(message)        // Display errors
```

### 7. Styling (`assets/css/styles.css`)

Comprehensive CSS styling with responsive design.

#### Design System:

```css
/* Color Palette */
--primary-color: #2E7D32;      /* Forest Green */
--secondary-color: #81C784;    /* Light Green */
--accent-color: #FF9800;       /* Orange */
--background-color: #F5F5F5;   /* Light Gray */
--text-color: #333333;         /* Dark Gray */
--white: #FFFFFF;
--error-color: #D32F2F;        /* Red */
--success-color: #388E3C;      /* Green */

/* Typography */
--font-family: 'Poppins', sans-serif;
--font-size-base: 16px;
--font-size-large: 20px;
--font-size-small: 14px;

/* Spacing */
--spacing-xs: 4px;
--spacing-sm: 8px;
--spacing-md: 16px;
--spacing-lg: 24px;
--spacing-xl: 32px;
```

#### Responsive Breakpoints:

| Breakpoint | Target Devices |
|------------|----------------|
| < 480px | Mobile phones |
| 480px - 768px | Large phones, small tablets |
| 768px - 1024px | Tablets |
| 1024px - 1200px | Small laptops |
| > 1200px | Desktops |

---

## Installation & Setup

### Prerequisites

- Python 3.9 or higher
- pip (Python package manager)
- Git
- Google Cloud account (for Gemini API)
- Internet connection

### Step-by-Step Installation

#### 1. Clone the Repository
```bash
git clone https://github.com/cognisynctech/Palayaachyuta.git
cd Palayaachyuta
```

#### 2. Create Virtual Environment
```bash
# Windows
python -m venv venv
venv\Scripts\activate

# Linux/macOS
python3 -m venv venv
source venv/bin/activate
```

#### 3. Install Dependencies
```bash
pip install -r requirements.txt
```

#### 4. Configure Environment Variables
Create a `.env` file in the root directory:
```env
# Required
GEMINI_API_KEY=your_google_gemini_api_key

# Optional
WEATHER_API_KEY=your_weather_api_key
MARKET_API_KEY=your_market_api_key
SECRET_KEY=your_flask_secret_key
DEBUG=True
DATABASE_URL=sqlite:///palayaachyuta.db
```

#### 5. Initialize Database
```bash
python -c "from models.database import init_db; init_db()"
```

#### 6. Run the Application
```bash
# Development mode
python app.py

# Production mode with Gunicorn
gunicorn -w 4 -b 0.0.0.0:5000 app:app
```

#### 7. Access the Application
Open your browser and navigate to:
```
http://localhost:5000
```

---

## Configuration

### Environment Variables

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `GEMINI_API_KEY` | Yes | - | Google Gemini API key |
| `WEATHER_API_KEY` | No | - | Weather service API key |
| `MARKET_API_KEY` | No | - | Market data API key |
| `SECRET_KEY` | No | Random | Flask session secret |
| `DEBUG` | No | False | Enable debug mode |
| `DATABASE_URL` | No | SQLite | Database connection string |
| `LOG_LEVEL` | No | INFO | Logging verbosity |
| `MAX_HISTORY` | No | 100 | Max chat messages to store |
| `DEFAULT_LANGUAGE` | No | en | Default interface language |

### Language Configuration (`config/languages.py`)

```python
SUPPORTED_LANGUAGES = {
    'en': {
        'name': 'English',
        'native_name': 'English',
        'code': 'en-IN',
        'voice': 'en-IN-Standard-A'
    },
    'hi': {
        'name': 'Hindi',
        'native_name': 'हिन्दी',
        'code': 'hi-IN',
        'voice': 'hi-IN-Standard-A'
    },
    'te': {
        'name': 'Telugu',
        'native_name': 'తెలుగు',
        'code': 'te-IN',
        'voice': 'te-IN-Standard-A'
    },
    'ta': {
        'name': 'Tamil',
        'native_name': 'தமிழ்',
        'code': 'ta-IN',
        'voice': 'ta-IN-Standard-A'
    },
    'kn': {
        'name': 'Kannada',
        'native_name': 'ಕನ್ನಡ',
        'code': 'kn-IN',
        'voice': 'kn-IN-Standard-A'
    },
    'ml': {
        'name': 'Malayalam',
        'native_name': 'മലയാളം',
        'code': 'ml-IN',
        'voice': 'ml-IN-Standard-A'
    },
    'bn': {
        'name': 'Bengali',
        'native_name': 'বাংলা',
        'code': 'bn-IN',
        'voice': 'bn-IN-Standard-A'
    },
    'mr': {
        'name': 'Marathi',
        'native_name': 'मराठी',
        'code': 'mr-IN',
        'voice': 'mr-IN-Standard-A'
    },
    'gu': {
        'name': 'Gujarati',
        'native_name': 'ગુજરાતી',
        'code': 'gu-IN',
        'voice': 'gu-IN-Standard-A'
    },
    'pa': {
        'name': 'Punjabi',
        'native_name': 'ਪੰਜਾਬੀ',
        'code': 'pa-IN',
        'voice': 'pa-IN-Standard-A'
    },
    'or': {
        'name': 'Odia',
        'native_name': 'ଓଡ଼ିଆ',
        'code': 'or-IN',
        'voice': 'or-IN-Standard-A'
    }
}
```

---

## API Endpoints

### Chat Endpoints

#### POST `/chat`
Send a message to the AI chatbot.

**Request:**
```json
{
    "message": "What crops should I plant in summer?",
    "language": "en",
    "context": {
        "location": "Hyderabad",
        "soil_type": "black soil"
    }
}
```

**Response:**
```json
{
    "success": true,
    "response": "For summer in Hyderabad with black soil, consider...",
    "suggestions": ["Cotton", "Groundnut", "Sunflower"],
    "timestamp": "2026-02-14T10:30:00Z"
}
```

#### POST `/voice`
Process voice input.

**Request:**
```json
{
    "audio_data": "base64_encoded_audio",
    "language": "hi"
}
```

**Response:**
```json
{
    "success": true,
    "transcription": "मेरी फसल में कीड़े लग गए हैं",
    "response": "कीड़ों की समस्या के लिए...",
    "audio_response": "base64_encoded_audio"
}
```

### Weather Endpoints

#### GET `/weather?location={location}`
Get current weather and forecast.

**Response:**
```json
{
    "success": true,
    "location": "Hyderabad",
    "current": {
        "temperature": 32,
        "humidity": 65,
        "condition": "Partly Cloudy"
    },
    "forecast": [...],
    "advisory": "Good conditions for spraying pesticides"
}
```

### Market Endpoints

#### GET `/market?commodity={commodity}&state={state}`
Get market prices for a commodity.

**Response:**
```json
{
    "success": true,
    "commodity": "Rice",
    "state": "Telangana",
    "prices": [
        {
            "market": "Warangal",
            "price": 2200,
            "trend": "up"
        }
    ]
}
```

### Schemes Endpoints

#### GET `/schemes`
List all government schemes.

**Response:**
```json
{
    "success": true,
    "schemes": [
        {
            "id": "pm-kisan",
            "name": "PM-KISAN",
            "description": "Direct income support",
            "benefit": "₹6,000/year"
        }
    ]
}
```

#### GET `/schemes/{scheme_id}`
Get detailed scheme information.

---

## Database Schema

### Users Table
```sql
CREATE TABLE users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    phone VARCHAR(15),
    location VARCHAR(100),
    preferred_language VARCHAR(5) DEFAULT 'en',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Chats Table
```sql
CREATE TABLE chats (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER REFERENCES users(id),
    session_id VARCHAR(100) NOT NULL,
    message TEXT NOT NULL,
    response TEXT NOT NULL,
    language VARCHAR(5),
    context JSON,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Weather Cache Table
```sql
CREATE TABLE weather_cache (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    location VARCHAR(100) NOT NULL,
    data JSON NOT NULL,
    cached_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    expires_at TIMESTAMP NOT NULL
);
```

### User Preferences Table
```sql
CREATE TABLE user_preferences (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER REFERENCES users(id),
    crops JSON,
    notifications_enabled BOOLEAN DEFAULT TRUE,
    voice_enabled BOOLEAN DEFAULT TRUE,
    theme VARCHAR(20) DEFAULT 'light',
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

## Flow Diagrams

### User Conversation Flow

```
┌─────────────┐
│   Start     │
└──────┬──────┘
       │
       ▼
┌─────────────────┐
│  User Opens     │
│  Application    │
└────────┬────────┘
         │
         ▼
┌─────────────────┐     ┌─────────────────┐
│  Select         │────►│  Load Language  │
│  Language       │     │  Resources      │
└────────┬────────┘     └─────────────────┘
         │
         ▼
┌─────────────────┐
│  Voice or       │
│  Text Input?    │
└────────┬────────┘
         │
    ┌────┴────┐
    │         │
    ▼         ▼
┌───────┐ ┌────────┐
│ Voice │ │  Text  │
└───┬───┘ └───┬────┘
    │         │
    ▼         │
┌───────────┐ │
│  Speech   │ │
│  to Text  │ │
└─────┬─────┘ │
      │       │
      └───┬───┘
          │
          ▼
┌─────────────────┐
│  Detect Query   │
│  Intent         │
└────────┬────────┘
         │
    ┌────┴────────┬──────────┬──────────┐
    │             │          │          │
    ▼             ▼          ▼          ▼
┌────────┐  ┌─────────┐ ┌─────────┐ ┌─────────┐
│Farming │  │ Weather │ │ Market  │ │ Schemes │
│ Advice │  │  Query  │ │  Query  │ │  Query  │
└───┬────┘  └────┬────┘ └────┬────┘ └────┬────┘
    │            │           │           │
    ▼            ▼           ▼           ▼
┌────────┐  ┌─────────┐ ┌─────────┐ ┌─────────┐
│ Gemini │  │ Weather │ │ Market  │ │ Schemes │
│   AI   │  │   API   │ │   API   │ │Database │
└───┬────┘  └────┬────┘ └────┬────┘ └────┬────┘
    │            │           │           │
    └────────────┴───────────┴───────────┘
                      │
                      ▼
            ┌─────────────────┐
            │  Format         │
            │  Response       │
            └────────┬────────┘
                     │
                     ▼
            ┌─────────────────┐
            │  Translate      │
            │  (if needed)    │
            └────────┬────────┘
                     │
                ┌────┴────┐
                │         │
                ▼         ▼
          ┌─────────┐ ┌─────────┐
          │ Display │ │  Speak  │
          │  Text   │ │Response │
          └─────────┘ └─────────┘
                │         │
                └────┬────┘
                     │
                     ▼
            ┌─────────────────┐
            │  Save to        │
            │  History        │
            └────────┬────────┘
                     │
                     ▼
            ┌─────────────────┐
            │  Wait for       │
            │  Next Input     │
            └─────────────────┘
```

### Voice Processing Flow

```
┌─────────────────┐
│  Microphone     │
│  Button Click   │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Initialize     │
│  Speech API     │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Start Audio    │
│  Capture        │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  User Speaking  │◄──┐
└────────┬────────┘   │
         │            │
         ▼            │
┌─────────────────┐   │
│  Silence        │───┘
│  Detected?      │
└────────┬────────┘
         │ Yes
         ▼
┌─────────────────┐
│  Stop Audio     │
│  Capture        │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Send to        │
│  Speech-to-Text │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Get            │
│  Transcription  │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Process as     │
│  Text Query     │
└─────────────────┘
```

### Weather Advisory Flow

```
┌─────────────────┐
│  Weather Query  │
│  Received       │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Extract        │
│  Location       │
└────────┬────────┘
         │
         ▼
┌─────────────────┐     ┌─────────────────┐
│  Check Cache    │────►│  Cache Valid?   │
└─────────────────┘     └────────┬────────┘
                                 │
                    ┌────────────┴────────────┐
                    │ No                      │ Yes
                    ▼                         ▼
           ┌─────────────────┐       ┌─────────────────┐
           │  Call Weather   │       │  Return Cached  │
           │  API            │       │  Data           │
           └────────┬────────┘       └─────────────────┘
                    │
                    ▼
           ┌─────────────────┐
           │  Parse Weather  │
           │  Data           │
           └────────┬────────┘
                    │
                    ▼
           ┌─────────────────┐
           │  Generate Agri  │
           │  Advisory       │
           └────────┬────────┘
                    │
                    ▼
           ┌─────────────────┐
           │  Cache Results  │
           └────────┬────────┘
                    │
                    ▼
           ┌─────────────────┐
           │  Return to      │
           │  User           │
           └─────────────────┘
```

---

## Usage Guide

### Getting Started

1. **Open the Application**
   - Navigate to `http://localhost:5000`
   - Select your preferred language from the dropdown

2. **Voice or Text Input**
   - Click the microphone icon for voice input
   - Or type your question in the text field

3. **Ask Agricultural Questions**
   - "What crops should I plant this season?"
   - "How to control pests on my cotton crop?"
   - "What's the weather forecast for next week?"
   - "Show me rice prices in Telangana"
   - "What government schemes can I apply for?"

### Sample Conversations

#### Crop Advisory
```
User: "मेरे खेत में कौन सी फसल लगाऊं? मिट्टी काली है और सिंचाई की सुविधा है।"

Bot: "काली मिट्टी और सिंचाई सुविधा के साथ, आप इस मौसम में निम्न फसलें लगा सकते हैं:
1. गेहूं - अच्छी पैदावार और बाजार मूल्य
2. चना - कम पानी, अच्छा मुनाफा
3. सरसों - तेल की मांग अधिक

क्या आप किसी फसल के बारे में विस्तार से जानना चाहते हैं?"
```

#### Weather Query
```
User: "తెలంగాణలో వచ్చే వారం వాతావరణం ఎలా ఉంటుంది?"

Bot: "తెలంగాణలో వచ్చే వారం వాతావరణ అంచనా:
🌡️ ఉష్ణోగ్రత: 28-35°C
🌧️ వర్షం: సోమవారం మరియు మంగళవారం తేలికపాటి వర్షాలు
💨 గాలి: 10-15 km/h

🌾 వ్యవసాయ సలహా:
- వర్షాల ముందు పురుగుమందులు పిచికారీ చేయండి
- నీటిపారుదల తగ్గించండి"
```

#### Market Prices
```
User: "What are today's rice prices in Karnataka?"

Bot: "Rice prices in Karnataka (Feb 14, 2026):

| Market | Min (₹/qtl) | Max (₹/qtl) | Modal |
|--------|-------------|-------------|-------|
| Davangere | 2,100 | 2,350 | 2,200 |
| Bellary | 2,050 | 2,300 | 2,180 |
| Raichur | 2,080 | 2,320 | 2,190 |

📈 Trend: Prices increased 3% from last week
💡 Advice: Good time to sell - prices above monthly average"
```

#### Government Schemes
```
User: "PM-KISAN योजना के बारे में बताएं"

Bot: "PM-KISAN योजना की जानकारी:

📋 योजना: प्रधानमंत्री किसान सम्मान निधि
💰 लाभ: ₹6,000 प्रति वर्ष (₹2,000 तीन किस्तों में)

✅ पात्रता:
- भूमि धारक किसान परिवार
- 2 हेक्टेयर तक की भूमि

📝 आवेदन प्रक्रिया:
1. नजदीकी CSC केंद्र पर जाएं
2. आधार कार्ड, भूमि दस्तावेज लाएं
3. बैंक खाता विवरण दें

🔗 आधिकारिक वेबसाइट: pmkisan.gov.in"
```

### Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Enter` | Send message |
| `Ctrl + M` | Toggle microphone |
| `Ctrl + L` | Change language |
| `Ctrl + H` | View history |
| `Ctrl + /` | Show shortcuts |
| `Esc` | Close dialogs |

### Tips for Better Responses

1. **Be Specific**: Include location, crop name, and specific issue
2. **Use Voice**: The system understands natural speech in local languages
3. **Provide Context**: Mention soil type, irrigation, previous crops
4. **Ask Follow-ups**: Drill down into specific topics
5. **Check Weather First**: Get weather advisory before planning activities

---

## Deployment

### Docker Deployment

```dockerfile
# Dockerfile
FROM python:3.9-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

EXPOSE 5000

CMD ["gunicorn", "-w", "4", "-b", "0.0.0.0:5000", "app:app"]
```

```bash
# Build and run
docker build -t palayaachyuta .
docker run -p 5000:5000 --env-file .env palayaachyuta
```

### Cloud Deployment

#### Google Cloud Run
```bash
gcloud run deploy palayaachyuta \
  --source . \
  --platform managed \
  --region asia-south1 \
  --allow-unauthenticated
```

#### Heroku
```bash
heroku create palayaachyuta
heroku config:set GEMINI_API_KEY=your_key
git push heroku main
```

#### AWS Elastic Beanstalk
```bash
eb init -p python-3.9 palayaachyuta
eb create palayaachyuta-env
eb deploy
```

---

## Testing

### Running Tests

```bash
# All tests
pytest

# Specific test file
pytest tests/test_gemini.py

# With coverage
pytest --cov=.

# Verbose output
pytest -v
```

### Test Categories

```bash
# Unit tests
pytest tests/unit/

# Integration tests
pytest tests/integration/

# API tests
pytest tests/api/
```

---

## Contributing

### Development Setup

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Make your changes
4. Run tests: `pytest`
5. Commit: `git commit -m 'Add amazing feature'`
6. Push: `git push origin feature/amazing-feature`
7. Open a Pull Request

### Code Style

- Follow PEP 8 for Python code
- Use meaningful variable names
- Add docstrings to functions
- Comment complex logic
- Keep functions small and focused

### Commit Messages

Follow conventional commits:
- `feat:` New feature
- `fix:` Bug fix
- `docs:` Documentation
- `style:` Formatting
- `refactor:` Code restructuring
- `test:` Adding tests
- `chore:` Maintenance

---

## Troubleshooting

### Common Issues

#### Voice Input Not Working
- Check browser microphone permissions
- Ensure HTTPS connection (required for Web Speech API)
- Try a different browser (Chrome recommended)

#### Gemini API Errors
- Verify API key is correct
- Check API quota limits
- Ensure internet connectivity

#### Slow Responses
- Check internet connection
- Verify API rate limits
- Enable response caching

#### Database Errors
- Run `python -c "from models.database import init_db; init_db()"`
- Check file permissions
- Verify SQLite installation

---

## Security Considerations

- API keys stored in environment variables
- Input sanitization on all user inputs
- HTTPS enforced in production
- Session management with secure cookies
- Rate limiting on API endpoints
- SQL injection prevention with parameterized queries

---

## Roadmap

### Upcoming Features

- [ ] Image-based pest/disease detection
- [ ] Crop yield prediction using ML
- [ ] Integration with IoT sensors
- [ ] SMS/WhatsApp integration
- [ ] Offline mode with PWA
- [ ] Multi-farm management
- [ ] Expense tracking and analytics
- [ ] Community forum integration

---

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## Acknowledgments

- Google Gemini AI for powering intelligent responses
- Indian Meteorological Department for weather data
- Agmarknet for market price information
- Ministry of Agriculture for scheme details
- All contributors and testers

---

<p align="center">
  Made with ❤️ for Indian Farmers
</p>
