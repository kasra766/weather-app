export type {
  CurrentWeather,
  DailyForecast,
  GeoResult,
  HourlyForecast,
  UnitSystem,
  WeatherPayload,
  WeatherUnits,
} from "@/services/weather/weather.types";

export type WeatherKind = "sun" | "moon" | "cloud" | "rain" | "snow" | "storm" | "fog";

export type WeatherMeta = {
  label: string;
  kind: WeatherKind;
};

export function formatLocation(location: {
  name: string;
  country: string;
  admin1?: string;
}) {
  return [location.name, location.admin1, location.country].filter(Boolean).join(", ");
}

export function getWeatherKind(code: number, isDay = true): WeatherKind {
  if (code === 0 || code === 1) return isDay ? "sun" : "moon";
  if (code === 2) return isDay ? "sun" : "moon";
  if (code === 3) return "cloud";
  if (code === 45 || code === 48) return "fog";
  if (
    (code >= 51 && code <= 57) ||
    (code >= 61 && code <= 67) ||
    (code >= 80 && code <= 82)
  ) {
    return "rain";
  }
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return "snow";
  if (code >= 95) return "storm";
  return "cloud";
}

export function getWeatherMeta(code: number, isDay = true): WeatherMeta {
  const labels: Record<number, string> = {
    0: "Clear sky",
    1: "Mainly clear",
    2: "Partly cloudy",
    3: "Overcast",
    45: "Fog",
    48: "Rime fog",
    51: "Light drizzle",
    53: "Drizzle",
    55: "Heavy drizzle",
    56: "Freezing drizzle",
    57: "Heavy freezing drizzle",
    61: "Light rain",
    63: "Rain",
    65: "Heavy rain",
    66: "Freezing rain",
    67: "Heavy freezing rain",
    71: "Light snow",
    73: "Snow",
    75: "Heavy snow",
    77: "Snow grains",
    80: "Rain showers",
    81: "Heavy showers",
    82: "Violent showers",
    85: "Snow showers",
    86: "Heavy snow showers",
    95: "Thunderstorm",
    96: "Thunderstorm with hail",
    99: "Thunderstorm with heavy hail",
  };

  return {
    label: labels[code] ?? "Unknown",
    kind: getWeatherKind(code, isDay),
  };
}
