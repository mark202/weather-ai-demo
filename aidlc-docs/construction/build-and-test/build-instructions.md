# Build Instructions — weather-app

## Prerequisites

| Requirement | Version |
|---|---|
| Node.js | 18 or later |
| npm | 9 or later |
| Weatherstack API key | Free tier at weatherstack.com |

### Environment Variables

| Variable | Required | Description |
|---|---|---|
| `WEATHERSTACK_API_KEY` | Yes | Your Weatherstack API key |
| `PORT` | No | Backend port (default: 3001) |

---

## Build Steps

### 1. Configure environment

```bash
cp .env.example .env
```

Edit `.env` and replace `your_key_here` with your actual Weatherstack API key:

```
WEATHERSTACK_API_KEY=abc123yourkeyhere
PORT=3001
```

### 2. Install all dependencies

```bash
npm run install:all
```

This runs `npm install` at the root, then `npm --prefix backend install` and `npm --prefix frontend install`.

Alternatively, install manually:

```bash
npm install
cd backend && npm install
cd ../frontend && npm install
```

### 3. Build for production (optional — not needed for dev)

```bash
npm run build
```

This compiles the backend TypeScript to `backend/dist/` and bundles the frontend to `frontend/dist/`.

### 4. Verify build success

After `npm run build`:
- **Backend**: `backend/dist/index.js` should exist
- **Frontend**: `frontend/dist/index.html` should exist

---

## Development Server

```bash
npm run dev
```

Starts both servers concurrently:
- **Backend**: http://localhost:3001
- **Frontend**: http://localhost:5173 (opens in browser)

The Vite dev server proxies `/api` requests to the backend automatically.

---

## Troubleshooting

### `npm run install:all` fails
- Ensure Node.js 18+ is installed: `node --version`
- Delete `node_modules` in root, backend, and frontend, then retry

### Backend fails to start — "API key not set"
- Check `.env` exists at the project root (not inside `backend/`)
- Verify `WEATHERSTACK_API_KEY` is set and not empty

### Port 3001 already in use
- Change `PORT=3002` in `.env`
- Update `frontend/vite.config.ts` proxy target to match: `target: 'http://localhost:3002'`

### Frontend Vite proxy errors (ECONNREFUSED)
- Ensure the backend is running before making API calls from the frontend
- Run `npm run dev` from the root (starts both together)
