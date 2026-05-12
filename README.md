# Mini URL Shortener

A simple URL shortening service built with Python FastAPI, React, MongoDB, and Redis.

## Features

- Shorten long URLs to 5-character alphanumeric codes
- Prevents recursive shortening (shortened URLs cannot be shortened again)
- Each URL request generates a new unique short code (no duplicate prevention)
- Automatic expiration after 24 hours
- Click tracking and analytics
- Stacked chart visualization for click trends
- Responsive React frontend

## Tech Stack

- **Backend**: Python FastAPI
- **Frontend**: React
- **Database**: MongoDB (persistence)
- **Cache**: Redis (caching and expiration)
- **Deployment**: Docker, Docker Compose

## Prerequisites

- Docker
- Docker Compose

## Installation

1. Clone the repository
2. Navigate to the project directory
3. Start the services using Docker Compose:

```bash
docker-compose up -d
```

This will start:
- MongoDB on port 27017
- Redis on port 6379
- Backend API on port 8000
- Frontend on port 3000

## Usage

1. Open your browser and navigate to `http://localhost:3000`
2. Enter a long URL in the input field
3. Click "Shorten URL"
4. The shortened URL will be displayed with a copy button
5. Analytics will be shown below the shortened URL

## API Endpoints

- `POST /api/v1/urls/shorten` - Create a shortened URL
- `GET /{short_code}` - Redirect to original URL
- `GET /api/v1/urls/{short_code}/analytics` - Get URL analytics
- `GET /api/v1/urls/{short_code}/chart-data` - Get chart data

## Configuration

Environment variables can be modified in the `.env` file in the backend directory:

- `MONGODB_URI` - MongoDB connection string
- `REDIS_URL` - Redis connection string
- `BASE_URL` - Base URL for shortened links
- `EXPIRATION_HOURS` - Hours until URL expiration (default: 24)
- `SHORT_CODE_LENGTH` - Length of short codes (default: 5)

## Architecture

- MongoDB stores the URL mappings persistently
- Redis caches active URL mappings and handles automatic expiration
- Redis also tracks click counts with atomic increments
- The system prevents recursive shortening by checking if input URLs match the base URL
- Each request generates a new unique short code regardless of the original URL

## Analytics

The system tracks:
- Total click count for each short URL
- Creation and expiration dates
- Click trends over time (simulated in this basic implementation)