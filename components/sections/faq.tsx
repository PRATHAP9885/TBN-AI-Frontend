import { FAQS } from "@/content/faqs";
import { SectionHeading } from "@/components/patterns/section-heading";
import { SectionReveal } from "@/components/motion/section-reveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

/**
 * Answers the exact fears that keep Indian buyers guarded — spam, fake prices,
 * vague verification, AI trust. Progressive disclosure via accordion (Bible §22).
 */
export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-heading" className="tbn-section">
      <div className="tbn-container grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <SectionReveal>
          <div className="lg:sticky lg:top-24">
            <SectionHeading
              titleId="faq-heading"
              eyebrow="Straight answers"
              title="The questions you're right to ask"
              description="No spin. If we want your trust, you deserve plain answers before you commit anything."
            />
          </div>
        </SectionReveal>

        <SectionReveal delay={0.08}>
          <Accordion
            type="single"
            collapsible
            defaultValue={FAQS[0].id}
            className="w-full"
          >
            {FAQS.map((faq) => (
              <AccordionItem key={faq.id} value={faq.id}>
                <AccordionTrigger className="text-base font-medium text-foreground">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </SectionReveal>
      </div>
    </section>
  );
}
