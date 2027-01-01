# Weather Glass

A glassmorphism weather web app built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS v4**, **Axios**, and **React Query**, with shadcn/ui-inspired components. Powered by the free [Open-Meteo](https://open-meteo.com/) APIs — **no API key required**.

> **Live demo:** [https://weather-app-kasra766s-projects.vercel.app](https://weather-app-kasra766s-projects.vercel.app)

## Features

- **Real weather data**: current conditions, temperature, "feels like", wind, humidity, and precipitation chance
- **7-day forecast** — select any day to view its **hourly predictions** (temperature, condition, precipitation probability)
- **Condition visuals**: animated sun, moon, rain, and snow scenes plus day/night-aware weather icons (also cloud, storm, and fog)
- **City search** with geocoding and **"My location"** browser geolocation
- **Refresh button** for on-demand updates (bypasses cached weather responses)
- **Units setting**: Metric (°C, km/h) or Imperial (°F, mph), persisted in `localStorage`
- **Dark / light / system theme** toggle with full light and dark theme tokens (`next-themes`)
- **Responsive glassmorphism UI** for mobile, tablet, and desktop
- **PWA** support: web manifest, icons, and service worker (installable, basic offline shell)
- **Dockerized** production build using Next.js standalone output
- **Prettier + Husky pre-commit hook** (`lint-staged`)

## Live deployment

Deployed on Vercel from [github.com/kasra766/weather-app](https://github.com/kasra766/weather-app):

**https://weather-app-kasra766s-projects.vercel.app**

Pushes to `main` trigger automatic production deployments.

## Tech stack

| Layer         | Choice                                                     |
| ------------- | ---------------------------------------------------------- |
| Framework     | Next.js 16 (App Router, Turbopack) + React 19 + TypeScript |
| Styling       | Tailwind CSS v4, CSS theme tokens, `lucide-react` icons    |
| Data fetching | Axios + TanStack React Query v5                            |
| Theming       | `next-themes` (class-based dark/light/system)              |
| Dialogs       | `@radix-ui/react-dialog`                                   |
| Weather data  | Open-Meteo Geocoding + Forecast APIs                       |
| Tooling       | pnpm, ESLint, Prettier, Husky, lint-staged                 |

## Getting started

### Prerequisites

- Node.js 20+ (Node 22 recommended)
- pnpm

### Install and run locally

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

### Build and run in production

```bash
pnpm build
pnpm start
```

### Optional environment variables

Defaults live in `src/constants/api.ts`; copy `.env.example` to `.env.local` only if you need to override the upstream URLs:

```bash
OPEN_METEO_GEOCODING_URL=https://geocoding-api.open-meteo.com/v1/search
OPEN_METEO_FORECAST_URL=https://api.open-meteo.com/v1/forecast
```

## Docker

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

| Command             | Description                         |
| ------------------- | ----------------------------------- |
| `pnpm dev`          | Start the development server        |
| `pnpm build`        | Create a production build           |
| `pnpm start`        | Serve the production build          |
| `pnpm lint`         | Run ESLint                          |
| `pnpm typecheck`    | Run TypeScript checks (`tsc --noE`) |
| `pnpm format`       | Format files with Prettier          |
| `pnpm format:check` | Check formatting                    |

## API routes

The app proxies Open-Meteo through internal Next.js route handlers so URLs and request parameters stay centralized in `src/constants/api.ts` and `src/services/weather/`:

- `GET /api/geocode?q=London` → city suggestions
- `GET /api/weather?lat=...&lon=...&name=...&country=...&units=metric` → current, 168 hourly, and 7 daily forecast points

Open-Meteo endpoints used:

- `https://geocoding-api.open-meteo.com/v1/search`
- `https://api.open-meteo.com/v1/forecast`

## Project structure

```text
src/
  app/
    api/geocode/route.ts       # city search proxy
    api/weather/route.ts       # weather proxy (units + cache control)
    globals.css                # theme tokens, glass utilities, scene animations
    layout.tsx                 # providers, metadata, ambient background
    manifest.ts                # PWA manifest
    icon.svg                   # browser tab icon (vector)
    favicon.ico                # multi-size tab icon fallback
    apple-icon.png             # iOS home screen icon
    page.tsx                   # app entry
  components/
    query-provider.tsx         # React Query provider
    sw-register.tsx            # service worker registration
    theme-provider.tsx
    theme-toggle.tsx
    weather-app.tsx            # main UI composition
    weather/
      city-search.tsx
      current-weather-card.tsx
      forecast-card.tsx
      format.ts
      hourly-forecast-card.tsx
      settings-dialog.tsx
      stat-card.tsx
      weather-header.tsx
      weather-icon.tsx
      weather-scene.tsx
  constants/api.ts             # API routes, Open-Meteo URLs, query config
  hooks/
    use-city-search.ts
    use-debounced-value.ts
    use-units.ts
    use-weather-dashboard.ts
    use-weather.ts
  lib/
    units-store.ts             # persisted unit preference
    utils.ts
    weather.ts                 # location formatting + WMO code mapping
  services/weather/
    weather.api.ts             # Axios calls + payload normalization
    weather.queries.ts         # React Query keys and hooks
    weather.types.ts
public/
  sw.js                        # service worker
  icon-*.png                   # PWA icons
```

## Notes

- The service worker is registered in production builds only.
- Weather responses are cached by React Query (5 minutes stale time); the Refresh button bumps a cache-busting token and requests `no-store` responses from the app routes.
- For commercial or high-volume use, review [Open-Meteo licensing](https://open-meteo.com/en/terms) and plan requirements.
