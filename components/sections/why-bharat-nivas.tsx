import { HandHeart, ScanSearch, Users } from "lucide-react";
import { SectionHeading } from "@/components/patterns/section-heading";
import { SectionReveal } from "@/components/motion/section-reveal";
import { HoverLift } from "@/components/motion/hover-lift";
import { SpotlightCard } from "@/components/patterns/spotlight-card";

const PILLARS = [
  {
    icon: HandHeart,
    title: "We're on your side — not the broker's",
    body: "Your details are never auctioned to a network of agents. Any paid placement is clearly labelled. You browse and compare in peace, and you decide who to talk to and when.",
  },
  {
    icon: ScanSearch,
    title: "The whole truth about every home",
    body: "Real, all-in prices instead of bait figures. Honest listing details. Where our team has confirmed a price, it's marked — so what you compare is what's actually true.",
  },
  {
    icon: Users,
    title: "Human checks, AI guardrails",
    body: "Trained specialists verify homes on the ground. Our AI works quietly behind them — flagging odd pricing and surfacing what you should ask about. People earn the trust; AI protects it.",
  },
];

/**
 * The trust mechanism, explained (Bible §10). Moves the visitor from "this
 * feels different" to "they're actually protecting me." Rebuilt to flagship
 * standard with pointer-spotlight cards and animated gradient borders.
 */
export function WhyBharatNivas() {
  return (
    <section
      id="why"
      aria-labelledby="why-heading"
      className="relative overflow-hidden tbn-section"
    >
      {/* Layered ambient backdrop — depth without noise */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(80%_60%_at_50%_-5%,rgba(200,164,93,0.08),transparent_55%),radial-gradient(70%_50%_at_90%_100%,rgba(11,31,58,0.05),transparent_60%)]"
      />

      <div className="tbn-container">
        <SectionReveal>
          <SectionHeading
            titleId="why-heading"
            eyebrow="Why The Bharat Nivas"
            title="Built to remove the fear from buying a home"
            description="Indian real estate runs on distrust — fake listings, hidden costs, endless broker calls. We're structurally built to be the opposite."
            align="center"
            className="mx-auto items-center"
          />
        </SectionReveal>

        <ul className="mt-14 grid gap-6 md:grid-cols-3">
          {PILLARS.map((pillar, i) => {
            const Icon = pillar.icon;
            return (
              <SectionReveal as="li" key={pillar.title} delay={i * 0.08}>
                <HoverLift className="h-full">
                  <SpotlightCard className="h-full">
                    <div className="flex h-full flex-col p-7">
                      <span
                        className="grid size-12 place-items-center rounded-xl bg-gradient-to-br from-primary to-[#1b3a63] text-accent shadow-[0_8px_20px_-8px_rgba(11,31,58,0.55)] ring-1 ring-white/10"
                        aria-hidden
                      >
                        <Icon className="size-6" />
                      </span>
                      <h3 className="mt-6 font-display text-h3 font-semibold text-foreground">
                        {pillar.title}
                      </h3>
                      <p className="mt-3 text-muted-foreground">{pillar.body}</p>
                    </div>
                  </SpotlightCard>
                </HoverLift>
              </SectionReveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
