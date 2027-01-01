"use client";

import { useDebouncedValue } from "@/hooks/use-debounced-value";
import { useCitySearchQuery } from "@/services/weather/weather.queries";

export function useCitySearch(query: string) {
  const debouncedQuery = useDebouncedValue(query.trim(), 300);
  const enabled = debouncedQuery.length >= 2;
  const searchQuery = useCitySearchQuery(debouncedQuery, enabled);

  return {
    debouncedQuery,
    suggestions: enabled ? (searchQuery.data ?? []) : [],
    isLoading: searchQuery.isFetching,
    isError: searchQuery.isError,
  };
}
