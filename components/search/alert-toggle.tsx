"use client";

import { Bell, BellRing } from "lucide-react";
import {
  addAlert,
  removeAlert,
  useAlerts,
} from "@/lib/alerts-store";
import {
  filtersToLabel,
  filtersToQuery,
  hasActiveFilters,
  type SearchFilters,
} from "@/lib/search";
import { cn } from "@/lib/utils";

/**
 * Saves the current search as a property alert. There's nothing to alert on for
 * a bare "browse all", so it only appears once a search is meaningful.
 */
export function AlertToggle({ filters }: { filters: SearchFilters }) {
  const { alerts } = useAlerts();

  if (!hasActiveFilters(filters) && !filters.q) return null;

  const query = filtersToQuery(filters);
  const existing = alerts.find((a) => a.query === query);
  const active = Boolean(existing);

  function toggle() {
    if (existing) removeAlert(existing.id);
    else addAlert({ label: filtersToLabel(filters), query });
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={active}
      className={cn(
        "inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 text-small font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        active
          ? "border-accent/40 bg-accent/10 text-foreground"
          : "border-border bg-card text-muted-foreground hover:border-accent/30 hover:text-foreground",
      )}
    >
      {active ? (
        <BellRing className="size-4 text-accent" aria-hidden />
      ) : (
        <Bell className="size-4" aria-hidden />
      )}
      {active ? "Alert on" : "Alert me for this search"}
    </button>
  );
}
