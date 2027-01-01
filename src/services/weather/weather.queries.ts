"use client";

import { useQuery } from "@tanstack/react-query";
import { WEATHER_QUERY_CONFIG } from "@/constants/api";
import { fetchCitiesClient, fetchWeatherClient } from "@/services/weather/weather.api";
import type { GeoResult, UnitSystem } from "@/services/weather/weather.types";

export const weatherKeys = {
  all: ["weather"] as const,
  geocode: (query: string) => ["geocode", query] as const,
  weather: (
    city: Pick<GeoResult, "latitude" | "longitude" | "name" | "country">,
    units: UnitSystem,
    refreshToken: number,
  ) =>
    [
      "weather",
      city.latitude,
      city.longitude,
      city.name,
      city.country,
      units,
      refreshToken,
    ] as const,
};

export function useCitySearchQuery(query: string, enabled: boolean) {
  return useQuery({
    queryKey: weatherKeys.geocode(query),
    queryFn: () => fetchCitiesClient(query),
    enabled,
    staleTime: WEATHER_QUERY_CONFIG.staleTimeMs,
    retry: WEATHER_QUERY_CONFIG.retry,
  });
}

export function useWeatherQuery(city: GeoResult, units: UnitSystem, refreshToken = 0) {
  return useQuery({
    queryKey: weatherKeys.weather(city, units, refreshToken),
    queryFn: () => fetchWeatherClient(city, units, refreshToken),
    staleTime: WEATHER_QUERY_CONFIG.staleTimeMs,
    retry: WEATHER_QUERY_CONFIG.retry,
  });
}
