import { SectionHeading } from "@/components/patterns/section-heading";
import { SectionReveal } from "@/components/motion/section-reveal";
import { TestimonialsShowcase } from "./testimonials-showcase";

/**
 * Specific, relatable outcomes beat generic five-star praise (Bible §13).
 * Rendered as an editorial customer-story switcher (see <TestimonialsShowcase>)
 * so each genuine voice carries weight, rather than a flat wall of cards.
 */
export function Testimonials() {
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="tbn-section"
    >
      <div className="tbn-container">
        <SectionReveal>
          <SectionHeading
            titleId="testimonials-heading"
            eyebrow="Real outcomes"
            title="People who stopped dreading the search"
            description="Not star ratings — specific outcomes from buyers and renters who felt the difference."
          />
        </SectionReveal>

        <SectionReveal delay={0.08}>
          <TestimonialsShowcase />
        </SectionReveal>
      </div>
    </section>
  );
}
