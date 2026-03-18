# Code Generation Plan — weather-app

## Unit Context
- **Unit Name**: weather-app
- **Type**: Full-stack web application (single unit, two tiers)
- **Frontend**: React + TypeScript (Vite), SPA
- **Backend**: Node.js + Express (TypeScript), API proxy
- **External API**: Weatherstack (`http://api.weatherstack.com/current`)
- **Deployment**: Local via npm scripts
- **Authentication**: None
- **Persistence**: None

## Project Structure

```
/Users/markhogben/ai-day/
├── backend/
│   ├── src/
│   │   ├── index.ts            # Express server entry point
│   │   ├── routes/
│   │   │   └── weather.ts      # /api/weather route handler
│   │   └── types/
│   │       └── weatherstack.ts # Weatherstack API response types
│   ├── tests/
│   │   └── weather.test.ts     # Backend unit tests
│   ├── package.json
│   └── tsconfig.json
├── frontend/
│   ├── src/
│   │   ├── main.tsx            # React entry point
│   │   ├── App.tsx             # Root component, state management
│   │   ├── components/
│   │   │   ├── SearchBar.tsx
│   │   │   ├── WeatherCard.tsx
│   │   │   └── WeatherBackground.tsx
│   │   ├── services/
│   │   │   └── weatherService.ts  # API client (calls backend)
│   │   ├── types/
│   │   │   └── weather.ts      # Frontend weather types
│   │   ├── hooks/
│   │   │   └── useGeolocation.ts  # Browser geolocation hook
│   │   └── index.css           # Global styles
│   ├── public/
│   ├── index.html
│   ├── package.json
│   ├── tsconfig.json
│   └── vite.config.ts
├── package.json                # Root workspace (run scripts)
├── .env.example                # API key template
└── README.md
```

---

## Generation Steps

### Step 1: Root project setup
- [x] Create `/Users/markhogben/ai-day/package.json` — root workspace with `dev`, `build`, `start` scripts that run both frontend and backend concurrently
- [x] Create `/Users/markhogben/ai-day/.env.example` — template with `WEATHERSTACK_API_KEY=your_key_here`
- [x] Create `/Users/markhogben/ai-day/.gitignore` — ignore node_modules, .env, dist, build

### Step 2: Backend project setup
- [x] Create `backend/package.json` — dependencies: express, cors, dotenv, node-fetch; devDependencies: typescript, ts-node, nodemon, @types/express, @types/cors, @types/node, jest, ts-jest, @types/jest
- [x] Create `backend/tsconfig.json` — strict TypeScript config targeting Node
- [x] Create `backend/src/types/weatherstack.ts` — TypeScript interfaces for Weatherstack API request and response (location, current weather object)

### Step 3: Backend Express server
- [x] Create `backend/src/routes/weather.ts` — GET `/api/weather` handler: reads `query` param, calls Weatherstack API using `WEATHERSTACK_API_KEY` env var, returns weather data or error JSON
- [x] Create `backend/src/index.ts` — Express app setup: CORS, JSON middleware, mounts `/api/weather` route, listens on port 3001

### Step 4: Backend tests
- [x] Create `backend/tests/weather.test.ts` — unit tests for the weather route: valid location returns data, missing query returns 400, invalid location returns 404-style error

### Step 5: Frontend project setup
- [x] Create `frontend/package.json` — dependencies: react, react-dom; devDependencies: vite, @vitejs/plugin-react, typescript, @types/react, @types/react-dom, vitest, @testing-library/react, @testing-library/jest-dom
- [x] Create `frontend/tsconfig.json` — strict TypeScript config for browser/React
- [x] Create `frontend/vite.config.ts` — Vite config with React plugin, proxy `/api` to `http://localhost:3001`
- [x] Create `frontend/index.html` — HTML entry point

### Step 6: Frontend types and services
- [x] Create `frontend/src/types/weather.ts` — TypeScript interfaces for `WeatherData` (location, temperature, feelslike, description, icon, humidity, windSpeed, windDir, visibility, uvIndex, cloudCover, pressure, isDay)
- [x] Create `frontend/src/services/weatherService.ts` — `fetchWeatherByLocation(location: string)` and `fetchWeatherByCoords(lat: number, lon: number)` functions that call `/api/weather`
- [x] Create `frontend/src/hooks/useGeolocation.ts` — custom hook that calls `navigator.geolocation.getCurrentPosition`, returns `{ lat, lon, error }`

### Step 7: Frontend components
- [x] Create `frontend/src/components/SearchBar.tsx` — search input with submit button; props: `onSearch(query: string)`, `isLoading: boolean`; `data-testid` on input and button
- [x] Create `frontend/src/components/WeatherCard.tsx` — displays all weather fields from `WeatherData`; includes weather icon image; `data-testid` on key elements
- [x] Create `frontend/src/components/WeatherBackground.tsx` — wrapper component that applies a CSS class based on weather condition (sunny, cloudy, rainy, snowy, night, foggy); wraps children

### Step 8: Root App component and styles
- [x] Create `frontend/src/App.tsx` — manages state (weatherData, loading, error); on mount calls `useGeolocation` and auto-fetches weather; renders `WeatherBackground` > `SearchBar` + (`WeatherCard` | error message | loading spinner)
- [x] Create `frontend/src/main.tsx` — React DOM render entry
- [x] Create `frontend/src/index.css` — global styles: CSS variables for theme colours, weather condition background gradients (sunny: warm yellow/orange, cloudy: grey/blue, rainy: dark blue/grey, snowy: white/light blue, night: deep navy/purple), responsive layout, card styles, loading spinner

### Step 9: Frontend tests
- [x] Create `frontend/src/components/SearchBar.test.tsx` — test renders, handles input, calls onSearch on submit
- [x] Create `frontend/src/components/WeatherCard.test.tsx` — test renders all weather fields with mock data

### Step 10: Documentation
- [x] Create `README.md` — project overview, prerequisites (Node 18+, Weatherstack API key), setup steps (`cp .env.example .env`, fill in key, `npm install`, `npm run dev`), what each part does

---

## Acceptance Criteria Traceability

| Acceptance Criterion | Implemented In |
|---|---|
| Search for city, see weather | Step 3 (backend route) + Step 7 (SearchBar) + Step 8 (App) |
| Default to browser location | Step 6 (useGeolocation) + Step 8 (App) |
| All FR-02 weather fields displayed | Step 7 (WeatherCard) |
| Condition-aware visual design | Step 7 (WeatherBackground) + Step 8 (index.css) |
| API key not in frontend | Step 3 (backend proxy) + Step 5 (Vite proxy config) |
| Single startup command | Step 1 (root package.json scripts) |
| Error handling | Step 3 (backend errors) + Step 8 (App error state) |
| Responsive on mobile | Step 8 (index.css media queries) |
