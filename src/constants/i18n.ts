export const LOCALES = ["en", "fa"] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";

export const LOCALE_STORAGE_KEY = "weather-glass-locale";

export const LOCALE_DIRECTION: Record<Locale, "ltr" | "rtl"> = {
  en: "ltr",
  fa: "rtl",
};

export const LOCALE_INTL: Record<Locale, string> = {
  en: "en-US",
  fa: "fa-IR",
};

export const LOCALE_NAMES: Record<Locale, string> = {
  en: "English",
  fa: "فارسی",
};
