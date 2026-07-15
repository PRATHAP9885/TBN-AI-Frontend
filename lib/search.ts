import type { Intent, Property, VerificationLevel } from "./types";
import { formatInrShort, VERIFICATION_META } from "./format";
import { ALL_PROPERTIES } from "@/content/properties";

export type SortKey = "relevance" | "price-asc" | "price-desc";

export interface SearchFilters {
  q: string;
  intent: Intent | null;
  city: string | null;
  propertyType: string | null;
  /** Minimum bedrooms. */
  beds: number | null;
  maxPriceInr: number | null;
  /** Any-of match on verification level. */
  verified: VerificationLevel[];
  sort: SortKey;
}

export interface UnderstoodToken {
  kind: "intent" | "city" | "type" | "beds" | "budget";
  label: string;
}

/** Keyword → canonical property type, for natural-language recognition. */
const TYPE_PATTERNS: [RegExp, string][] = [
  [/\bvilla\b/, "Villa"],
  [/\b(apartment|flat)\b/, "Apartment"],
  [/\bpenthouse\b/, "Penthouse"],
  [/\bbuilder[-\s]?floor\b/, "Builder Floor"],
  [/\bindependent[-\s]?house\b/, "Independent House"],
  [/\bplot\b/, "Plot"],
];

export const PROPERTY_TYPES = [
  "Apartment",
  "Villa",
  "Builder Floor",
  "Independent House",
  "Penthouse",
  "Plot",
];

/** Real cities present in the inventory — used to recognise them in a query. */
export const CITIES: string[] = [
  ...new Set(ALL_PROPERTIES.map((p) => p.city)),
].sort();

/**
 * A deliberately-honest, heuristic natural-language parser. It is NOT a large
 * language model — it recognises intent, city, bedroom count, and budget from
 * the words a user actually typed, and reports exactly what it understood so
 * the interpretation is transparent (never a black box). Anything it can't
 * parse is simply left as free text; it never guesses or invents constraints.
 */
export function parseQuery(q: string): {
  intent: Intent | null;
  city: string | null;
  propertyType: string | null;
  beds: number | null;
  maxPriceInr: number | null;
  understood: UnderstoodToken[];
} {
  const text = q.toLowerCase();
  const understood: UnderstoodToken[] = [];

  let intent: Intent | null = null;
  if (/\b(rent|rental|renting|lease|tenant)\b/.test(text)) {
    intent = "rent";
    understood.push({ kind: "intent", label: "For rent" });
  } else if (/\b(buy|buying|purchase|sale|own|owning)\b/.test(text)) {
    intent = "buy";
    understood.push({ kind: "intent", label: "For sale" });
  }

  let city: string | null = null;
  for (const c of CITIES) {
    if (text.includes(c.toLowerCase())) {
      city = c;
      understood.push({ kind: "city", label: c });
      break;
    }
  }

  let propertyType: string | null = null;
  for (const [pattern, label] of TYPE_PATTERNS) {
    if (pattern.test(text)) {
      propertyType = label;
      understood.push({ kind: "type", label });
      break;
    }
  }

  let beds: number | null = null;
  const bhk = text.match(/(\d+)\s*(?:bhk|bed|bedroom|br)\b/);
  if (bhk) {
    beds = parseInt(bhk[1], 10);
    understood.push({ kind: "beds", label: `${beds}+ BHK` });
  }

  let maxPriceInr: number | null = null;
  const budget = text.match(
    /(?:under|below|upto|up to|max|within)\s*₹?\s*([\d.]+)\s*(cr|crore|l|lakh|lac|k|thousand)?/,
  );
  if (budget) {
    const n = parseFloat(budget[1]);
    const unit = budget[2] ?? "";
    let value = n;
    if (/cr|crore/.test(unit)) value = n * 1_00_00_000;
    else if (/l|lakh|lac/.test(unit)) value = n * 1_00_000;
    else if (/k|thousand/.test(unit)) value = n * 1_000;
    if (Number.isFinite(value) && value > 0) {
      maxPriceInr = Math.round(value);
      understood.push({
        kind: "budget",
        label: `Under ${formatInrShort(maxPriceInr)}`,
      });
    }
  }

  return { intent, city, propertyType, beds, maxPriceInr, understood };
}

export function filterProperties(
  properties: Property[],
  f: SearchFilters,
): Property[] {
  const filtered = properties.filter((p) => {
    if (f.intent && p.intent !== f.intent) return false;
    if (f.city && p.city !== f.city) return false;
    if (f.propertyType && p.propertyType !== f.propertyType) return false;
    if (f.beds && p.bedrooms < f.beds) return false;
    if (f.maxPriceInr && p.priceInr > f.maxPriceInr) return false;
    if (f.verified.length && !f.verified.includes(p.verification)) return false;
    return true;
  });

  if (f.sort === "price-asc") {
    return [...filtered].sort((a, b) => a.priceInr - b.priceInr);
  }
  if (f.sort === "price-desc") {
    return [...filtered].sort((a, b) => b.priceInr - a.priceInr);
  }
  return filtered;
}

/** True when any narrowing filter is active (used to offer a reset). */
export function hasActiveFilters(f: SearchFilters): boolean {
  return Boolean(
    f.intent || f.city || f.beds || f.maxPriceInr || f.verified.length,
  );
}

/** Serialise filters to a `/search` querystring (no leading "?"). */
export function filtersToQuery(f: SearchFilters): string {
  const p = new URLSearchParams();
  if (f.q) p.set("q", f.q);
  if (f.intent) p.set("intent", f.intent);
  if (f.city) p.set("city", f.city);
  if (f.propertyType) p.set("type", f.propertyType);
  if (f.beds) p.set("beds", String(f.beds));
  if (f.maxPriceInr) p.set("maxPrice", String(f.maxPriceInr));
  if (f.verified.length) p.set("verified", f.verified.join(","));
  if (f.sort && f.sort !== "relevance") p.set("sort", f.sort);
  return p.toString();
}

/** Parse a `/search` querystring back into explicit filters (no NL parsing). */
export function queryToFilters(query: string): SearchFilters {
  const p = new URLSearchParams(query);
  return {
    q: p.get("q") ?? "",
    intent: (p.get("intent") as Intent) || null,
    city: p.get("city") || null,
    propertyType: p.get("type") || null,
    beds: p.get("beds") ? Number(p.get("beds")) : null,
    maxPriceInr: p.get("maxPrice") ? Number(p.get("maxPrice")) : null,
    verified: (p.get("verified") ?? "")
      .split(",")
      .filter(Boolean) as VerificationLevel[],
    sort: (p.get("sort") as SortKey) ?? "relevance",
  };
}

/** A human-readable summary of a search, e.g. "Rent · Pune · 3+ BHK". */
export function filtersToLabel(f: SearchFilters): string {
  const parts: string[] = [
    f.intent === "rent" ? "Rent" : f.intent === "buy" ? "Buy" : "All homes",
  ];
  if (f.city) parts.push(f.city);
  if (f.propertyType) parts.push(f.propertyType);
  if (f.beds) parts.push(`${f.beds}+ BHK`);
  if (f.maxPriceInr) parts.push(`under ${formatInrShort(f.maxPriceInr)}`);
  if (f.verified.length) {
    parts.push(f.verified.map((v) => VERIFICATION_META[v].label).join(", "));
  }
  if (!hasActiveFilters(f) && f.q) parts.push(`“${f.q}”`);
  return parts.join(" · ");
}
