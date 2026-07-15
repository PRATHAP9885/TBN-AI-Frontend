import { ArrowRight, Building2, Home, KeyRound } from "lucide-react";
import { SectionReveal } from "@/components/motion/section-reveal";
import { HoverLift } from "@/components/motion/hover-lift";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const PATHS = [
  {
    icon: Home,
    kicker: "For buyers",
    title: "Buy a home you can trust",
    body: "Search verified homes with real prices. Take your time, save favourites, and bring your family along — no pressure, no spam.",
    cta: "Start searching",
    href: "/search?intent=buy",
    featured: true,
  },
  {
    icon: KeyRound,
    kicker: "For renters",
    title: "Rent without the runaround",
    body: "Real listings from verified owners. See what's genuinely available and reach out on your terms — never handed to a dozen brokers.",
    cta: "Find rentals",
    href: "/search?intent=rent",
    featured: false,
  },
  {
    icon: Building2,
    kicker: "For owners & agents",
    title: "List and reach serious people",
    body: "Get in front of intent-led, verified buyers and renters — not time-wasters. Verification protects you as much as them.",
    cta: "List your property",
    href: "/sell/new",
    featured: false,
  },
];

/**
 * Buyer-first, but with honest, subordinate entry points for renters and the
 * supply side (Bible §14/§15). The "list" path seeds inventory and future
 * revenue without shouting over the buyer.
 */
export function TransactCta() {
  return (
    <section
      id="transact"
      aria-labelledby="transact-heading"
      className="tbn-section"
    >
      <div className="tbn-container">
        <SectionReveal>
          <p className="inline-flex items-center gap-2 text-caption font-semibold uppercase tracking-[0.14em] text-accent-foreground/70">
            <span className="h-px w-6 bg-accent" aria-hidden />
            Three ways in
          </p>
          <h2
            id="transact-heading"
            className="mt-3 max-w-2xl font-display text-h2 font-semibold text-foreground"
          >
            Whichever side you&rsquo;re on, start with trust.
          </h2>
        </SectionReveal>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {PATHS.map((path, i) => {
            const Icon = path.icon;
            return (
              <SectionReveal key={path.title} delay={i * 0.07}>
                <HoverLift className="h-full">
                  <div
                    className={cn(
                      "group relative flex h-full flex-col overflow-hidden rounded-2xl border p-7 shadow-card transition-all duration-300",
                      path.featured
                        ? "border-accent/25 bg-primary text-primary-foreground hover:border-accent/50 hover:shadow-pop"
                        : "bg-card hover:border-accent/30 hover:shadow-pop",
                    )}
                  >
                    {/* Featured path gets a soft gold key light on hover */}
                    {path.featured ? (
                      <div
                        aria-hidden
                        className="pointer-events-none absolute -right-12 -top-12 size-44 rounded-full bg-[radial-gradient(circle,rgba(200,164,93,0.20),transparent_70%)] opacity-70 blur-xl transition-opacity duration-300 group-hover:opacity-100"
                      />
                    ) : null}
                    <span
                      className={cn(
                        "relative grid size-12 place-items-center rounded-xl transition-colors",
                        path.featured
                          ? "bg-primary-foreground/10 text-accent"
                          : "bg-secondary text-primary group-hover:bg-primary/10",
                      )}
                      aria-hidden
                    >
                      <Icon className="size-6" />
                    </span>
                    <p
                      className={cn(
                        "relative mt-5 text-caption font-semibold uppercase tracking-wider",
                        path.featured ? "text-accent" : "text-muted-foreground",
                      )}
                    >
                      {path.kicker}
                    </p>
                    <h3
                      className={cn(
                        "relative mt-1.5 font-display text-h3 font-semibold",
                        path.featured
                          ? "text-primary-foreground"
                          : "text-foreground",
                      )}
                    >
                      {path.title}
                    </h3>
                    <p
                      className={cn(
                        "relative mt-3 flex-1",
                        path.featured
                          ? "text-primary-foreground/80"
                          : "text-muted-foreground",
                      )}
                    >
                      {path.body}
                    </p>
                    <Button
                      asChild
                      variant={path.featured ? "secondary" : "outline"}
                      className="relative mt-6 w-full"
                    >
                      <a href={path.href}>
                        {path.cta}
                        <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                      </a>
                    </Button>
                  </div>
                </HoverLift>
              </SectionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
