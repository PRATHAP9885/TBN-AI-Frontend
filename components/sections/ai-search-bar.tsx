"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Search, Sparkles } from "lucide-react";
import type { Intent } from "@/lib/types";
import { parseQuery } from "@/lib/search";
import { cn } from "@/lib/utils";

const EXAMPLE_QUERIES = [
  "2 BHK under ₹80L near a good school in Whitefield",
  "Family home in Pune with covered parking",
  "Pet-friendly rental close to the metro",
];

const INTENTS: { value: Intent; label: string }[] = [
  { value: "buy", label: "Buy" },
  { value: "rent", label: "Rent" },
];

/**
 * The hero's primary conversion action. AI lives INSIDE the search — the user
 * just types how they think; the intelligence is invisible (Bible §9, §11).
 * No login wall, no number capture: value before extraction.
 */
export function AiSearchBar() {
  const router = useRouter();
  const [intent, setIntent] = useState<Intent>("buy");
  const [query, setQuery] = useState("");

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    // Take the user into the real search experience — the natural-language
    // query is parsed into explicit filters here so the results URL is
    // shareable and every filter stays adjustable (Bible §25 — never a dead
    // end). The intent toggle wins over anything inferred from the words.
    const parsed = parseQuery(query);
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    // Natural language wins: if the user typed "rent"/"buy", honour that over
    // the toggle's default. The toggle is the fallback when intent isn't typed.
    params.set("intent", parsed.intent ?? intent);
    if (parsed.city) params.set("city", parsed.city);
    if (parsed.propertyType) params.set("type", parsed.propertyType);
    if (parsed.beds) params.set("beds", String(parsed.beds));
    if (parsed.maxPriceInr) params.set("maxPrice", String(parsed.maxPriceInr));
    router.push(`/search?${params.toString()}`);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full rounded-2xl border bg-card p-2 shadow-pop"
      role="search"
      aria-label="Search properties"
    >
      {/* Intent */}
      <div
        role="tablist"
        aria-label="What do you want to do"
        className="mb-2 inline-flex rounded-xl bg-secondary p-1"
      >
        {INTENTS.map((option) => {
          const active = intent === option.value;
          return (
            <button
              key={option.value}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setIntent(option.value)}
              className={cn(
                "cursor-pointer rounded-lg px-5 py-1.5 text-small font-medium transition-colors",
                active
                  ? "bg-card text-primary shadow-card"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {option.label}
            </button>
          );
        })}
      </div>

      {/* Query */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <div className="flex flex-1 items-center gap-2.5 rounded-xl px-3 py-2.5 focus-within:bg-secondary/50">
          <Sparkles className="size-5 shrink-0 text-accent" aria-hidden />
          <label htmlFor="tbn-search" className="sr-only">
            Describe the home you&rsquo;re looking for
          </label>
          <input
            id="tbn-search"
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Describe your home — “3 BHK near a park under ₹1.5 Cr”"
            className="w-full bg-transparent text-base text-foreground outline-none placeholder:text-muted-foreground"
            autoComplete="off"
          />
        </div>
        <button
          type="submit"
          className="group/submit inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 text-base font-medium text-primary-foreground shadow-[0_1px_2px_rgba(11,31,58,0.2)] transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-px hover:bg-primary/90 hover:shadow-[0_8px_22px_-8px_rgba(11,31,58,0.5)] active:translate-y-0 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          <Search
            className="size-4 transition-transform duration-200 group-hover/submit:scale-110"
            aria-hidden
          />
          Search
        </button>
      </div>

      {/* Example queries — teach natural-language search, remove blank-box fear */}
      <div className="mt-2 flex flex-wrap items-center gap-2 px-1 pb-1">
        <span className="text-caption text-muted-foreground">Try:</span>
        {EXAMPLE_QUERIES.map((example) => (
          <button
            key={example}
            type="button"
            onClick={() => setQuery(example)}
            className="inline-flex cursor-pointer items-center gap-1 rounded-full border bg-background px-2.5 py-1 text-caption text-muted-foreground transition-colors hover:border-accent hover:bg-accent/5 hover:text-foreground"
          >
            {example}
            <ArrowRight className="size-3" aria-hidden />
          </button>
        ))}
      </div>
    </form>
  );
}
