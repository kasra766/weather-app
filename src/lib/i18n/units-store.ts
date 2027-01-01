import { LOCALE_STORAGE_KEY, Locale, DEFAULT_LOCALE, LOCALES } from "@/constants/i18n";

let cachedLocale: Locale = DEFAULT_LOCALE;
let loaded = false;
const listeners = new Set<() => void>();

function readLocale(): Locale {
  if (typeof window === "undefined") return DEFAULT_LOCALE;
  if (!loaded) {
    loaded = true;
    cachedLocale =
      window.localStorage.getItem(LOCALE_STORAGE_KEY) === "fa" ? "fa" : DEFAULT_LOCALE;
  }
  return cachedLocale;
}

export function getLocaleServerSnapshot(): Locale {
  return DEFAULT_LOCALE;
}

export function getLocaleSnapshot(): Locale {
  return readLocale();
}

export function subscribeToLocale(listener: () => void) {
  listeners.add(listener);
  readLocale();

  const onStorage = (event: StorageEvent) => {
    if (event.key !== LOCALE_STORAGE_KEY) return;
    loaded = true;
    cachedLocale = event.newValue === "fa" ? "fa" : DEFAULT_LOCALE;
    listeners.forEach((l) => l());
  };

  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function setLocale(locale: Locale) {
  cachedLocale = locale;
  loaded = true;
  if (typeof window !== "undefined") {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
  }
  listeners.forEach((listener) => listener());
}
