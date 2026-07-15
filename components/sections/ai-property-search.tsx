"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { IndianRupee, MapPin, Search, Sparkles, Tag } from "lucide-react";

interface ParsedChip {
  icon: typeof MapPin;
  label: string;
}

interface Example {
  query: string;
  chips: ParsedChip[];
}

const EXAMPLES: Example[] = [
  {
    query: "2 BHK under ₹80 lakh near a good school in Whitefield",
    chips: [
      { icon: Tag, label: "2 BHK · Buy" },
      { icon: IndianRupee, label: "Under ₹80 L" },
      { icon: MapPin, label: "Whitefield, Bengaluru" },
      { icon: Sparkles, label: "Near rated schools" },
    ],
  },
  {
    query: "Pet-friendly rental close to the metro under ₹35k",
    chips: [
      { icon: Tag, label: "Rent" },
      { icon: IndianRupee, label: "Under ₹35 K/mo" },
      { icon: MapPin, label: "Near metro" },
      { icon: Sparkles, label: "Pet-friendly" },
    ],
  },
  {
    query: "Spacious family home in Pune with covered parking",
    chips: [
      { icon: Tag, label: "3+ BHK · Buy" },
      { icon: MapPin, label: "Pune" },
      { icon: Sparkles, label: "Covered parking" },
      { icon: Sparkles, label: "High carpet area" },
    ],
  },
];

const CAPABILITIES = [
  "Understands budget, locality, and lifestyle — in your own words",
  "Reads intent like “near a good school” or “quiet neighbourhood”",
  "Only ever returns verified listings you can trust",
];

export function AiPropertySearch() {
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduceMotion) return;
    const id = setInterval(
      () => setIndex((i) => (i + 1) % EXAMPLES.length),
      4200,
    );
    return () => clearInterval(id);
  }, [reduceMotion]);

  const example = EXAMPLES[index];

  return (
    <section
      id="ai-search"
      aria-labelledby="ai-search-heading"
      className="tbn-section bg-primary text-primary-foreground"
    >
      <div className="tbn-container grid items-center gap-12 lg:grid-cols-2">
        <div>
          <span className="inline-flex items-center gap-2 text-caption font-semibold uppercase tracking-[0.14em] text-accent">
            <span className="h-px w-6 bg-accent" aria-hidden />
            AI Property Search
          </span>
          <h2
            id="ai-search-heading"
            className="mt-3 font-display text-h1 font-semibold"
          >
            Search the way you think.
          </h2>
          <p className="mt-4 max-w-lg text-lead text-primary-foreground/75">
            No dropdowns to wrestle with. Describe your ideal home in plain
            language, and our AI understands what you actually mean — then shows
            you only verified matches.
          </p>

          <ul className="mt-8 flex flex-col gap-4">
            {CAPABILITIES.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span
                  className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-accent/15"
                  aria-hidden
                >
                  <Sparkles className="size-3.5 text-accent" />
                </span>
                <span className="text-primary-foreground/90">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Query → understanding visual */}
        <div className="rounded-2xl border border-primary-foreground/10 bg-primary-foreground/[0.06] p-5 backdrop-blur">
          <div className="flex items-center gap-2.5 rounded-xl bg-background/95 px-4 py-3 text-foreground shadow-pop">
            <Search className="size-4 shrink-0 text-accent" aria-hidden />
            <p className="min-h-6 text-small font-medium" aria-live="polite">
              <AnimatePresence mode="wait">
                <motion.span
                  key={example.query}
                  initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="block"
                >
                  {example.query}
                </motion.span>
              </AnimatePresence>
            </p>
          </div>

          <p className="mt-4 text-caption font-medium uppercase tracking-wider text-primary-foreground/60">
            The AI understands
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            <AnimatePresence mode="popLayout">
              {example.chips.map((chip, i) => {
                const Icon = chip.icon;
                return (
                  <motion.span
                    key={`${example.query}-${chip.label}`}
                    layout
                    initial={reduceMotion ? false : { opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={reduceMotion ? undefined : { opacity: 0, scale: 0.9 }}
                    transition={{
                      duration: 0.3,
                      delay: reduceMotion ? 0 : i * 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full border border-primary-foreground/15 bg-primary-foreground/10 px-3 py-1.5 text-small"
                  >
                    <Icon className="size-3.5 text-accent" aria-hidden />
                    {chip.label}
                  </motion.span>
                );
              })}
            </AnimatePresence>
          </div>

          <div className="mt-5 flex items-center gap-2 border-t border-primary-foreground/10 pt-4 text-small text-primary-foreground/70">
            <span
              className="size-2 shrink-0 rounded-full bg-success"
              aria-hidden
            />
            Results are limited to verified listings only.
          </div>
        </div>
      </div>
    </section>
  );
}
