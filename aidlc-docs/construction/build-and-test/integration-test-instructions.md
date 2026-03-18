# Integration Test Instructions — weather-app

## Purpose

Verify that the frontend and backend work correctly together end-to-end: the React app sends a request through the Vite proxy → the Express backend receives it → calls Weatherstack API → returns data → the UI renders it.

---

## Prerequisites

- `.env` configured with a valid `WEATHERSTACK_API_KEY`
- Both servers running: `npm run dev` from the project root

---

## Scenario 1: Valid city search (API + UI)

**Tests**: Frontend → Backend → Weatherstack API → UI render

### Steps

1. Open http://localhost:5173 in a browser
2. Type `London` in the search field
3. Click **Search**

**Expected result:**
- Loading spinner appears briefly
- Weather card renders with:
  - Location: "London", Country: "United Kingdom"
  - Temperature in °C, feels-like, description, icon
  - All 6 detail fields (humidity, wind, visibility, UV, cloud cover, pressure)
- Background theme updates to match weather condition (e.g. cloudy gradient)

---

## Scenario 2: Browser geolocation auto-load

**Tests**: Geolocation hook → Backend → Weatherstack (lat/lon query)

### Steps

1. Open http://localhost:5173
2. When prompted, **Allow** location access
3. Wait for automatic weather load

**Expected result:**
- Weather for your current location loads automatically without searching
- If location is denied: empty state shown with search prompt (no error)

---

## Scenario 3: Unknown location error handling

**Tests**: Backend 404 response → Frontend error state

### Steps

1. Type `xyznotarealplace99` in the search field
2. Click **Search**

**Expected result:**
- Error message appears: "Your API request failed." or "Location not found"
- Error hint suggests trying a different city name
- No crash or blank screen

---

## Scenario 4: Backend API call verification (curl)

Test the backend directly without the frontend:

```bash
# Valid location
curl "http://localhost:3001/api/weather?query=Tokyo"
```

**Expected**: JSON response with location, temperature, description, etc.

```bash
# Missing query
curl "http://localhost:3001/api/weather"
```

**Expected**: `{"error":"Missing required parameter: query"}` with HTTP 400

```bash
# Invalid location
curl "http://localhost:3001/api/weather?query=xyznotreal999"
```

**Expected**: JSON error response with HTTP 404 or 502

---

## Scenario 5: API key not exposed in browser

**Tests**: NFR-02 — API key security

### Steps

1. Open http://localhost:5173
2. Open browser DevTools → Network tab
3. Search for any city
4. Inspect the request to `/api/weather`

**Expected result:**
- Request goes to `/api/weather` (localhost backend), not to `api.weatherstack.com`
- No API key appears in any browser network request, response, or JS bundle

---

## Scenario 6: Mobile responsive layout

### Steps

1. Open http://localhost:5173
2. Open DevTools → Toggle device toolbar (mobile viewport, e.g. 390px wide)
3. Search for a city

**Expected result:**
- All content fits within the viewport without horizontal scrolling
- Weather details grid wraps to 2 columns on narrow screens
- Text remains readable at mobile font sizes
