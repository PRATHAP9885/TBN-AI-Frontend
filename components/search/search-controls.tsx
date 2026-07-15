"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, Sparkles } from "lucide-react";
import { parseQuery, type UnderstoodToken } from "@/lib/search";

/**
 * The persistent search control on the results page. Lets a user refine the
 * natural-language query in place, and shows — transparently — exactly what
 * the parser understood from what they typed (never a black box). Intent,
 * city, beds and budget live in the FilterBar as authoritative controls.
 */
export function SearchControls({
  initialQuery,
  understood,
}: {
  initialQuery: string;
  understood: UnderstoodToken[];
}) {
  const router = useRouter();
  const [query, setQuery] = useState(initialQuery);

  function submit(event: React.FormEvent) {
    event.preventDefault();
    // Parse the words into explicit filters so the results URL is the single
    // source of truth and every filter stays adjustable.
    const parsed = parseQuery(query);
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    if (parsed.intent) params.set("intent", parsed.intent);
    if (parsed.city) params.set("city", parsed.city);
    if (parsed.propertyType) params.set("type", parsed.propertyType);
    if (parsed.beds) params.set("beds", String(parsed.beds));
    if (parsed.maxPriceInr) params.set("maxPrice", String(parsed.maxPriceInr));
    router.push(`/search?${params.toString()}`);
  }

  return (
    <div className="flex flex-col gap-3">
      <form
        onSubmit={submit}
        role="search"
        aria-label="Refine your search"
        className="flex flex-col gap-2 rounded-2xl border bg-card p-2 shadow-card sm:flex-row sm:items-center"
      >
        <div className="flex flex-1 items-center gap-2.5 rounded-xl px-3 py-2 focus-within:bg-secondary/50">
          <Sparkles className="size-5 shrink-0 text-accent" aria-hidden />
          <label htmlFor="tbn-results-search" className="sr-only">
            Describe the home you&rsquo;re looking for
          </label>
          <input
            id="tbn-results-search"
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Describe your home — e.g. “3 BHK to rent in Pune under ₹40k”"
            className="w-full bg-transparent text-base text-foreground outline-none placeholder:text-muted-foreground"
            autoComplete="off"
          />
        </div>

        <button
          type="submit"
          className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 text-base font-medium text-primary-foreground shadow-[0_1px_2px_rgba(11,31,58,0.2)] transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-px hover:bg-primary/90 hover:shadow-[0_8px_22px_-8px_rgba(11,31,58,0.5)] active:translate-y-0 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          <Search className="size-4" aria-hidden />
          Search
        </button>
      </form>

      {understood.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-caption font-medium uppercase tracking-wider text-muted-foreground">
            Understood
          </span>
          {understood.map((token) => (
            <span
              key={`${token.kind}-${token.label}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/[0.07] px-2.5 py-1 text-caption font-medium text-foreground"
            >
              <Sparkles className="size-3 text-accent" aria-hidden />
              {token.label}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
