"use client";

import * as React from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { Check, Settings2, X } from "lucide-react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";
import { useLocale } from "@/hooks/use-locale";
import { LOCALES, LOCALE_NAMES, DEFAULT_LOCALE } from "@/constants/i18n";
import type { UnitSystem } from "@/services/weather/weather.types";

type SettingsDialogProps = {
  units: UnitSystem;
  onUnitsChange: (units: UnitSystem) => void;
};

const UNIT_OPTIONS: Array<{
  value: UnitSystem;
  label: string;
  description: string;
}> = [
  { value: "metric", label: "Metric", description: "°C · km/h" },
  { value: "imperial", label: "Imperial", description: "°F · mph" },
];

const THEME_OPTIONS = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
  { value: "system", label: "System" },
] as const;

export function SettingsDialog({ units, onUnitsChange }: SettingsDialogProps) {
  const { locale, setLocale } = useLocale();
  const { theme, setTheme } = useTheme();

  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <button
          type="button"
          aria-label="Open settings"
          className="glass-button inline-flex h-10 w-10 items-center justify-center rounded-2xl"
        >
          <Settings2 className="h-4 w-4" />
        </button>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-slate-950/45 backdrop-blur-sm" />
        <Dialog.Content className="glass-panel text-foreground fixed top-1/2 left-1/2 z-50 w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-3xl p-6 focus:outline-none">
          <div className="mb-6 flex items-start justify-between gap-4">
            <div>
              <Dialog.Title className="text-lg font-semibold">
                {locale === "fa" ? "تنظیمات" : "Settings"}
              </Dialog.Title>
              <Dialog.Description className="text-muted mt-1 text-sm">
                Choose your preferred units, language, and appearance.
              </Dialog.Description>
            </div>
            <Dialog.Close asChild>
              <button
                type="button"
                aria-label="Close settings"
                className="glass-button justify-rounded-xl inline-flex h-8 w-8 items-center"
              >
                <X className="h-4 w-4" />
              </button>
            </Dialog.Close>
          </div>

          <div className="space-y-6">
            <div>
              <p className="text-muted mb-3 text-xs font-semibold tracking-wider uppercase">
                {locale === "fa" ? "واحدهای دما و باد" : "Temperature & wind units"}
              </p>
              <div className="grid grid-cols-2 gap-3">
                {UNIT_OPTIONS.map((option) => {
                  const active = units === option.value;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => onUnitsChange(option.value)}
                      className={cn(
                        "glass-subtle flex flex-col items-start rounded-2xl p-3 text-left transition",
                        active && "border-accent bg-accent-soft",
                      )}
                    >
                      <div className="flex w-full items-center justify-between">
                        <span className="text-sm font-medium">{option.label}</span>
                        {active && <Check className="text-accent h-4 w-4" />}
                      </div>
                      <span className="text-muted mt-1 text-xs">
                        {option.description}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="text-muted mb-3 text-xs font-semibold tracking-wider uppercase">
                {locale === "fa" ? "زبان" : "Language"}
              </p>
              <div className="grid grid-cols-2 gap-3">
                {LOCALES.map((lang) => {
                  const active = locale === lang;
                  const name = LOCALE_NAMES[lang];
                  return (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => setLocale(lang)}
                      className={cn(
                        "glass-subtle rounded-xl px-3 py-2 text-sm font-medium transition",
                        active && "border-accent bg-accent-soft",
                      )}
                    >
                      {name}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="text-muted mb-3 text-xs font-semibold tracking-wider uppercase">
                {locale === "fa" ? "تم" : "Theme"}
              </p>
              <div className="grid grid-cols-3 gap-2">
                {THEME_OPTIONS.map((option) => {
                  const active = (theme ?? "dark") === option.value;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => setTheme(option.value)}
                      className={cn(
                        "glass-subtle rounded-xl px-3 py-2 text-sm font-medium transition",
                        active && "border-accent bg-accent-soft",
                      )}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
