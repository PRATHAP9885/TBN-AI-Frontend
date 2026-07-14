import { BadgeCheck, FileCheck, Home, ShieldCheck } from "lucide-react";
import type { VerificationLevel } from "@/lib/types";
import { VERIFICATION_META } from "@/lib/format";
import { VerificationBadge } from "@/components/patterns/verification-badge";
import { SectionHeading } from "@/components/patterns/section-heading";
import { SectionReveal } from "@/components/motion/section-reveal";

const ICONS: Record<VerificationLevel, typeof ShieldCheck> = {
  "physically-verified": ShieldCheck,
  "documents-checked": FileCheck,
  "rera-matched": BadgeCheck,
  "owner-listed": Home,
};

/** Physically-verified is genuinely the most rigorous tier — a person stood
 *  inside the home. The others are real but lesser assurances, so the layout
 *  makes that hierarchy honest instead of flattening all four into equals. */
const FEATURED: VerificationLevel = "physically-verified";
const SUPPORTING: VerificationLevel[] = [
  "documents-checked",
  "rera-matched",
  "owner-listed",
];

/**
 * Placed high on purpose (Bible §10): disarm category skepticism before asking
 * for attention. The differentiator isn't a "verified" badge — it's telling
 * users EXACTLY what was verified, in plain language, and showing the very
 * badge they'll meet on a listing so this promise ties to the real product.
 */
export function TrustIndicators() {
  const featuredMeta = VERIFICATION_META[FEATURED];
  const FeaturedIcon = ICONS[FEATURED];

  return (
    <section id="trust" aria-labelledby="trust-heading" className="tbn-section">
      <div className="tbn-container">
        <SectionReveal>
          <SectionHeading
            titleId="trust-heading"
            eyebrow="Trust, not marketing"
            title="“Verified” means verified. Here's exactly what we check."
            description="Other platforms slap a vague badge on everything. We tell you precisely how each home was checked — and show you the exact label you'll see — so you always know what you're trusting."
            align="center"
            className="mx-auto items-center"
          />
        </SectionReveal>

        {/* Featured tier — the gold standard, given real visual weight */}
        <SectionReveal delay={0.05}>
          <div className="relative mt-12 overflow-hidden rounded-2xl border border-accent/30 bg-primary p-7 text-primary-foreground shadow-card sm:p-9">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-16 -top-16 size-64 rounded-full bg-[radial-gradient(circle,rgba(200,164,93,0.22),transparent_70%)] blur-xl"
            />
            <div className="relative grid gap-7 md:grid-cols-[auto_1fr_auto] md:items-center md:gap-9">
              <span
                className="grid size-16 shrink-0 place-items-center rounded-2xl bg-primary-foreground/[0.08] text-accent ring-1 ring-accent/25"
                aria-hidden
              >
                <FeaturedIcon className="size-8" />
              </span>

              <div>
                <p className="inline-flex items-center gap-2 text-caption font-semibold uppercase tracking-[0.14em] text-accent">
                  <span className="h-px w-6 bg-accent" aria-hidden />
                  Our highest standard
                </p>
                <h3 className="mt-2 font-display text-h2 font-semibold text-primary-foreground">
                  {featuredMeta.label}
                </h3>
                <p className="mt-2 max-w-xl text-primary-foreground/80">
                  {featuredMeta.meaning}
                </p>
              </div>

              <div className="flex flex-col gap-2 border-t border-primary-foreground/10 pt-5 md:border-l md:border-t-0 md:pl-9 md:pt-0">
                <span className="text-caption font-medium uppercase tracking-wider text-primary-foreground/55">
                  On a listing, you&rsquo;ll see
                </span>
                <VerificationBadge level={FEATURED} />
              </div>
            </div>
          </div>
        </SectionReveal>

        {/* Supporting tiers — real, but lesser, assurances */}
        <ul className="mt-4 grid gap-4 sm:grid-cols-3">
          {SUPPORTING.map((level, i) => {
            const meta = VERIFICATION_META[level];
            const Icon = ICONS[level];
            return (
              <SectionReveal as="li" key={level} delay={0.1 + i * 0.06}>
                <div className="group relative flex h-full flex-col overflow-hidden rounded-xl border bg-card p-5 shadow-card transition-all duration-300 hover:border-accent/30 hover:shadow-pop">
                  {/* Hover accent — draws across the top */}
                  <span
                    aria-hidden
                    className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-accent transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
                  />
                  <span
                    className="grid size-11 place-items-center rounded-lg bg-success-subtle"
                    aria-hidden
                  >
                    <Icon className="size-5 text-success" />
                  </span>
                  <h3 className="mt-4 text-base font-semibold text-foreground">
                    {meta.label}
                  </h3>
                  <p className="mt-2 flex-1 text-small text-muted-foreground">
                    {meta.meaning}
                  </p>
                  <div className="mt-4 border-t pt-4">
                    <VerificationBadge level={level} size="sm" />
                  </div>
                </div>
              </SectionReveal>
            );
          })}
        </ul>

        <SectionReveal delay={0.1}>
          <p className="mx-auto mt-8 max-w-2xl text-center text-small text-muted-foreground">
            Any promoted listing is always labelled as promoted. We stay on the
            buyer&rsquo;s side — neutrality is not negotiable.
          </p>
        </SectionReveal>
      </div>
    </section>
  );
}
