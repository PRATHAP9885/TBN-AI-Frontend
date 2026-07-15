import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SiteHeader } from "@/components/sections/site-header";
import { SiteFooter } from "@/components/sections/site-footer";
import { EnquiryInbox } from "@/components/sell/enquiry-inbox";

export const metadata: Metadata = {
  title: "Enquiries",
};

export default async function EnquiriesPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <>
      <SiteHeader variant="solid" />
      <main id="main-content" className="flex-1">
        <div className="tbn-container py-10">
          <Link
            href="/sell"
            className="inline-flex items-center gap-1.5 rounded-md text-small font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-4" aria-hidden />
            Your listings
          </Link>
          <h1 className="mt-4 font-display text-h1 font-semibold text-foreground">
            Enquiry inbox
          </h1>
          <EnquiryInbox id={id} />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
