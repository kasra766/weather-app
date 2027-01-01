import {
  Cloud,
  CloudDrizzle,
  CloudFog,
  CloudLightning,
  CloudMoon,
  CloudRain,
  CloudSnow,
  CloudSun,
  Moon,
  Sun,
} from "lucide-react";
import { getWeatherMeta } from "@/lib/weather";
import { cn } from "@/lib/utils";

type WeatherIconProps = {
  code: number;
  isDay?: boolean;
  className?: string;
};

export function WeatherIcon({ code, isDay = true, className }: WeatherIconProps) {
  const { kind } = getWeatherMeta(code, isDay);

  const Icon = (() => {
    switch (code) {
      case 0:
        return isDay ? Sun : Moon;
      case 1:
        return isDay ? Sun : Moon;
      case 2:
        return isDay ? CloudSun : CloudMoon;
      default:
        break;
    }

    switch (kind) {
      case "sun":
        return isDay ? Sun : Moon;
      case "moon":
        return Moon;
      case "rain":
        return code <= 57 ? CloudDrizzle : CloudRain;
      case "snow":
        return CloudSnow;
      case "storm":
        return CloudLightning;
      case "fog":
        return CloudFog;
      default:
        return Cloud;
    }
  })();

  return (
    <Icon
      aria-hidden="true"
      className={cn(
        kind === "sun" && (code === 0 || code === 1)
          ? "text-amber-400"
          : kind === "moon" && code === 0
            ? "text-indigo-300"
            : kind === "rain" || kind === "storm"
              ? "text-sky-400"
              : kind === "snow"
                ? "text-cyan-200"
                : "text-slate-400",
        className,
      )}
    />
  );
}
