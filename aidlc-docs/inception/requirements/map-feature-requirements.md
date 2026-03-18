# Requirements — Map Feature (feature/map-integration)

## Intent Analysis

- **User Request**: Add an open source map showing the searched location alongside the weather data
- **Request Type**: Enhancement — new UI component added to existing weather-app
- **Scope Estimate**: Single new component + minor additions to backend response and frontend types
- **Complexity Estimate**: Simple (Leaflet + OpenStreetMap, well-established pattern)

---

## Answers Summary

| Question | Answer |
|---|---|
| Map position | Below the weather card (stacked vertically) |
| Map content | Pin + popup with city name, temperature, and weather description |
| Interactivity | Full — user can zoom and pan freely |
| Tile style | Standard OpenStreetMap |

---

## Functional Requirements

### MFR-01: Map Display
- A map is displayed below the `WeatherCard` whenever weather data is loaded
- The map is centred on the coordinates of the searched location
- Default zoom level: 11 (city-level view)

### MFR-02: Location Marker
- A pin/marker is placed at the exact coordinates of the location
- On load the marker popup is open by default (no click required)
- Popup content:
  - City name and country
  - Temperature in °C
  - Weather description (e.g. "Partly Cloudy")

### MFR-03: Map Interactivity
- Full interactive map: user can zoom in/out (scroll wheel + buttons) and pan freely
- Standard Leaflet controls (zoom buttons) are visible

### MFR-04: Map Tile Provider
- Tiles served from **OpenStreetMap** (no API key required, open licence)
- Attribution displayed as required by OSM licence

### MFR-05: Backend Coordinates
- The backend `/api/weather` response must include `lat` and `lon` (numeric) for the resolved location
- These are sourced from the Weatherstack `location.lat` / `location.lon` fields

### MFR-06: No Map When No Data
- The map is not rendered when the app is in the empty, loading, error, or not-found states
- The map only appears alongside a valid `WeatherCard`

---

## Non-Functional Requirements

### MNFR-01: Library
- Use **Leaflet** via the `react-leaflet` wrapper (open source, no API key, well supported)
- No proprietary map SDKs

### MNFR-02: Performance
- Map tiles load asynchronously — map renders immediately with tiles loading in background
- No blocking effect on weather card render

### MNFR-03: Responsive
- Map container is 100% width, fixed height (350px desktop / 220px mobile)
- Map re-renders correctly when the container resizes

---

## Technical Changes Required

| Layer | Change |
|---|---|
| `backend/src/types/weatherstack.ts` | Add `lat: number; lon: number` to `WeatherApiResponse` |
| `backend/src/routes/weather.ts` | Populate `lat`/`lon` from `data.location.lat` / `lon` (parse string → number) |
| `frontend/src/types/weather.ts` | Add `lat: number; lon: number` to `WeatherData` interface |
| `frontend/src/components/MapCard.tsx` | New component — renders Leaflet map with marker and popup |
| `frontend/src/App.tsx` | Render `<MapCard>` below `<WeatherCard>` when `weatherData` is set |
| `frontend/package.json` | Add `leaflet`, `react-leaflet`, `@types/leaflet` |
| `frontend/src/index.css` | Map container sizing and Leaflet CSS import |

---

## Acceptance Criteria

- [ ] Map appears below weather card after a successful search
- [ ] Map is centred on the searched location
- [ ] Marker popup shows city, temperature, and description — open by default
- [ ] User can zoom and pan the map freely
- [ ] OpenStreetMap tiles render with correct attribution
- [ ] Map does not appear in error, not-found, loading, or empty states
- [ ] Layout is responsive on mobile
