"use client";

import { useSyncExternalStore } from "react";
import {
  getLocaleServerSnapshot,
  getLocaleSnapshot,
  setLocale,
  subscribeToLocale,
} from "@/lib/i18n/units-store";

export function useLocale() {
  const locale = useSyncExternalStore(
    subscribeToLocale,
    getLocaleSnapshot,
    getLocaleServerSnapshot,
  );

  return { locale, setLocale };
}
