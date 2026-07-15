import type { Metadata } from "next";
import { SiteHeader } from "@/components/sections/site-header";
import { SiteFooter } from "@/components/sections/site-footer";
import { AgentDashboard } from "@/components/agent/agent-dashboard";

export const metadata: Metadata = {
  title: "Agent dashboard",
  description:
    "Verify listings and manage leads — the human work that makes the badge mean something.",
};

export default function AgentPage() {
  return (
    <>
      <SiteHeader variant="solid" />
      <main id="main-content" className="flex-1">
        <div className="tbn-container py-10">
          <p className="inline-flex items-center gap-2 text-caption font-semibold uppercase tracking-[0.14em] text-accent-foreground/70">
            <span className="h-px w-6 bg-accent" aria-hidden />
            Agent workspace
          </p>
          <h1 className="mt-3 font-display text-h1 font-semibold text-foreground">
            Agent dashboard
          </h1>
          <p className="mt-3 max-w-2xl text-lead text-muted-foreground">
            The human checks behind the trust badge — verify real listings and
            look after the buyers who reached out.
          </p>
          <AgentDashboard />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
