import type { Metadata } from "next";
import { SiteHeader } from "@/components/sections/site-header";
import { SiteFooter } from "@/components/sections/site-footer";
import { AdminOverview } from "@/components/admin/admin-overview";

export const metadata: Metadata = {
  title: "Admin overview",
  description:
    "Oversee the platform — listings, verification and leads across The Bharat Nivas.",
};

export default function AdminPage() {
  return (
    <>
      <SiteHeader variant="solid" />
      <main id="main-content" className="flex-1">
        <div className="tbn-container py-10">
          <p className="inline-flex items-center gap-2 text-caption font-semibold uppercase tracking-[0.14em] text-accent-foreground/70">
            <span className="h-px w-6 bg-accent" aria-hidden />
            Platform administration
          </p>
          <h1 className="mt-3 font-display text-h1 font-semibold text-foreground">
            Admin overview
          </h1>
          <p className="mt-3 max-w-2xl text-lead text-muted-foreground">
            The whole platform at a glance — what&rsquo;s listed, what&rsquo;s
            waiting on verification, and where every lead stands.
          </p>
          <AdminOverview />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
