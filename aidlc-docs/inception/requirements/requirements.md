# Requirements Document

## Intent Analysis

- **User Request**: Build an engaging web application that uses the Weatherstack public API to display weather for a given location
- **Request Type**: New Project (Greenfield)
- **Scope Estimate**: Single-page web application with API integration — frontend + lightweight backend proxy
- **Complexity Estimate**: Simple (external API integration, search UX)

---

## Product Overview

A visually engaging, browser-based weather dashboard that allows users to search for any location and view current weather conditions. The application consumes the **Weatherstack public API** for live weather data, using a **Node.js/Express backend** as an API proxy to protect the API key.

---

## Functional Requirements

### FR-01: Location Search
- The user can enter a location name (city, town, or address) into a search field - default to current location from browser
- The application sends the query to the backend, which calls the Weatherstack API
- The results are displayed without a full page reload

### FR-02: Current Weather Display
- The application displays the following current weather data for the searched location:
  - Location name and country
  - Local date and time
  - Temperature (degrees Celsius, with feels-like)
  - Weather condition description and icon
  - Humidity percentage
  - Wind speed and direction
  - Visibility (km)
  - UV index
  - Cloud cover percentage
  - Atmospheric pressure

### FR-03: Engaging Visual Presentation
- The UI uses weather-appropriate visual styling (e.g., dynamic backgrounds or colour themes based on conditions: sunny, cloudy, rainy, night, etc.)
- Weather condition icons are displayed prominently
- Layout is clean, modern, and visually appealing

### FR-04: Error Handling
- If the searched location is not found, the UI displays a clear "Location not found" message
- If the Weatherstack API is unavailable or returns an error, the UI displays a user-friendly error message
- Network or server errors are handled gracefully with a retry suggestion

### FR-05: Responsive Design
- The application layout adapts to desktop, tablet, and mobile screen sizes

---

## Non-Functional Requirements

### NFR-01: Performance
- Weather search results should render within 4 seconds of submission

### NFR-02: API Key Security
- The Weatherstack API key MUST NOT be exposed in the frontend bundle
- The key is stored in a backend environment variable (`.env` file) and only used server-side

### NFR-03: Local Deployment
- The full application (frontend, backend) must run locally via a single command (e.g., `npm run dev`)
- No cloud infrastructure required

### NFR-04: Code Quality
- TypeScript used throughout (strict mode)
- Frontend and backend code is well-structured and maintainable

### NFR-05: Browser Compatibility
- Supports modern browsers: Chrome, Firefox, Safari, Edge (latest 2 versions)

---

## Technical Context

| Concern | Decision |
|---|---|
| Frontend | React (TypeScript), single-page application |
| Backend | Node.js + Express (TypeScript), REST API proxy |
| External API | Weatherstack public API (`http://api.weatherstack.com/current`) |
| Deployment | Local — npm scripts |
| Authentication | None |
| Database | None |

---

## User Scenarios

### Scenario 1 — Happy Path: View weather for a known city
1. User opens the application in a browser
2. User types "London" into the search field
3. User submits the search
4. Application displays current weather data for London
5. User sees temperature, conditions, wind, humidity, and an appropriate visual theme

### Scenario 2 — Location Not Found
1. User types a nonsense string (e.g., "xyzabc")
2. Weatherstack returns no result
3. Application displays "Location not found — please try a different search"

### Scenario 3 — Mobile Use
1. User opens the application on a mobile phone
2. Layout adapts to narrow viewport
3. All weather data is readable without horizontal scrolling

---

## Extension Configuration

| Extension | Enabled | Decided At |
|---|---|---|
| security/baseline | No (PoC/prototype) | Requirements Analysis (Q9 unanswered; defaulted to B based on project context: personal use, local deployment, experimental) |

---

## Acceptance Criteria

- [ ] User can search for any city and see current weather data displayed
- [ ] Location is defaulted to current location from the browser
- [ ] Weather display includes all fields listed in FR-02
- [ ] Visual design is engaging with condition-appropriate styling
- [ ] API key is not exposed in the frontend
- [ ] Application runs locally with a single startup command
- [ ] Error cases (not found, API failure) are handled gracefully
- [ ] Layout is responsive on mobile

---

## Out of Scope

- User accounts or saved locations
- Historical weather data
- Weather forecasts (future days)
- Push notifications or alerts
- Multi-language support
- Cloud deployment
