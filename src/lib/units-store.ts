import { UNITS_STORAGE_KEY } from "@/constants/api";
import type { UnitSystem } from "@/services/weather/weather.types";

let cachedUnits: UnitSystem = "metric";
let loaded = false;
const listeners = new Set<() => void>();

function readUnits(): UnitSystem {
  if (typeof window === "undefined") return "metric";
  if (!loaded) {
    loaded = true;
    cachedUnits =
      window.localStorage.getItem(UNITS_STORAGE_KEY) === "imperial"
        ? "imperial"
        : "metric";
  }
  return cachedUnits;
}

export function getUnitsServerSnapshot(): UnitSystem {
  return "metric";
}

export function getUnitsSnapshot(): UnitSystem {
  return readUnits();
}

export function subscribeToUnits(listener: () => void) {
  listeners.add(listener);
  readUnits();

  const onStorage = (event: StorageEvent) => {
    if (event.key !== UNITS_STORAGE_KEY) return;
    loaded = true;
    cachedUnits = event.newValue === "imperial" ? "imperial" : "metric";
    listeners.forEach((l) => l());
  };

  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function setUnits(units: UnitSystem) {
  cachedUnits = units;
  loaded = true;
  if (typeof window !== "undefined") {
    window.localStorage.setItem(UNITS_STORAGE_KEY, units);
  }
  listeners.forEach((listener) => listener());
}
