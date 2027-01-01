import { CalendarDays } from "lucide-react";
import { formatDay } from "@/components/weather/format";
import { WeatherIcon } from "@/components/weather/weather-icon";
import { getWeatherMeta } from "@/lib/weather";
import { cn } from "@/lib/utils";
import type { UnitSystem, WeatherPayload } from "@/services/weather/weather.types";

type ForecastCardProps = {
  weather: WeatherPayload | null;
  selectedDate: string | null;
  units: UnitSystem;
  onSelectDate: (date: string) => void;
};

export function ForecastCard({
  weather,
  selectedDate,
  units,
  onSelectDate,
}: ForecastCardProps) {
  const days = weather?.daily ?? Array.from({ length: 7 }, () => undefined);
  const tempUnit = weather?.units.temperature ?? (units === "imperial" ? "°F" : "°C");

  return (
    <section className="glass-panel rounded-[28px] p-5 sm:p-6">
      <div className="mb-4 flex items-center justify-between gap-2">
        <div>
          <p className="text-foreground flex items-center gap-2 text-sm font-medium">
            <CalendarDays className="text-accent h-4 w-4" />
            7-day forecast
          </p>
          <p className="text-muted mt-1 text-xs">Select a day for hourly details</p>
        </div>
      </div>

      <div className="space-y-2 sm:space-y-3">
        {days.map((item, index) => {
          const meta = getWeatherMeta(item?.weatherCode ?? 0);
          const active = Boolean(item && item.date === selectedDate);

          return (
            <button
              key={item?.date ?? index}
              type="button"
              disabled={!item}
              onClick={() => item && onSelectDate(item.date)}
              aria-pressed={active}
              className={cn(
                "flex w-full items-center gap-2 rounded-2xl border px-3 py-2.5 text-left transition sm:gap-3 sm:px-4 sm:py-3",
                active
                  ? "border-accent bg-accent-soft"
                  : "border-subtle-border bg-card-subtle hover:bg-card-strong",
                !item && "cursor-default opacity-60",
              )}
            >
              <div className="w-16 min-w-0 sm:w-24">
                <p
                  className={cn(
                    "truncate text-xs font-medium sm:text-sm",
                    active ? "text-accent" : "text-foreground",
                  )}
                >
                  {item
                    ? formatDay(item.date, weather?.location.timezone ?? "UTC", index)
                    : "—"}
                </p>
                <p className="text-muted truncate text-[10px] sm:text-[11px]">
                  {item ? meta.label : "Loading"}
                </p>
              </div>

              <div className="flex w-8 shrink-0 justify-center sm:w-10">
                {item ? (
                  <WeatherIcon
                    code={item.weatherCode}
                    isDay
                    className="h-5 w-5 sm:h-6 sm:w-6"
                  />
                ) : (
                  <span className="text-muted">·</span>
                )}
              </div>

              <div className="ml-auto flex items-center gap-2 text-xs sm:gap-3 sm:text-sm">
                <span className="text-muted hidden w-14 text-right text-xs md:block">
                  {item?.precipitationProbability != null
                    ? `${item.precipitationProbability}% rain`
                    : ""}
                </span>
                <span className="text-foreground w-9 text-right font-semibold sm:w-10">
                  {item ? `${Math.round(item.tempMax)}${tempUnit}` : "—"}
                </span>
                <span className="text-muted w-9 text-right sm:w-10">
                  {item ? `${Math.round(item.tempMin)}${tempUnit}` : "—"}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
