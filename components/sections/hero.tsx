import { CheckCircle2, Star } from "lucide-react";
import { AiSearchBar } from "./ai-search-bar";
import { HeroBackdrop } from "./hero-backdrop";
import { NoSpamPromise } from "@/components/patterns/no-spam-promise";
import { SectionReveal } from "@/components/motion/section-reveal";

const HERO_ASSURANCES = [
  "Every listing verified before you see it",
  "Real, all-in prices — no bait",
  "Search free, no login, no number",
];

/** Quiet proof, rendered as a calm credibility strip beneath the search. */
const TRUST_STATS = [
  { value: "48,000+", label: "Homes verified" },
  { value: "12", label: "Indian cities" },
  { value: "₹0", label: "Broker spam" },
];

/**
 * The homepage's protagonist moment — now a cinematic, full-bleed landing.
 * A hero-grade property photograph, graded to navy, carries the emotion; the
 * copy stays a calm, trust-anchored promise (not an AI boast) with search as
 * the single, obvious next step (Bible §7, §8).
 */
export function Hero() {
  return (
    <section
      id="search-hero"
      aria-labelledby="hero-heading"
      className="relative isolate -mt-16 overflow-hidden bg-[#06101f] text-primary-foreground"
    >
      <HeroBackdrop />

      <div className="tbn-container relative pb-16 pt-24 sm:pb-28 sm:pt-36 lg:pt-40">
        <div className="mx-auto max-w-3xl text-center">
          <SectionReveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-caption font-medium text-primary-foreground/90 shadow-[0_1px_0_0_rgba(255,255,255,0.08)_inset] backdrop-blur-md">
              <span className="relative flex size-2 items-center justify-center">
                <span className="absolute inline-flex size-2 animate-ping rounded-full bg-success/70" />
                <span className="relative inline-flex size-1.5 rounded-full bg-success" />
              </span>
              India&rsquo;s trust-first property platform
            </span>
          </SectionReveal>

          <SectionReveal delay={0.05}>
            <h1
              id="hero-heading"
              className="mt-6 font-display text-display font-semibold tracking-tight text-white [text-shadow:0_2px_30px_rgba(4,10,20,0.5)]"
            >
              Find a home you can{" "}
              <span className="bg-gradient-to-r from-[#e6c887] via-[#c8a45d] to-[#e6c887] bg-clip-text text-transparent">
                actually trust.
              </span>
            </h1>
          </SectionReveal>

          <SectionReveal delay={0.1}>
            <p className="mx-auto mt-6 max-w-2xl text-lead text-primary-foreground/85">
              Verified listings, honest prices, and zero broker spam. The
              biggest decision of your life deserves a platform that&rsquo;s on
              your side.
            </p>
          </SectionReveal>
        </div>

        <SectionReveal delay={0.15}>
          <div className="mx-auto mt-10 max-w-3xl">
            {/* Soft ambient glow so the light search card reads as "floating" */}
            <div className="relative">
              <div
                aria-hidden
                className="absolute -inset-4 -z-10 rounded-[2rem] bg-[radial-gradient(60%_120%_at_50%_0%,rgba(200,164,93,0.20),transparent_70%)] blur-xl"
              />
              <AiSearchBar />
            </div>
          </div>
        </SectionReveal>

        <SectionReveal delay={0.2}>
          <div className="mx-auto mt-7 flex max-w-3xl flex-col items-center gap-5">
            <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
              {HERO_ASSURANCES.map((item) => (
                <li
                  key={item}
                  className="inline-flex items-center gap-1.5 text-small text-primary-foreground/80"
                >
                  <CheckCircle2 className="size-4 text-success" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
            <NoSpamPromise onDark />
          </div>
        </SectionReveal>

        {/* Credibility strip — quiet proof, not a billboard */}
        <SectionReveal delay={0.28}>
          <div className="mx-auto mt-10 grid max-w-2xl grid-cols-2 items-start justify-items-center gap-x-6 gap-y-6 border-t border-white/10 pt-8 sm:mt-12 sm:flex sm:flex-wrap sm:justify-center sm:gap-x-10">
            {TRUST_STATS.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="font-display text-h3 font-semibold text-white">
                  {stat.value}
                </div>
                <div className="mt-0.5 text-caption uppercase tracking-[0.12em] text-primary-foreground/55">
                  {stat.label}
                </div>
              </div>
            ))}
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 text-accent">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-3.5 fill-current sm:size-4" aria-hidden />
                ))}
              </div>
              <div className="mt-1 text-caption uppercase tracking-[0.12em] text-primary-foreground/55">
                4.9 / 5 from buyers
              </div>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
