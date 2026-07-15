"use client";

import { useProfile } from "@/lib/profile-store";

/** Personalises the dashboard greeting with the on-device profile name. */
export function DashboardHeading() {
  const { profile } = useProfile();
  return (
    <h1 className="mt-3 font-display text-h1 font-semibold text-foreground">
      Welcome back{profile.name ? `, ${profile.name}` : ""}
    </h1>
  );
}
