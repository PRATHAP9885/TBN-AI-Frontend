import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SiteHeader } from "@/components/sections/site-header";
import { SiteFooter } from "@/components/sections/site-footer";
import { VerificationQueue } from "@/components/agent/verification-queue";

export const metadata: Metadata = {
  title: "Verification queue",
};

export default function VerifyPage() {
  return (
    <>
      <SiteHeader variant="solid" />
      <main id="main-content" className="flex-1">
        <div className="tbn-container py-10">
          <Link
            href="/agent"
            className="inline-flex items-center gap-1.5 rounded-md text-small font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-4" aria-hidden />
            Agent dashboard
          </Link>
          <h1 className="mt-4 font-display text-h1 font-semibold text-foreground">
            Verification queue
          </h1>
          <p className="mt-3 max-w-2xl text-lead text-muted-foreground">
            Check each home and set exactly what was verified. This is what
            makes &ldquo;verified&rdquo; mean something on TBN.
          </p>
          <VerificationQueue />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
