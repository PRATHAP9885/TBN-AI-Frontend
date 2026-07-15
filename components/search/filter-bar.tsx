"use client";

import { useRouter } from "next/navigation";
import { SlidersHorizontal, X } from "lucide-react";
import type { Intent, VerificationLevel } from "@/lib/types";
import { VERIFICATION_META } from "@/lib/format";
import {
  CITIES,
  filtersToQuery,
  hasActiveFilters,
  PROPERTY_TYPES,
  type SearchFilters,
  type SortKey,
} from "@/lib/search";
import { AlertToggle } from "./alert-toggle";
import { cn } from "@/lib/utils";

const MAX_PRICE_OPTIONS: { value: number; label: string }[] = [
  { value: 30_000, label: "Under ₹30k" },
  { value: 60_000, label: "Under ₹60k" },
  { value: 1_00_00_000, label: "Under ₹1 Cr" },
  { value: 2_00_00_000, label: "Under ₹2 Cr" },
  { value: 5_00_00_000, label: "Under ₹5 Cr" },
];

const BEDS_OPTIONS = [1, 2, 3, 4];

const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: "relevance", label: "Most relevant" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
];

const VERIFICATION_LEVELS: VerificationLevel[] = [
  "physically-verified",
  "documents-checked",
  "rera-matched",
  "owner-listed",
];

const selectClass =
  "cursor-pointer rounded-lg border bg-card px-3 py-2 text-small text-foreground shadow-xs outline-none transition-colors hover:border-accent/40 focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/40";

/**
 * The results filter bar. Every change is a real URL navigation, so results
 * are shareable and the back button works — a filter state is a first-class
 * location, not hidden component state.
 */
export function FilterBar({
  filters,
  total,
}: {
  filters: SearchFilters;
  total: number;
}) {
  const router = useRouter();

  function hrefWith(patch: Partial<SearchFilters>): string {
    return `/search?${filtersToQuery({ ...filters, ...patch })}`;
  }

  function go(patch: Partial<SearchFilters>) {
    router.push(hrefWith(patch));
  }

  function toggleVerified(level: VerificationLevel) {
    const next = filters.verified.includes(level)
      ? filters.verified.filter((l) => l !== level)
      : [...filters.verified, level];
    go({ verified: next });
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2.5">
        <span className="mr-1 inline-flex items-center gap-1.5 text-small font-medium text-muted-foreground">
          <SlidersHorizontal className="size-4" aria-hidden />
          Filters
        </span>

        <label className="sr-only" htmlFor="filter-intent">
          Buy or rent
        </label>
        <select
          id="filter-intent"
          className={selectClass}
          value={filters.intent ?? ""}
          onChange={(e) => go({ intent: (e.target.value as Intent) || null })}
        >
          <option value="">Buy or rent</option>
          <option value="buy">Buy</option>
          <option value="rent">Rent</option>
        </select>

        <label className="sr-only" htmlFor="filter-city">
          City
        </label>
        <select
          id="filter-city"
          className={selectClass}
          value={filters.city ?? ""}
          onChange={(e) => go({ city: e.target.value || null })}
        >
          <option value="">All cities</option>
          {CITIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>

        <label className="sr-only" htmlFor="filter-type">
          Property type
        </label>
        <select
          id="filter-type"
          className={selectClass}
          value={filters.propertyType ?? ""}
          onChange={(e) => go({ propertyType: e.target.value || null })}
        >
          <option value="">Any type</option>
          {PROPERTY_TYPES.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>

        <label className="sr-only" htmlFor="filter-beds">
          Bedrooms
        </label>
        <select
          id="filter-beds"
          className={selectClass}
          value={filters.beds ?? ""}
          onChange={(e) =>
            go({ beds: e.target.value ? Number(e.target.value) : null })
          }
        >
          <option value="">Any beds</option>
          {BEDS_OPTIONS.map((b) => (
            <option key={b} value={b}>
              {b}+ BHK
            </option>
          ))}
        </select>

        <label className="sr-only" htmlFor="filter-price">
          Maximum price
        </label>
        <select
          id="filter-price"
          className={selectClass}
          value={filters.maxPriceInr ?? ""}
          onChange={(e) =>
            go({ maxPriceInr: e.target.value ? Number(e.target.value) : null })
          }
        >
          <option value="">Any price</option>
          {MAX_PRICE_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>

        <label className="sr-only" htmlFor="filter-sort">
          Sort by
        </label>
        <select
          id="filter-sort"
          className={cn(selectClass, "ml-auto")}
          value={filters.sort}
          onChange={(e) => go({ sort: e.target.value as SortKey })}
        >
          {SORT_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </div>

      {/* Verification level — trust is a first-class filter here */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-caption font-medium uppercase tracking-wider text-muted-foreground">
          Verified by
        </span>
        {VERIFICATION_LEVELS.map((level) => {
          const active = filters.verified.includes(level);
          return (
            <button
              key={level}
              type="button"
              aria-pressed={active}
              onClick={() => toggleVerified(level)}
              className={cn(
                "cursor-pointer rounded-full border px-3 py-1 text-caption font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                active
                  ? "border-success/40 bg-success-subtle text-success-strong"
                  : "border-border bg-card text-muted-foreground hover:border-success/30 hover:text-foreground",
              )}
            >
              {VERIFICATION_META[level].label}
            </button>
          );
        })}
      </div>

      <div className="flex items-center justify-between border-t pt-4">
        <p className="text-small text-muted-foreground">
          <span className="font-semibold text-foreground">{total}</span>{" "}
          verified {total === 1 ? "home" : "homes"}
          {filters.city ? ` in ${filters.city}` : ""}
        </p>
        <div className="flex items-center gap-3">
          <AlertToggle filters={filters} />
          {hasActiveFilters(filters) && (
            <button
              type="button"
              onClick={() => router.push("/search")}
              className="inline-flex cursor-pointer items-center gap-1 text-small font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              <X className="size-3.5" aria-hidden />
              Clear filters
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
