"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { Check, Lock, ScanLine, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * The commitments band, re-imagined as a self-demonstrating bento.
 *
 * Each tile doesn't just *state* a trust promise beside an icon — it briefly
 * *proves* it: verification coverage fills to 100%, a real phone number
 * redacts, a bait price is struck through so the honest one remains. Every
 * micro-proof plays ONCE on scroll-in and then settles — deliberately unlike
 * the looping SaaS bentos it's inspired by. A calm trust band shouldn't
 * fidget forever, and one-shot motion is kinder to low-end Bharat devices.
 *
 * No fabricated numbers: the values are structural truths ("100%", "Zero"),
 * so we animate *completeness*, never a vanity counter ticking up.
 */
export function CommitmentBento() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDListElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const on = reduce ? true : inView;

  return (
    <dl
      ref={ref}
      className="mt-12 grid grid-cols-1 gap-4 md:auto-rows-[13rem] md:grid-cols-6"
    >
      {/* 1 — Verification coverage (the anchor). Tall, left. */}
      <Tile
        reduce={reduce}
        index={0}
        className="md:col-span-2 md:row-span-2 md:col-start-1 md:row-start-1"
      >
        {/* Gold key light for depth — this is the emotional anchor tile */}
        <div
          aria-hidden
          className="pointer-events-none absolute -right-10 -top-10 size-40 rounded-full bg-[radial-gradient(circle,rgba(200,164,93,0.22),transparent_70%)] blur-xl"
        />
        <TileLabel>Verification coverage</TileLabel>
        <div className="mt-auto">
          <div className="flex items-end gap-2">
            <span className="font-display text-[clamp(3rem,3rem+1vw,4.25rem)] font-semibold leading-none text-white">
              100%
            </span>
            <motion.span
              className="mb-1 inline-flex items-center justify-center rounded-full bg-success/15 p-1 text-success"
              initial={reduce ? false : { scale: 0, opacity: 0 }}
              animate={on ? { scale: 1, opacity: 1 } : undefined}
              transition={{ delay: 1, duration: 0.4, ease: EASE }}
            >
              <ShieldCheck className="size-4" aria-hidden />
            </motion.span>
          </div>
          {/* The rail fills to *full* — proving coverage, not counting a stat */}
          <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-accent to-success"
              initial={reduce ? false : { width: 0 }}
              animate={on ? { width: "100%" } : undefined}
              transition={{ delay: 0.2, duration: 1.1, ease: EASE }}
            />
          </div>
          <dt className="sr-only">Listings verified before they go live</dt>
          <dd className="mt-4 text-small text-primary-foreground/75">
            of listings verified before they go live
          </dd>
        </div>
      </Tile>

      {/* 2 — Number privacy. Wide banner, top-right. */}
      <Tile
        reduce={reduce}
        index={1}
        className="md:col-span-4 md:col-start-3 md:row-start-1"
      >
        <div className="flex h-full flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div className="max-w-[16rem]">
            <TileLabel>Your contact stays yours</TileLabel>
            <p className="mt-3 font-display text-h1 font-semibold leading-none text-white">
              Zero
            </p>
            <dt className="sr-only">Phone numbers ever sold to brokers</dt>
            <dd className="mt-2 text-small text-primary-foreground/75">
              phone numbers ever sold to brokers
            </dd>
          </div>
          {/* A real number redacts in place — the promise, demonstrated */}
          <div className="inline-flex items-center gap-2.5 self-start rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 font-mono text-base tracking-wide text-white/85 sm:self-center">
            <Lock className="size-4 shrink-0 text-success" aria-hidden />
            <span aria-label="Your phone number, kept private">
              +91&nbsp;987
              <span className="relative inline-block align-baseline">
                <span
                  className="transition-opacity duration-500 ease-out"
                  style={{ opacity: on ? 0 : 1 }}
                >
                  65&nbsp;43210
                </span>
                <span
                  aria-hidden
                  className="absolute inset-0 text-white/45 transition-opacity duration-500 ease-out"
                  style={{ opacity: on ? 1 : 0 }}
                >
                  ••&nbsp;•••••
                </span>
              </span>
            </span>
          </div>
        </div>
      </Tile>

      {/* 3 — Human + AI review. Bottom, center. */}
      <Tile
        reduce={reduce}
        index={2}
        className="md:col-span-2 md:col-start-3 md:row-start-2"
      >
        <TileLabel>Human, backed by AI</TileLabel>
        {/* A scan sweeps the listing once, then it's cleared */}
        <div className="relative mt-4 h-9 w-full overflow-hidden rounded-lg border border-white/10 bg-white/[0.03]">
          <div className="absolute inset-0 flex items-center gap-1.5 px-3">
            {[40, 64, 28].map((w) => (
              <span
                key={w}
                className="h-1.5 rounded-full bg-white/15"
                style={{ width: w }}
              />
            ))}
          </div>
          <motion.div
            aria-hidden
            className="absolute inset-y-0 w-16 bg-[linear-gradient(90deg,transparent,rgba(200,164,93,0.35),transparent)]"
            initial={reduce ? false : { x: "-4rem" }}
            animate={on ? { x: "22rem" } : undefined}
            transition={{ delay: 0.3, duration: 1, ease: "easeInOut" }}
          />
          <motion.span
            className="absolute right-2 top-1/2 inline-flex -translate-y-1/2 items-center justify-center rounded-full bg-success/20 p-0.5 text-success"
            initial={reduce ? false : { scale: 0, opacity: 0 }}
            animate={on ? { scale: 1, opacity: 1 } : undefined}
            transition={{ delay: 1.1, duration: 0.35, ease: EASE }}
          >
            <Check className="size-3.5" aria-hidden />
          </motion.span>
        </div>
        <div className="mt-auto pt-4">
          <p className="inline-flex items-center gap-1.5 font-display text-h2 font-semibold leading-none text-white">
            <ScanLine className="size-5 text-accent" aria-hidden />
            Every
          </p>
          <dt className="sr-only">Listing checked by a human, backed by AI</dt>
          <dd className="mt-2 text-small text-primary-foreground/75">
            listing checked by a person, then AI
          </dd>
        </div>
      </Tile>

      {/* 4 — Honest pricing. Bottom, right. */}
      <Tile
        reduce={reduce}
        index={3}
        className="md:col-span-2 md:col-start-5 md:row-start-2"
      >
        <TileLabel>All-in, never bait</TileLabel>
        <div className="mt-4 flex items-baseline gap-2.5 font-mono">
          {/* The bait price dies; the real, all-in price is what remains */}
          <span className="relative text-small text-white/40">
            ₹1.20&nbsp;Cr
            <motion.span
              aria-hidden
              className="absolute left-0 top-1/2 h-px w-full origin-left bg-destructive/80"
              initial={reduce ? false : { scaleX: 0 }}
              animate={on ? { scaleX: 1 } : undefined}
              transition={{ delay: 0.5, duration: 0.5, ease: EASE }}
            />
          </span>
          <motion.span
            className="text-lead font-semibold tracking-tight text-white"
            initial={reduce ? false : { opacity: 0.4 }}
            animate={on ? { opacity: 1 } : undefined}
            transition={{ delay: 0.9, duration: 0.4 }}
          >
            ₹1.42&nbsp;Cr
          </motion.span>
        </div>
        <div className="mt-auto pt-4">
          <p className="font-display text-h2 font-semibold leading-none text-white">
            Real
          </p>
          <dt className="sr-only">All-in prices, never bait figures</dt>
          <dd className="mt-2 text-small text-primary-foreground/75">
            all-in prices — never a bait figure
          </dd>
        </div>
      </Tile>
    </dl>
  );
}

/** Shared glass tile: entrance reveal + tactile hover, reduced-motion safe. */
function Tile({
  className,
  index,
  reduce,
  children,
}: {
  className?: string;
  index: number;
  reduce: boolean | null;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.055] p-6 backdrop-blur-sm transition-colors duration-300 hover:border-white/20",
        className,
      )}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: EASE }}
      whileHover={reduce ? undefined : { y: -4 }}
    >
      {/* Hover sheen — a whisper of light, not a spotlight */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.06] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      <div className="relative flex h-full flex-col">{children}</div>
    </motion.div>
  );
}

function TileLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="text-caption font-medium uppercase tracking-[0.12em] text-primary-foreground/55">
      {children}
    </span>
  );
}
