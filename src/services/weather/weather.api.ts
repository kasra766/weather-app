import axios from "axios";
import { API_ROUTES, OPEN_METEO_URLS } from "@/constants/api";
import type {
  GeoResult,
  OpenMeteoForecastResponse,
  OpenMeteoGeocodeResponse,
  UnitSystem,
  WeatherPayload,
} from "@/services/weather/weather.types";

export async function searchCities(query: string): Promise<GeoResult[]> {
  const q = query.trim();
  if (q.length < 2) return [];

  const { data } = await axios.get<OpenMeteoGeocodeResponse>(OPEN_METEO_URLS.geocoding, {
    params: {
      name: q,
      count: 6,
      language: "en",
      format: "json",
    },
  });

  return (data.results ?? []).map((r) => ({
    id: r.id,
    name: r.name,
    country: r.country ?? "",
    admin1: r.admin1,
    latitude: r.latitude,
    longitude: r.longitude,
    timezone: r.timezone,
  }));
}

export async function getWeather(
  location: Pick<
    GeoResult,
    "name" | "country" | "admin1" | "latitude" | "longitude" | "timezone"
  >,
  units: UnitSystem = "metric",
): Promise<WeatherPayload> {
  const { data } = await axios.get<OpenMeteoForecastResponse>(OPEN_METEO_URLS.forecast, {
    params: {
      latitude: location.latitude,
      longitude: location.longitude,
      current:
        "temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m,is_day",
      hourly: "temperature_2m,weather_code,precipitation_probability,is_day",
      daily:
        "weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max",
      temperature_unit: units === "imperial" ? "fahrenheit" : "celsius",
      wind_speed_unit: units === "imperial" ? "mph" : "kmh",
      timezone: "auto",
      forecast_days: 7,
    },
  });

  return {
    location: {
      name: location.name,
      country: location.country,
      admin1: location.admin1,
      latitude: location.latitude,
      longitude: location.longitude,
      timezone: data.timezone || location.timezone,
    },
    units: {
      temperature: data.current_units?.temperature_2m ?? "°C",
      windSpeed: data.current_units?.wind_speed_10m ?? "km/h",
    },
    current: {
      time: data.current.time,
      temperature: data.current.temperature_2m,
      apparentTemperature: data.current.apparent_temperature,
      humidity: data.current.relative_humidity_2m,
      weatherCode: data.current.weather_code,
      windSpeed: data.current.wind_speed_10m,
      isDay: data.current.is_day === 1,
    },
    hourly: data.hourly.time.map((time, i) => ({
      time,
      temperature: data.hourly.temperature_2m[i] ?? 0,
      weatherCode: data.hourly.weather_code[i] ?? 0,
      precipitationProbability: data.hourly.precipitation_probability?.[i] ?? null,
      isDay: data.hourly.is_day[i] === 1,
    })),
    daily: data.daily.time.map((date, i) => ({
      date,
      weatherCode: data.daily.weather_code[i] ?? 0,
      tempMax: data.daily.temperature_2m_max[i] ?? 0,
      tempMin: data.daily.temperature_2m_min[i] ?? 0,
      precipitationProbability: data.daily.precipitation_probability_max?.[i] ?? null,
    })),
  };
}

export async function fetchCitiesClient(query: string): Promise<GeoResult[]> {
  const { data } = await axios.get<{ results: GeoResult[] }>(API_ROUTES.geocode, {
    params: { q: query },
  });
  return data.results ?? [];
}

export async function fetchWeatherClient(
  city: GeoResult,
  units: UnitSystem,
  refreshToken = 0,
): Promise<WeatherPayload> {
  const { data } = await axios.get<WeatherPayload>(API_ROUTES.weather, {
    params: {
      lat: city.latitude,
      lon: city.longitude,
      name: city.name,
      country: city.country,
      admin1: city.admin1 ?? "",
      timezone: city.timezone,
      units,
      _: refreshToken,
    },
    headers: { "Cache-Control": "no-cache" },
  });
  return data;
}
