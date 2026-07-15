import type { Metadata } from "next";
import type { Intent, VerificationLevel } from "@/lib/types";
import { ALL_PROPERTIES } from "@/content/properties";
import {
  filterProperties,
  parseQuery,
  type SearchFilters,
  type SortKey,
} from "@/lib/search";
import { SiteHeader } from "@/components/sections/site-header";
import { SiteFooter } from "@/components/sections/site-footer";
import { SearchControls } from "@/components/search/search-controls";
import { FilterBar } from "@/components/search/filter-bar";
import { ResultsGrid } from "@/components/search/results-grid";
import { EmptyState } from "@/components/search/empty-state";

export const metadata: Metadata = {
  title: "Search verified homes",
  description:
    "Search verified homes with honest, all-in prices — no login, no number, no broker spam.",
};

function first(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const sp = await searchParams;
  const q = first(sp.q) ?? "";
  const parsed = parseQuery(q);

  // The URL is the source of truth for filtering. The parser only *populates*
  // these params at search time (in the search bar) and drives the transparent
  // "understood" chips. We seed filters from the parser only for a bare `q`-only
  // link (e.g. a shared/typed URL); once any explicit filter is present, the URL
  // is authoritative — so every filter stays independently adjustable and
  // clearable, and the query text can't silently re-add a removed filter.
  const hasExplicitFilter = Boolean(
    sp.intent || sp.city || sp.type || sp.beds || sp.maxPrice || sp.verified,
  );
  const seed = hasExplicitFilter
    ? { intent: null, city: null, propertyType: null, beds: null, maxPriceInr: null }
    : parsed;

  const intent = ((first(sp.intent) as Intent) ?? seed.intent) || null;
  const city = (first(sp.city) ?? seed.city) || null;
  const propertyType = (first(sp.type) ?? seed.propertyType) || null;
  const bedsRaw = first(sp.beds);
  const beds = bedsRaw ? Number(bedsRaw) : (seed.beds ?? null);
  const maxRaw = first(sp.maxPrice);
  const maxPriceInr = maxRaw ? Number(maxRaw) : (seed.maxPriceInr ?? null);
  const verifiedRaw = first(sp.verified);
  const verified = verifiedRaw
    ? (verifiedRaw.split(",").filter(Boolean) as VerificationLevel[])
    : [];
  const sort = (first(sp.sort) as SortKey) ?? "relevance";

  const filters: SearchFilters = {
    q,
    intent,
    city,
    propertyType,
    beds: beds ?? null,
    maxPriceInr: maxPriceInr ?? null,
    verified,
    sort,
  };

  const results = filterProperties(ALL_PROPERTIES, filters);

  return (
    <>
      <SiteHeader variant="solid" />
      <main id="main-content" className="flex-1">
        {/* Search + AI understanding strip */}
        <section aria-label="Search" className="border-b bg-secondary/30">
          <div className="tbn-container py-6">
            <h1 className="sr-only">Search verified homes</h1>
            <SearchControls initialQuery={q} understood={parsed.understood} />
          </div>
        </section>

        <div className="tbn-container py-8">
          <FilterBar filters={filters} total={results.length} />

          <div className="mt-8">
            {results.length > 0 ? (
              <ResultsGrid properties={results} />
            ) : (
              <EmptyState query={q} />
            )}
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
