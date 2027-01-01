import { getWeatherKind } from "@/lib/weather";
import { WeatherIcon } from "@/components/weather/weather-icon";
import { cn } from "@/lib/utils";

type WeatherSceneProps = {
  code: number;
  isDay: boolean;
};

const PARTICLES = Array.from({ length: 12 }, (_, i) => ({
  left: `${6 + i * 8}%`,
  delay: `${(i * 0.17) % 1.4}s`,
  duration: `${0.9 + (i % 4) * 0.25}s`,
}));

export function WeatherScene({ code, isDay }: WeatherSceneProps) {
  const kind = getWeatherKind(code, isDay);
  const isRain = kind === "rain" || kind === "storm";
  const isSnow = kind === "snow";

  return (
    <div
      aria-hidden="true"
      className={cn(
        "border-glass-border relative h-36 w-full overflow-hidden rounded-3xl border transition-colors sm:h-40",
        isDay
          ? "bg-gradient-to-br from-sky-300/55 via-sky-200/35 to-indigo-200/35 dark:from-sky-500/30 dark:via-indigo-500/20 dark:to-slate-900/40"
          : "bg-gradient-to-br from-indigo-900/80 via-slate-900/85 to-slate-950/90",
      )}
    >
      <div
        className={cn(
          "animate-celestial absolute -top-6 right-6 h-28 w-28 rounded-full blur-2xl",
          kind === "sun"
            ? "bg-amber-300/70 dark:bg-amber-400/45"
            : kind === "moon"
              ? "bg-indigo-300/50"
              : "bg-sky-300/35",
        )}
      />

      {!isDay && (
        <div className="absolute inset-0 opacity-60">
          {[
            "top-5 left-8",
            "top-12 left-1/3",
            "top-7 right-1/4",
            "top-20 right-12",
            "bottom-6 left-1/4",
          ].map((pos) => (
            <span
              key={pos}
              className={cn("absolute h-1 w-1 rounded-full bg-white/80", pos)}
            />
          ))}
        </div>
      )}

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <WeatherIcon
          code={code}
          isDay={isDay}
          className={cn(
            "drop-shadow-lg",
            kind === "sun" && (code === 0 || code === 1) ? "h-20 w-20" : "h-16 w-16",
          )}
        />
      </div>

      {isRain && (
        <div className="absolute inset-0 overflow-hidden">
          {PARTICLES.map((p, i) => (
            <span
              key={i}
              className="animate-rain absolute top-0 h-6 w-[2px] rounded-full bg-[var(--particle)]"
              style={{
                left: p.left,
                animationDelay: p.delay,
                animationDuration: p.duration,
              }}
            />
          ))}
        </div>
      )}

      {isSnow && (
        <div className="absolute inset-0 overflow-hidden">
          {PARTICLES.map((p, i) => (
            <span
              key={i}
              className="animate-snow absolute top-0 h-2 w-2 rounded-full bg-white/85"
              style={{
                left: p.left,
                animationDelay: p.delay,
                animationDuration: `${2 + (i % 4) * 0.5}s`,
              }}
            />
          ))}
        </div>
      )}

      <div className="text-foreground/70 absolute inset-x-0 bottom-0 flex items-center justify-between px-4 py-2 text-[11px] font-medium">
        <span>{isDay ? "Daylight" : "Night"}</span>
        <span>
          {kind === "sun"
            ? "Sun"
            : kind === "moon"
              ? "Moon"
              : kind === "rain"
                ? "Rain"
                : kind === "snow"
                  ? "Snow"
                  : kind === "storm"
                    ? "Storm"
                    : kind === "fog"
                      ? "Fog"
                      : "Cloud"}
        </span>
      </div>
    </div>
  );
}
