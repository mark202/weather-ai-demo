# Weather Dashboard

An engaging weather web application that displays current weather conditions for any location using the [Weatherstack API](https://weatherstack.com/).

## Features

- Search for any city or location worldwide
- Auto-detects your current location on load (requires browser permission)
- Displays temperature, feels-like, humidity, wind, visibility, UV index, cloud cover, and pressure
- Condition-aware visual themes (sunny, cloudy, rainy, snowy, foggy, night)
- Responsive — works on desktop and mobile

## Architecture

```
frontend/   React + TypeScript (Vite) — browser SPA
backend/    Node.js + Express (TypeScript) — API proxy, protects API key
```

The frontend proxies all `/api` requests to the backend during development (via Vite's proxy). The backend calls the Weatherstack API server-side so the API key is never exposed to the browser.

## Prerequisites

- **Node.js** 18 or later
- **npm** 9 or later
- A free **Weatherstack API key** — sign up at [weatherstack.com](https://weatherstack.com/)

## Setup

### 1. Clone and configure environment

```bash
cp .env.example .env
```

Edit `.env` and add your Weatherstack API key:

```
WEATHERSTACK_API_KEY=your_actual_key_here
```

### 2. Install dependencies

```bash
npm run install:all
```

This installs dependencies for the root, backend, and frontend.

### 3. Start the development servers

```bash
npm run dev
```

This starts both servers concurrently:
- **Backend**: http://localhost:3001
- **Frontend**: http://localhost:5173

Open http://localhost:5173 in your browser.

## Running Tests

```bash
# All tests
npm test

# Backend only
npm run dev:backend  # then in another terminal:
cd backend && npm test

# Frontend only
cd frontend && npm test
```

## Project Structure

```
.
├── backend/
│   ├── src/
│   │   ├── index.ts              # Express server entry
│   │   ├── routes/weather.ts     # /api/weather proxy route
│   │   └── types/weatherstack.ts # API type definitions
│   └── tests/
│       └── weather.test.ts
├── frontend/
│   ├── src/
│   │   ├── App.tsx               # Root component
│   │   ├── main.tsx              # React entry point
│   │   ├── index.css             # Global styles & themes
│   │   ├── components/
│   │   │   ├── SearchBar.tsx
│   │   │   ├── WeatherCard.tsx
│   │   │   └── WeatherBackground.tsx
│   │   ├── services/
│   │   │   └── weatherService.ts
│   │   ├── hooks/
│   │   │   └── useGeolocation.ts
│   │   └── types/
│   │       └── weather.ts
│   └── index.html
├── .env.example
└── package.json
```

## Notes

- The free Weatherstack tier uses HTTP (not HTTPS). The backend proxy handles this server-side so the browser always communicates with the backend over localhost.
- Weather data is fetched live on each search — no caching.
