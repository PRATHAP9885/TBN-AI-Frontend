import { SiteHeader } from "@/components/sections/site-header";
import { Hero } from "@/components/sections/hero";
import { AiPropertySearch } from "@/components/sections/ai-property-search";
import { TrustIndicators } from "@/components/sections/trust-indicators";
import { FeaturedProperties } from "@/components/sections/featured-properties";
import { WhyBharatNivas } from "@/components/sections/why-bharat-nivas";
import { AiFeatures } from "@/components/sections/ai-features";
import { TransactCta } from "@/components/sections/transact-cta";
import { Testimonials } from "@/components/sections/testimonials";
import { Statistics } from "@/components/sections/statistics";
import { Faq } from "@/components/sections/faq";
import { SiteFooter } from "@/components/sections/site-footer";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" className="flex-1">
        <Hero />
        <AiPropertySearch />
        <TrustIndicators />
        <FeaturedProperties />
        <WhyBharatNivas />
        <AiFeatures />
        <TransactCta />
        <Testimonials />
        <Statistics />
        <Faq />
      </main>
      <SiteFooter />
    </>
  );
}
