import type { Metadata } from "next";
import { WeatherApp } from "@/components/weather-app";

export const metadata: Metadata = {
  title: "Weather Glass",
  description: "Real-time weather and 7-day forecasts",
};

export default function Page({ params }: { params: { locale?: string } }) {
  const locale = (params?.locale ?? "en") as "en" | "fa";

  // Server-side language negotiation from Accept-Language
  // For now, we use the locale from the URL pathname

  return (
    <WeatherApp
    // locale and setLocale are client-side only; we pass the initial locale
    // as a prop that can be read via next/root-params on the client if needed.
    />
  );
}
