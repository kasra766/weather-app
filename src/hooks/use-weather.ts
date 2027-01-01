"use client";

import { useWeatherQuery } from "@/services/weather/weather.queries";
import type { GeoResult, UnitSystem } from "@/services/weather/weather.types";

export function useWeather(city: GeoResult, units: UnitSystem, refreshToken: number) {
  return useWeatherQuery(city, units, refreshToken);
}
