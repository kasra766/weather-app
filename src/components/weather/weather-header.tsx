import { LocateFixed, RefreshCw } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { SettingsDialog } from "@/components/weather/settings-dialog";
import type { UnitSystem } from "@/services/weather/weather.types";

type WeatherHeaderProps = {
  onUseMyLocation: () => void;
  onRefresh: () => void;
  isRefreshing: boolean;
  units: UnitSystem;
  onUnitsChange: (units: UnitSystem) => void;
};

export function WeatherHeader({
  onUseMyLocation,
  onRefresh,
  isRefreshing,
  units,
  onUnitsChange,
}: WeatherHeaderProps) {
  return (
    <header className="mb-6 flex flex-col gap-4 sm:mb-8 sm:flex-row sm:items-start sm:justify-between">
      <div className="min-w-0">
        <div className="glass-subtle text-muted mb-2 inline-flex items-center gap-2 rounded-full px-3 py-1 text-[11px] font-medium tracking-wide sm:text-xs">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.9)]" />
          Live weather, powered by Open-Meteo
        </div>
        <h1 className="text-foreground text-3xl font-semibold tracking-tight sm:text-4xl">
          Weather <span className="text-accent">Glass</span>
        </h1>
        <p className="text-muted mt-2 max-w-xl text-sm sm:text-base">
          Check current conditions, hourly predictions, and the week ahead for any city.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2 sm:gap-3">
        <button
          type="button"
          onClick={onUseMyLocation}
          className="glass-button inline-flex h-10 items-center gap-2 rounded-2xl px-3 text-sm font-medium sm:px-4"
          aria-label="Use my location"
        >
          <LocateFixed className="h-4 w-4" />
          <span className="hidden md:inline">My location</span>
        </button>
        <button
          type="button"
          onClick={onRefresh}
          disabled={isRefreshing}
          className="glass-button inline-flex h-10 items-center gap-2 rounded-2xl px-3 text-sm font-medium disabled:opacity-60 sm:px-4"
          aria-label="Refresh weather"
          title="Refresh weather data"
        >
          <RefreshCw className={isRefreshing ? "h-4 w-4 animate-spin" : "h-4 w-4"} />
          <span className="hidden md:inline">Refresh</span>
        </button>
        <SettingsDialog units={units} onUnitsChange={onUnitsChange} />
        <ThemeToggle />
      </div>
    </header>
  );
}
