# Mini URL Shortener Setup Guide

## Running the Application

### Option 1: Using Docker Compose (Recommended)

1. Make sure you have Docker and Docker Compose installed
2. Run the following command in the project root directory:

```bash
docker-compose up -d
```

3. The application will be available at:
   - API: http://localhost:8000
   - API Documentation: http://localhost:8000/docs
   - Frontend: Will be served from the backend at http://localhost:8000

### Option 2: Running Locally

#### Backend Setup:
1. Navigate to the backend directory:
```bash
cd backend
```

2. Create a virtual environment:
```bash
python -m venv venv
```

3. Activate the virtual environment:
```bash
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate
```

4. Install dependencies:
```bash
pip install -r requirements.txt
```

5. Make sure MongoDB and Redis are running on your system

6. Start the backend server:
```bash
python -c "import uvicorn; from app.main import app; uvicorn.run(app, host='0.0.0.0', port=8000)"
```

#### Frontend Setup (if running separately):
1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

## Environment Variables

Create a `.env` file in the backend directory with the following variables:

```env
MONGODB_URI=mongodb://localhost:27017/urlshortener
REDIS_URL=redis://localhost:6379
BASE_URL=http://localhost:8000
EXPIRATION_HOURS=24
SHORT_CODE_LENGTH=5
```

## API Endpoints

- `POST /api/v1/urls/shorten` - Create a shortened URL
- `GET /{short_code}` - Redirect to original URL
- `GET /api/v1/urls/{short_code}/analytics` - Get URL analytics
- `GET /api/v1/urls/{short_code}/chart-data` - Get chart data
- `GET /docs` - API documentation

## Features

- Shorten long URLs to 5-character alphanumeric codes
- Prevents recursive shortening (shortened URLs cannot be shortened again)
- Each URL request generates a new unique short code (no duplicate prevention)
- Automatic expiration after 24 hours
- Click tracking and analytics
- Stacked chart visualization for click trends
- Responsive React frontend