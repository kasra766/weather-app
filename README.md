# Weather Glass

A glassmorphism weather web app built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **shadcn/ui-style** components. It uses the free **Open-Meteo** APIs (no API key required) for city search, current conditions, and a 7-day forecast.

## Features

- **Real weather data** (Open-Meteo): current conditions + 7-day forecast
- **City search** with geocoding (change city anytime)
- **"My location"** support (browser geolocation)
- **Hourly predictions** for the selected day
- **Sun / moon / rain / snow / storm / fog** condition visuals and icons
- **Refresh button** for on-demand weather updates
- **Units setting**: Metric (°C, km/h) or Imperial (°F, mph), saved locally
- **Dark / light / system theme** toggle (next-themes) with full theme tokens
- **Glassmorphism UI** with responsive layout
- **PWA** support: web manifest + service worker (installable, basic offline shell)
- **Dockerized** production build (Next.js standalone output)
- **Prettier + pre-commit hook** (Husky + lint-staged)
- **pnpm** package management

## Tech stack

- Next.js 16 (App Router) + React 19
- Tailwind CSS v4
- next-themes, lucide-react
- Open-Meteo Geocoding + Forecast APIs

## Getting started

### Prerequisites

- Node.js 20+ (Node 22 recommended)
- pnpm

### Install

```bash
pnpm install
```

### Run locally (development)

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

### Build and run (production)

```bash
pnpm build
pnpm start
```

## Docker

Build and run with Docker:

```bash
docker build -t weather-glass .
docker run --rm -p 3000:3000 weather-glass
```

Or with Docker Compose:

```bash
docker compose up --build
```

Then open [http://localhost:3000](http://localhost:3000).

## Scripts

- `pnpm dev` – start dev server
- `pnpm build` – production build
- `pnpm start` – run production server
- `pnpm lint` – run ESLint
- `pnpm typecheck` – run TypeScript checks
- `pnpm format` – format with Prettier
- `pnpm format:check` – check formatting

## API choice: Open-Meteo

This app uses [Open-Meteo](https://open-meteo.com/) because it is free for non-commercial use, requires **no API key**, and provides:

- Geocoding (city search): `https://geocoding-api.open-meteo.com/v1/search`
- Forecast + current weather: `https://api.open-meteo.com/v1/forecast`

The app calls these through internal Next.js route handlers:

- `GET /api/geocode?q=London`
- `GET /api/weather?lat=...&lon=...&name=...&country=...`

## Project structure

```text
src/
  app/
    api/geocode/route.ts   # city search proxy
    api/weather/route.ts   # weather proxy
    manifest.ts            # PWA manifest
    layout.tsx             # theme/provider + metadata
    page.tsx               # app entry
  components/
    weather-app.tsx        # main UI composition
    theme-toggle.tsx       # dark/light toggle
    theme-provider.tsx
    sw-register.tsx        # service worker registration
  constants/
    api.ts                 # API route paths, Open-Meteo URLs, query config
  services/
    weather/
      weather.api.ts       # Open-Meteo + internal API fetch functions
      weather.queries.ts   # React Query hooks/keys
      weather.types.ts     # weather/geocoding types
  hooks/
    use-weather-dashboard.ts
    use-city-search.ts
    use-weather.ts
    use-debounced-value.ts
  components/
    weather/               # header, search, current weather, forecast, stat card
  lib/
    weather.ts             # location formatting + WMO weather-code mapping
    utils.ts
public/
  sw.js                    # service worker
  icon-*.png               # PWA icons
```

## Notes

- The service worker is registered in production builds only.
- Weather responses are fetched with `no-store` from the upstream API and served with short cache headers from the app routes.
- For commercial/high-volume use, review Open-Meteo licensing/plan requirements.
