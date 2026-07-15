import type { Metadata } from "next";
import { SiteHeader } from "@/components/sections/site-header";
import { SiteFooter } from "@/components/sections/site-footer";
import { ListingPreview } from "@/components/sell/listing-preview";

export const metadata: Metadata = {
  title: "Listing",
};

export default async function ListingPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <>
      <SiteHeader variant="solid" />
      <main id="main-content" className="flex-1">
        <div className="tbn-container py-6">
          <ListingPreview id={id} />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
