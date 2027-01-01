"use client";

import * as React from "react";
import { useCitySearch } from "@/hooks/use-city-search";
import { useUnits } from "@/hooks/use-units";
import { useLocale } from "@/hooks/use-locale";
import { useWeather } from "@/hooks/use-weather";
import type { GeoResult } from "@/services/weather/weather.types";

export const DEFAULT_CITY: GeoResult = {
  id: 5128581,
  name: "New York",
  country: "United States",
  admin1: "New York",
  latitude: 40.71427,
  longitude: -74.00597,
  timezone: "America/New_York",
};

export function useWeatherDashboard() {
  const [query, setQuery] = React.useState("");
  const [selectedCity, setSelectedCity] = React.useState<GeoResult>(DEFAULT_CITY);
  const [selectedDate, setSelectedDate] = React.useState<string | null>(null);
  const [refreshToken, setRefreshToken] = React.useState(0);
  const [isSuggestionsOpen, setIsSuggestionsOpen] = React.useState(false);
  const [locationError, setLocationError] = React.useState<string | null>(null);
  const searchBoxRef = React.useRef<HTMLDivElement>(null);
  const { units, setUnits } = useUnits();
  const { locale, setLocale: setLocaleHook } = useLocale();

  const citySearch = useCitySearch(query);
  const weatherQuery = useWeather(selectedCity, units, refreshToken);

  React.useEffect(() => {
    function onDocumentClick(event: MouseEvent) {
      if (!searchBoxRef.current?.contains(event.target as Node)) {
        setIsSuggestionsOpen(false);
      }
    }

    document.addEventListener("mousedown", onDocumentClick);
    return () => document.removeEventListener("mousedown", onDocumentClick);
  }, []);

  function handleQueryChange(value: string) {
    setQuery(value);
    setIsSuggestionsOpen(value.trim().length >= 2);
  }

  function handleSelectCity(city: GeoResult) {
    setLocationError(null);
    setSelectedCity(city);
    setSelectedDate(null);
    setQuery("");
    setIsSuggestionsOpen(false);
  }

  function handleUseMyLocation() {
    if (!navigator.geolocation) {
      setLocationError("Geolocation is not supported by your browser.");
      return;
    }

    setLocationError(null);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        handleSelectCity({
          id: -1,
          name: "Your location",
          country: "",
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        });
      },
      () => {
        setLocationError(
          "Location access was denied. You can search for a city instead.",
        );
      },
      { enableHighAccuracy: false, timeout: 10000 },
    );
  }

  function handleRefresh() {
    setRefreshToken((token) => token + 1);
  }

  const weather = weatherQuery.data ?? null;
  const activeDate =
    selectedDate && weather?.daily.some((d) => d.date === selectedDate)
      ? selectedDate
      : (weather?.daily[0]?.date ?? null);

  const suggestions =
    isSuggestionsOpen && citySearch.debouncedQuery.length >= 2
      ? citySearch.suggestions
      : [];

  const error =
    locationError ??
    (weatherQuery.isError
      ? "Could not load weather for this city. Please try again."
      : null);

  return {
    query,
    units,
    selectedCity,
    selectedDate: activeDate,
    searchBoxRef,
    isSuggestionsOpen,
    suggestions,
    isSearching: citySearch.isLoading,
    weather,
    isLoadingWeather: weatherQuery.isPending || weatherQuery.isFetching,
    isRefreshing: weatherQuery.isFetching,
    error,
    setUnits,
    setSelectedDate,
    setIsSuggestionsOpen,
    setLocale: setLocaleHook,
    handleQueryChange,
    handleSelectCity,
    handleUseMyLocation,
    handleRefresh,
    locale,
  };
}
