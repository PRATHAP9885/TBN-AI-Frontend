"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Quote } from "lucide-react";
import { TESTIMONIALS } from "@/content/testimonials";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Customer-story switcher (Stripe/Linear lineage), adapted to TBN.
 *
 * With only a handful of *real, consented* voices, a spinning "wall of 200"
 * would mean fabricating people — the one thing a trust platform must never
 * do. So instead we give each genuine voice editorial weight: one large
 * featured quote, the speakers as a selectable list, a calm crossfade on
 * switch. Honest social proof, presented like a flagship product.
 */
export function TestimonialsShowcase() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const current = TESTIMONIALS[active];

  function onKeyDown(event: React.KeyboardEvent) {
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      event.preventDefault();
      setActive((i) => (i + 1) % TESTIMONIALS.length);
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      event.preventDefault();
      setActive((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
    }
  }

  return (
    <div className="mt-12 grid gap-6 lg:grid-cols-[1.55fr_1fr] lg:gap-12">
      {/* Featured voice — leads on every breakpoint (it's the content) */}
      <div className="relative min-h-[19rem]">
        <Quote
          className="absolute -left-1 -top-2 size-14 text-accent/15"
          aria-hidden
        />
        <AnimatePresence mode="wait">
          <motion.figure
            key={current.id}
            role="tabpanel"
            id={`voice-panel-${current.id}`}
            aria-labelledby={`voice-tab-${current.id}`}
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -14 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="relative flex h-full flex-col"
          >
            <blockquote className="font-display text-[clamp(1.375rem,1.15rem+1vw,1.85rem)] font-medium leading-[1.4] tracking-[-0.01em] text-foreground">
              &ldquo;{current.quote}&rdquo;
            </blockquote>

            <p className="mt-7 inline-flex w-fit items-center gap-2 rounded-full bg-success-subtle px-3.5 py-1.5 text-small font-medium text-success-strong">
              <span className="size-1.5 rounded-full bg-success" aria-hidden />
              {current.outcome}
            </p>

            <figcaption className="mt-auto flex items-center gap-3 pt-8">
              <span
                className="grid size-12 shrink-0 place-items-center rounded-full bg-primary font-display text-lead font-semibold text-primary-foreground"
                aria-hidden
              >
                {current.name.charAt(0)}
              </span>
              <span className="flex flex-col">
                <span className="font-medium text-foreground">
                  {current.name}
                </span>
                <span className="text-small text-muted-foreground">
                  {current.role} · {current.city}
                </span>
              </span>
            </figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>

      {/* Voice selector */}
      <div
        role="tablist"
        aria-label="Choose a customer story"
        onKeyDown={onKeyDown}
        className="flex flex-col gap-3"
      >
        {TESTIMONIALS.map((t, i) => {
          const selected = i === active;
          return (
            <button
              key={t.id}
              role="tab"
              type="button"
              id={`voice-tab-${t.id}`}
              aria-selected={selected}
              aria-controls={`voice-panel-${t.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(i)}
              className={cn(
                "group relative flex cursor-pointer items-center gap-3.5 overflow-hidden rounded-2xl border p-4 text-left transition-all duration-300",
                "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                selected
                  ? "border-accent/40 bg-card shadow-card"
                  : "border-border bg-transparent hover:border-border hover:bg-card/60",
              )}
            >
              {/* Active spine — gold, animates in */}
              <span
                aria-hidden
                className={cn(
                  "absolute inset-y-3 left-0 w-0.5 rounded-full bg-accent transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  selected ? "scale-y-100" : "scale-y-0",
                )}
              />
              <span
                className={cn(
                  "grid size-11 shrink-0 place-items-center rounded-full font-semibold transition-colors",
                  selected
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-primary group-hover:bg-primary/10",
                )}
                aria-hidden
              >
                {t.name.charAt(0)}
              </span>
              <span className="flex min-w-0 flex-col">
                <span className="text-small font-semibold text-foreground">
                  {t.name}
                  <span className="font-normal text-muted-foreground">
                    {" "}
                    · {t.city}
                  </span>
                </span>
                <span className="truncate text-caption text-muted-foreground">
                  {t.outcome}
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
