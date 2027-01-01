"use client";

import { useSyncExternalStore } from "react";
import {
  getUnitsServerSnapshot,
  getUnitsSnapshot,
  setUnits,
  subscribeToUnits,
} from "@/lib/units-store";

export function useUnits() {
  const units = useSyncExternalStore(
    subscribeToUnits,
    getUnitsSnapshot,
    getUnitsServerSnapshot,
  );

  return { units, setUnits };
}
