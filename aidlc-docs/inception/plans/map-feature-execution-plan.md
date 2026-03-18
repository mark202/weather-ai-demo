# Execution Plan — Map Feature (feature/map-integration)

## Analysis Summary

- **Change type**: Brownfield enhancement — new component + minor backend/type changes
- **Risk level**: Low (additive only, no existing logic modified beyond type extensions)
- **Rollback**: Easy — delete MapCard, revert WeatherApiResponse/WeatherData types

### Change Impact Assessment
- **User-facing**: Yes — new map panel appears below weather card
- **Structural**: No — no architectural changes
- **Data model**: Minor — `lat`/`lon` added to existing response/type interfaces
- **API**: Minor additive — two new fields on existing `/api/weather` endpoint
- **NFR impact**: None

---

## Workflow Visualization

```
INCEPTION PHASE:
  [DONE] Workspace Detection
  [SKIP] Reverse Engineering  (codebase authored in-session, full context available)
  [DONE] Requirements Analysis
  [SKIP] User Stories         (simple additive UI feature, clear acceptance criteria)
  [DONE] Workflow Planning
  [SKIP] Application Design   (component structure clear from requirements)
  [SKIP] Units Generation     (single unit of work)

CONSTRUCTION PHASE:
  [SKIP] Functional Design    (no complex business logic)
  [SKIP] NFR Requirements     (no new NFRs beyond existing)
  [SKIP] NFR Design           (skipped)
  [SKIP] Infrastructure Design (no infra changes)
  [EXEC] Code Generation
  [EXEC] Build and Test
```

---

## Stages to Execute

### 🔵 INCEPTION PHASE
- [x] Workspace Detection — COMPLETED
- [x] Reverse Engineering — SKIPPED (brownfield, full context in-session)
- [x] Requirements Analysis — COMPLETED
- [x] User Stories — SKIPPED (clear single-feature, no personas needed)
- [x] Workflow Planning — IN PROGRESS
- [x] Application Design — SKIPPED (component design self-evident from requirements)
- [x] Units Generation — SKIPPED (single unit)

### 🟢 CONSTRUCTION PHASE
- [ ] Functional Design — SKIPPED (additive, no new business logic)
- [ ] NFR Requirements — SKIPPED (react-leaflet is established, no new NFRs)
- [ ] NFR Design — SKIPPED
- [ ] Infrastructure Design — SKIPPED (no infra changes)
- [ ] Code Generation — **EXECUTE**
- [ ] Build and Test — **EXECUTE**

---

## Single Unit of Work: map-feature

| File | Change Type |
|---|---|
| `backend/src/types/weatherstack.ts` | Modify — add `lat`, `lon` to `WeatherApiResponse` |
| `backend/src/routes/weather.ts` | Modify — populate `lat`, `lon` in response |
| `frontend/package.json` | Modify — add `leaflet`, `react-leaflet`, `@types/leaflet` |
| `frontend/src/types/weather.ts` | Modify — add `lat`, `lon` to `WeatherData` |
| `frontend/src/components/MapCard.tsx` | Create — Leaflet map with OSM tiles, marker, popup |
| `frontend/src/App.tsx` | Modify — render `<MapCard>` below `<WeatherCard>` |
| `frontend/src/index.css` | Modify — map container sizing, Leaflet CSS fix |

---

## Success Criteria
- Map renders below weather data showing correct location
- Marker popup open by default with city, temperature, description
- OSM tiles load with attribution
- Responsive on mobile
