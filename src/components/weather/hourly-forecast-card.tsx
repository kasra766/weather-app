import { Clock3 } from "lucide-react";
import { formatFullDay, formatHour } from "@/components/weather/format";
import { WeatherIcon } from "@/components/weather/weather-icon";
import { getWeatherMeta } from "@/lib/weather";
import type { UnitSystem, WeatherPayload } from "@/services/weather/weather.types";

type HourlyForecastCardProps = {
  weather: WeatherPayload | null;
  selectedDate: string | null;
  units: UnitSystem;
};

export function HourlyForecastCard({
  weather,
  selectedDate,
  units,
}: HourlyForecastCardProps) {
  const dayIndex = weather?.daily.findIndex((d) => d.date === selectedDate) ?? 0;
  const safeIndex = dayIndex >= 0 ? dayIndex : 0;
  const date = selectedDate ?? weather?.daily[0]?.date ?? null;
  const hours = weather
    ? weather.hourly.filter((h) => h.time.startsWith(date ?? ""))
    : [];
  const tempUnit = weather?.units.temperature ?? (units === "imperial" ? "°F" : "°C");

  return (
    <section className="glass-panel rounded-[28px] p-5 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-foreground flex items-center gap-2 text-sm font-medium">
            <Clock3 className="text-accent h-4 w-4" />
            Hourly prediction
          </p>
          <p className="text-muted mt-1 text-xs">
            {date
              ? formatFullDay(date, weather?.location.timezone ?? "UTC", safeIndex)
              : "Select a day below"}
          </p>
        </div>
        <span className="glass-subtle text-muted rounded-full px-2.5 py-1 text-[11px]">
          Local time
        </span>
      </div>

      {hours.length > 0 ? (
        <div className="flex gap-2.5 overflow-x-auto pb-2 sm:gap-3">
          {hours.map((hour) => {
            const meta = getWeatherMeta(hour.weatherCode, hour.isDay);
            return (
              <div
                key={hour.time}
                className="glass-subtle flex min-w-[76px] shrink-0 flex-col items-center gap-1.5 rounded-2xl px-2 py-3 sm:min-w-[84px]"
                title={meta.label}
              >
                <span className="text-muted text-xs font-medium">
                  {formatHour(hour.time)}
                </span>
                <WeatherIcon
                  code={hour.weatherCode}
                  isDay={hour.isDay}
                  className="h-6 w-6"
                />
                <span className="text-foreground text-sm font-semibold">
                  {Math.round(hour.temperature)}
                  {tempUnit}
                </span>
                <span className="text-muted text-[10px]">
                  {hour.precipitationProbability != null
                    ? `${hour.precipitationProbability}%`
                    : "—"}
                </span>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="glass-subtle text-muted rounded-2xl px-4 py-6 text-center text-sm">
          Hourly forecast is loading...
        </div>
      )}
    </section>
  );
}
