import { Cloud, Droplets, MapPin, Wind } from "lucide-react";
import { StatCard } from "@/components/weather/stat-card";
import { WeatherScene } from "@/components/weather/weather-scene";
import { WeatherIcon } from "@/components/weather/weather-icon";
import { formatUpdated } from "@/components/weather/format";
import { formatLocation, getWeatherMeta } from "@/lib/weather";
import type {
  GeoResult,
  UnitSystem,
  WeatherPayload,
} from "@/services/weather/weather.types";

type CurrentWeatherCardProps = {
  weather: WeatherPayload | null;
  selectedCity: GeoResult;
  units: UnitSystem;
};

export function CurrentWeatherCard({
  weather,
  selectedCity,
  units,
}: CurrentWeatherCardProps) {
  const current = weather?.current;
  const meta = getWeatherMeta(current?.weatherCode ?? 0, current?.isDay ?? true);
  const location = weather?.location ?? selectedCity;
  const tempUnit = weather?.units.temperature ?? (units === "imperial" ? "°F" : "°C");
  const windUnit = weather?.units.windSpeed ?? (units === "imperial" ? "mph" : "km/h");

  return (
    <section className="glass-panel rounded-[28px] p-5 sm:p-8">
      <div className="flex flex-col gap-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-muted flex items-center gap-2 text-sm">
            <MapPin className="text-accent h-4 w-4" />
            <span className="text-foreground truncate font-medium">
              {formatLocation(location)}
            </span>
          </p>
          <p className="text-muted text-xs">
            {weather
              ? `Updated ${formatUpdated(weather.current.time, weather.location.timezone)}`
              : "Loading..."}
          </p>
        </div>

        <WeatherScene code={current?.weatherCode ?? 0} isDay={current?.isDay ?? true} />

        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex items-end gap-3">
            <p className="text-foreground text-6xl leading-none font-semibold tracking-tight sm:text-7xl">
              {current ? Math.round(current.temperature) : "--"}
              <span className="text-accent">{tempUnit}</span>
            </p>
            <div className="pb-1">
              <div className="flex items-center gap-2">
                <WeatherIcon
                  code={current?.weatherCode ?? 0}
                  isDay={current?.isDay ?? true}
                  className="h-5 w-5"
                />
                <p className="text-foreground text-base font-medium sm:text-lg">
                  {meta.label}
                </p>
              </div>
              <p className="text-muted mt-0.5 text-sm">
                Feels like {current ? Math.round(current.apparentTemperature) : "--"}
                {tempUnit}
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <StatCard
            icon={<Wind className="h-4 w-4" />}
            label="Wind"
            value={current ? `${Math.round(current.windSpeed)} ${windUnit}` : "—"}
            hint="Current wind speed"
          />
          <StatCard
            icon={<Droplets className="h-4 w-4" />}
            label="Humidity"
            value={current ? `${current.humidity}%` : "—"}
            hint="Relative humidity"
          />
          <StatCard
            icon={<Cloud className="h-4 w-4" />}
            label="Precipitation"
            value={
              weather?.daily[0]
                ? `${weather.daily[0].precipitationProbability ?? 0}%`
                : "—"
            }
            hint="Max chance today"
          />
        </div>
      </div>
    </section>
  );
}
