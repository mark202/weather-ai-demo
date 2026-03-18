# Code Generation Plan — map-feature

## Unit Context
- **Branch**: feature/map-integration
- **Change type**: Brownfield enhancement — additive only
- **Map library**: Leaflet + react-leaflet + OpenStreetMap tiles (no API key)

---

## Generation Steps

### Step 1: Install frontend map dependencies
- [x] Add `leaflet`, `react-leaflet`, `@types/leaflet` to `frontend/package.json`

### Step 2: Backend — add lat/lon to API response type
- [x] Modify `backend/src/types/weatherstack.ts` — add `lat: number; lon: number` to `WeatherApiResponse`

### Step 3: Backend — populate lat/lon in route handler
- [x] Modify `backend/src/routes/weather.ts` — parse `data.location.lat` and `data.location.lon` (strings) to numbers and include in the response object

### Step 4: Frontend — add lat/lon to WeatherData type
- [x] Modify `frontend/src/types/weather.ts` — add `lat: number; lon: number` to `WeatherData` interface

### Step 5: Create MapCard component
- [x] Create `frontend/src/components/MapCard.tsx` — Leaflet map, OSM tiles, marker at lat/lon, popup open by default showing city, temperature, description; full zoom/pan enabled

### Step 6: Wire MapCard into App
- [x] Modify `frontend/src/App.tsx` — import and render `<MapCard>` below `<WeatherCard>` when `weatherData` is set

### Step 7: Styles and Leaflet CSS
- [x] Modify `frontend/src/index.css` — add map container height (350px desktop / 220px mobile), border-radius, fix Leaflet default icon paths

---

## Acceptance Criteria Traceability

| Criterion | Step |
|---|---|
| Map below weather card | Step 6 |
| Centred on location | Step 5 |
| Popup open with city/temp/desc | Step 5 |
| Full interactive zoom/pan | Step 5 |
| OSM tiles + attribution | Step 5 |
| No map in error/empty/loading states | Step 6 |
| Responsive on mobile | Step 7 |
