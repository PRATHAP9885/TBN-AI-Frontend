import {
  FileSearch,
  MapPinned,
  MessagesSquare,
  ShieldAlert,
  TrendingUp,
  Wallet,
} from "lucide-react";
import { SectionHeading } from "@/components/patterns/section-heading";
import { SectionReveal } from "@/components/motion/section-reveal";
import { HoverLift } from "@/components/motion/hover-lift";

const FEATURES = [
  {
    icon: TrendingUp,
    title: "Honest Price Check",
    body: "See whether a home is fairly priced against real, comparable deals nearby — with the reasoning shown, never a black-box verdict.",
  },
  {
    icon: MapPinned,
    title: "Locality Intelligence",
    body: "Ask anything about a neighbourhood — commute, water, schools, growth — and get a plain-language answer with its sources attached.",
  },
  {
    icon: Wallet,
    title: "Affordability & Readiness",
    body: "Honest guidance on what you can truly afford, including the costs people forget — not a number designed to earn a commission.",
  },
  {
    icon: FileSearch,
    title: "Document Checklist Assistant",
    body: "Understand which papers to verify and what to ask before you commit. It guides your due diligence; it never replaces your lawyer.",
  },
  {
    icon: ShieldAlert,
    title: "Red-flag Radar",
    body: "The AI quietly surfaces things worth a second look — unusual pricing, missing details — so nothing important slips past you.",
  },
  {
    icon: MessagesSquare,
    title: "Ask Anything",
    body: "A calm assistant for the whole journey. When it isn't certain, it tells you — because false confidence is worse than an honest “I'm not sure.”",
  },
];

/**
 * AI as the invisible expert in the room, never the salesperson at the door
 * (Bible §11). Every capability reduces fear; the trust contract is made
 * visible — assists, cites sources, admits uncertainty.
 */
export function AiFeatures() {
  return (
    <section
      id="ai-features"
      aria-labelledby="ai-features-heading"
      className="tbn-section bg-secondary/40"
    >
      <div className="tbn-container">
        <SectionReveal>
          <SectionHeading
            titleId="ai-features-heading"
            eyebrow="Intelligence that serves you"
            title="AI that helps you decide — and never decides for you"
            description="Our AI works to reduce your risk, not to rush your decision. It assists, shows its sources, and is honest when it doesn't know."
            align="center"
            className="mx-auto items-center"
          />
        </SectionReveal>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <SectionReveal as="li" key={feature.title} delay={(i % 3) * 0.06}>
                <HoverLift className="h-full" lift={4}>
                  <div className="group relative flex h-full flex-col overflow-hidden rounded-xl border bg-card p-6 shadow-card transition-all duration-300 hover:border-accent/30 hover:shadow-pop">
                    <div className="flex items-start justify-between">
                      <span
                        className="grid size-11 place-items-center rounded-lg bg-primary/[0.06] text-primary ring-1 ring-border transition-colors duration-300 group-hover:ring-accent/40"
                        aria-hidden
                      >
                        <Icon className="size-5" />
                      </span>
                      {/* Editorial index — the section's signature. Tints gold on hover. */}
                      <span
                        className="font-display text-h2 font-semibold leading-none text-foreground/[0.07] tabular-nums transition-colors duration-300 group-hover:text-accent/30"
                        aria-hidden
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h3 className="mt-5 text-base font-semibold text-foreground">
                      {feature.title}
                    </h3>
                    <p className="mt-2 text-small text-muted-foreground">
                      {feature.body}
                    </p>
                  </div>
                </HoverLift>
              </SectionReveal>
            );
          })}
        </ul>

        <SectionReveal delay={0.1}>
          <div className="mx-auto mt-10 flex max-w-3xl flex-col items-center gap-2 rounded-2xl border border-dashed bg-card/60 px-6 py-5 text-center">
            <p className="text-small font-semibold uppercase tracking-wider text-accent-foreground/70">
              Our AI trust contract
            </p>
            <p className="text-muted-foreground">
              AI <span className="font-medium text-foreground">assists</span>{" "}
              your decision — it never makes it. It{" "}
              <span className="font-medium text-foreground">shows sources</span>,
              and it{" "}
              <span className="font-medium text-foreground">
                admits uncertainty
              </span>{" "}
              instead of pretending.
            </p>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
