# Unit Test Execution — weather-app

## Overview

| Layer | Framework | Test Files |
|---|---|---|
| Backend (Node.js/Express) | Jest + ts-jest + supertest | `backend/tests/weather.test.ts` |
| Frontend (React) | Vitest + Testing Library | `frontend/src/components/*.test.tsx` |

Expected total: **14 unit tests** (5 backend + 9 frontend)

---

## Run All Unit Tests

```bash
npm test
```

Runs `backend` then `frontend` test suites sequentially.

---

## Backend Tests Only

```bash
cd backend && npm test
```

### What is tested

| Test | Description |
|---|---|
| Valid location | Returns weather data with correct fields |
| Missing query param | Returns 400 with error message |
| Empty query string | Returns 400 |
| Location not found | Returns 404 when Weatherstack returns error code 615 |
| External API unreachable | Returns 503 with user-friendly message |

### Expected output

```
PASS tests/weather.test.ts
  GET /api/weather
    ✓ returns weather data for a valid location
    ✓ returns 400 when query parameter is missing
    ✓ returns 400 when query parameter is empty
    ✓ returns 404 when location is not found
    ✓ returns 503 when external API is unreachable

Test Suites: 1 passed, 1 total
Tests:       5 passed, 5 total
```

---

## Frontend Tests Only

```bash
cd frontend && npm test
```

### What is tested

**SearchBar** (5 tests):
| Test | Description |
|---|---|
| Renders | Input and button are present in the DOM |
| Calls onSearch | Trims input and fires callback on submit |
| Empty submit | Does not call onSearch when input is empty |
| Loading state | Disables input and button when isLoading=true |
| Empty button disabled | Submit button disabled when input is blank |

**WeatherCard** (5 tests):
| Test | Description |
|---|---|
| Location + country | Renders location name and country |
| Temperature | Renders temperature value |
| Description | Renders weather description text |
| All detail fields | Humidity, wind, visibility, UV, cloud cover, pressure |
| Icon | Renders img with correct src and alt |

### Expected output

```
✓ src/components/SearchBar.test.tsx (5)
✓ src/components/WeatherCard.test.tsx (5)

Test Files  2 passed (2)
Tests       10 passed (10)
```

---

## Fix Failing Tests

1. Read the full error output in the terminal
2. Check the component/route that the failing test covers
3. Fix the code issue
4. Rerun `npm test` to confirm all tests pass
