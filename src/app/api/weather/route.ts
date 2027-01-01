import { NextResponse } from "next/server";
import { getWeather } from "@/services/weather/weather.api";
import type { UnitSystem } from "@/services/weather/weather.types";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const lat = Number(searchParams.get("lat"));
  const lon = Number(searchParams.get("lon"));
  const name = searchParams.get("name") ?? "Selected location";
  const country = searchParams.get("country") ?? "";
  const admin1 = searchParams.get("admin1") ?? undefined;
  const timezone = searchParams.get("timezone") ?? "auto";
  const units: UnitSystem =
    searchParams.get("units") === "imperial" ? "imperial" : "metric";
  const bypassCache = searchParams.has("_");

  if (!Number.isFinite(lat) || !Number.isFinite(lon)) {
    return NextResponse.json(
      { error: "Latitude and longitude are required." },
      { status: 400 },
    );
  }

  try {
    const weather = await getWeather(
      {
        name,
        country,
        admin1,
        latitude: lat,
        longitude: lon,
        timezone,
      },
      units,
    );

    return NextResponse.json(weather, {
      headers: {
        "Cache-Control": bypassCache
          ? "no-store"
          : "public, s-maxage=600, stale-while-revalidate=3600",
      },
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to fetch weather right now." },
      { status: 502 },
    );
  }
}
