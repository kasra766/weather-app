export const API_ROUTES = {
  geocode: "/api/geocode",
  weather: "/api/weather",
} as const;

export const OPEN_METEO_URLS = {
  geocoding:
    process.env.OPEN_METEO_GEOCODING_URL ??
    "https://geocoding-api.open-meteo.com/v1/search",
  forecast:
    process.env.OPEN_METEO_FORECAST_URL ?? "https://api.open-meteo.com/v1/forecast",
} as const;

export const WEATHER_QUERY_CONFIG = {
  staleTimeMs: 5 * 60 * 1000,
  retry: 1,
} as const;

export const UNITS_STORAGE_KEY = "weather-glass-units";
