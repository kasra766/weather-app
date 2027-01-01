import type { RefObject } from "react";
import { LoaderCircle, MapPin, Search } from "lucide-react";
import type { GeoResult } from "@/services/weather/weather.types";

type CitySearchProps = {
  containerRef: RefObject<HTMLDivElement | null>;
  query: string;
  suggestions: GeoResult[];
  isOpen: boolean;
  isLoading: boolean;
  onQueryChange: (value: string) => void;
  onFocus: () => void;
  onSelectCity: (city: GeoResult) => void;
};

export function CitySearch({
  containerRef,
  query,
  suggestions,
  isOpen,
  isLoading,
  onQueryChange,
  onFocus,
  onSelectCity,
}: CitySearchProps) {
  return (
    <div ref={containerRef} className="relative z-20 mb-6 max-w-2xl sm:mb-8">
      <label
        htmlFor="city-search"
        className="text-foreground/90 mb-2 block text-sm font-medium"
      >
        Search city
      </label>

      <div className="relative">
        <Search className="text-muted pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2" />
        <input
          id="city-search"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          onFocus={onFocus}
          placeholder="Try London, Tokyo, Tehran..."
          autoComplete="off"
          className="glass-input h-12 w-full rounded-2xl pr-11 pl-11 text-sm sm:text-base"
        />
        <div className="text-muted absolute top-1/2 right-4 -translate-y-1/2">
          {isLoading ? <LoaderCircle className="h-4 w-4 animate-spin" /> : null}
        </div>
      </div>

      {isOpen && suggestions.length > 0 && (
        <div className="absolute mt-2 w-full overflow-hidden rounded-2xl border border-slate-200 bg-white p-1.5 dark:border-slate-700 dark:bg-slate-900">
          {suggestions.map((city) => (
            <button
              key={city.id}
              type="button"
              onClick={() => onSelectCity(city)}
              className="hover:bg-accent-soft focus-visible:bg-accent-soft flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition focus-visible:outline-none"
            >
              <div className="bg-accent-soft text-accent flex h-9 w-9 shrink-0 items-center justify-center rounded-xl">
                <MapPin className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-foreground truncate text-sm font-medium">
                  {city.name}
                </p>
                <p className="text-muted truncate text-xs">
                  {[city.admin1, city.country].filter(Boolean).join(", ")}
                </p>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
