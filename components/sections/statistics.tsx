import { SectionReveal } from "@/components/motion/section-reveal";
import { CommitmentBento } from "./commitment-bento";

/**
 * Deliberately NOT vanity metrics. Fabricated numbers ("50,000 happy users")
 * would violate TBN's core trust promise and the founder's no-fake-data rule.
 * Instead we state structural commitments that are true by design — a stronger,
 * defensible trust signal (Bible §13, §33). Each commitment is rendered as a
 * self-demonstrating bento tile (see <CommitmentBento>) that briefly *proves*
 * its promise rather than merely asserting it.
 */
export function Statistics() {
  return (
    <section
      aria-labelledby="standards-heading"
      className="tbn-section bg-primary text-primary-foreground"
    >
      <div className="tbn-container">
        <SectionReveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 text-caption font-semibold uppercase tracking-[0.14em] text-accent">
              <span className="h-px w-6 bg-accent" aria-hidden />
              Standards we hold ourselves to
            </span>
            <h2
              id="standards-heading"
              className="mt-3 font-display text-h2 font-semibold"
            >
              Promises we&rsquo;ve built into the product
            </h2>
            <p className="mt-4 text-lead text-primary-foreground/75">
              We&rsquo;d rather show you the standards we can never quietly break
              than a vanity number you have to take on faith.
            </p>
          </div>
        </SectionReveal>

        <CommitmentBento />
      </div>
    </section>
  );
}
