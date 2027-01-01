"use client";

import { LoaderCircle } from "lucide-react";
import { useWeatherDashboard } from "@/hooks/use-weather-dashboard";
import { CitySearch } from "@/components/weather/city-search";
import { CurrentWeatherCard } from "@/components/weather/current-weather-card";
import { ForecastCard } from "@/components/weather/forecast-card";
import { HourlyForecastCard } from "@/components/weather/hourly-forecast-card";
import { WeatherHeader } from "@/components/weather/weather-header";

export function WeatherApp() {
  const {
    query,
    units,
    selectedCity,
    selectedDate,
    searchBoxRef,
    isSuggestionsOpen,
    suggestions,
    isSearching,
    weather,
    isLoadingWeather,
    isRefreshing,
    error,
    setUnits,
    setSelectedDate,
    setIsSuggestionsOpen,
    locale,
    setLocale,
    handleQueryChange,
    handleSelectCity,
    handleUseMyLocation,
    handleRefresh,
  } = useWeatherDashboard();

  return (
    <div className="relative mx-auto flex w-full max-w-6xl flex-col px-4 py-5 sm:px-6 sm:py-8 lg:py-10">
      <WeatherHeader
        onUseMyLocation={handleUseMyLocation}
        onRefresh={handleRefresh}
        isRefreshing={isRefreshing}
        units={units}
        onUnitsChange={setUnits}
        locale={locale}
        setLocale={setLocale}
      />

      <CitySearch
        containerRef={searchBoxRef}
        query={query}
        suggestions={suggestions}
        isOpen={isSuggestionsOpen}
        isLoading={isSearching}
        onQueryChange={handleQueryChange}
        onFocus={() => suggestions.length > 0 && setIsSuggestionsOpen(true)}
        onSelectCity={handleSelectCity}
      />

      {error && (
        <div
          role="alert"
          className="mb-5 rounded-2xl border border-rose-400/35 bg-rose-400/10 px-4 py-3 text-sm text-rose-600 dark:text-rose-200"
        >
          {error}
        </div>
      )}

      <main className="flex flex-1 flex-col gap-5 sm:gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="flex flex-col gap-5">
          <CurrentWeatherCard
            weather={weather}
            selectedCity={selectedCity}
            units={units}
          />
          <ForecastCard
            weather={weather}
            selectedDate={selectedDate}
            units={units}
            onSelectDate={setSelectedDate}
          />
        </div>

        <HourlyForecastCard weather={weather} selectedDate={selectedDate} units={units} />
      </main>

      <footer className="border-subtle-border text-muted mt-8 flex flex-col gap-2 border-t pt-5 text-xs sm:flex-row sm:items-center sm:justify-between">
        <p>
          {locale === "fa"
            ? "ساخته شده با Next.js، Tailwind CSS و کامپوننت‌های hshadcn/ui-inspired."
            : "Built with Next.js, Tailwind CSS, and shadcn/ui-inspired components."}
        </p>
        <p>
          Weather data by{" "}
          <a
            href="https://open-meteo.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent underline decoration-current/30 underline-offset-4 hover:opacity-80"
          >
            Open-Meteo
          </a>
        </p>
      </footer>

      {isLoadingWeather && !weather && (
        <div className="glass-panel text-foreground pointer-events-none fixed top-4 left-1/2 z-30 flex w-fit -translate-x-1/2 items-center gap-2 rounded-full px-4 py-2 text-sm">
          <LoaderCircle className="text-accent h-4 w-4 animate-spin" />{" "}
          {locale === "fa" ? "در حال بارگذاری..." : "Loading weather..."}
        </div>
      )}
    </div>
  );
}
