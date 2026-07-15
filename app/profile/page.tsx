import type { Metadata } from "next";
import { SiteHeader } from "@/components/sections/site-header";
import { SiteFooter } from "@/components/sections/site-footer";
import { ProfileForm } from "@/components/profile/profile-form";

export const metadata: Metadata = {
  title: "Profile & preferences",
  description:
    "Set your home preferences — stored privately on your device, never shared.",
};

export default function ProfilePage() {
  return (
    <>
      <SiteHeader variant="solid" />
      <main id="main-content" className="flex-1">
        <div className="tbn-container py-10">
          <p className="inline-flex items-center gap-2 text-caption font-semibold uppercase tracking-[0.14em] text-accent-foreground/70">
            <span className="h-px w-6 bg-accent" aria-hidden />
            Make it yours
          </p>
          <h1 className="mt-3 font-display text-h1 font-semibold text-foreground">
            Profile &amp; preferences
          </h1>
          <p className="mt-3 max-w-2xl text-lead text-muted-foreground">
            Tell us what you&rsquo;re looking for and we&rsquo;ll take you
            straight to it — all kept privately on your device.
          </p>
          <ProfileForm />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
