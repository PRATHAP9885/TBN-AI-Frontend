"use client";

import { useRouter } from "next/navigation";
import { Check, Lock, Search } from "lucide-react";
import { CITIES } from "@/lib/search";
import { useProfile, type Profile } from "@/lib/profile-store";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const inputClass =
  "w-full rounded-lg border bg-card px-3 py-2 text-base text-foreground shadow-xs outline-none transition-colors hover:border-accent/40 focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/40";

const BUDGET_OPTIONS: { value: number; label: string }[] = [
  { value: 30_000, label: "₹30k /mo" },
  { value: 60_000, label: "₹60k /mo" },
  { value: 1_00_00_000, label: "₹1 Cr" },
  { value: 2_00_00_000, label: "₹2 Cr" },
  { value: 5_00_00_000, label: "₹5 Cr" },
];

export function ProfileForm() {
  const router = useRouter();
  const { profile, update } = useProfile();

  function browseMatching() {
    const p = new URLSearchParams();
    if (profile.defaultIntent) p.set("intent", profile.defaultIntent);
    if (profile.homeCity) p.set("city", profile.homeCity);
    if (profile.minBeds) p.set("beds", String(profile.minBeds));
    if (profile.maxBudget) p.set("maxPrice", String(profile.maxBudget));
    router.push(`/search?${p.toString()}`);
  }

  return (
    <div className="mt-8 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
      {/* Preferences */}
      <div className="flex flex-col gap-8">
        <section className="rounded-2xl border bg-card p-6 shadow-card">
          <h2 className="font-display text-h3 font-semibold text-foreground">
            About you
          </h2>
          <div className="mt-5">
            <label
              htmlFor="pref-name"
              className="text-small font-medium text-foreground"
            >
              Name{" "}
              <span className="font-normal text-muted-foreground">
                (optional)
              </span>
            </label>
            <input
              id="pref-name"
              type="text"
              value={profile.name}
              onChange={(e) => update({ name: e.target.value })}
              placeholder="What should we call you?"
              className={cn(inputClass, "mt-2")}
              autoComplete="given-name"
            />
          </div>
        </section>

        <section className="rounded-2xl border bg-card p-6 shadow-card">
          <h2 className="font-display text-h3 font-semibold text-foreground">
            Home preferences
          </h2>
          <p className="mt-1 text-small text-muted-foreground">
            We&rsquo;ll use these to jump you straight to matching verified
            homes.
          </p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="pref-intent"
                className="text-small font-medium text-foreground"
              >
                Looking to
              </label>
              <select
                id="pref-intent"
                value={profile.defaultIntent}
                onChange={(e) =>
                  update({
                    defaultIntent: e.target.value as Profile["defaultIntent"],
                  })
                }
                className={cn(inputClass, "mt-2 cursor-pointer")}
              >
                <option value="">Buy or rent</option>
                <option value="buy">Buy</option>
                <option value="rent">Rent</option>
              </select>
            </div>
            <div>
              <label
                htmlFor="pref-city"
                className="text-small font-medium text-foreground"
              >
                Preferred city
              </label>
              <select
                id="pref-city"
                value={profile.homeCity}
                onChange={(e) => update({ homeCity: e.target.value })}
                className={cn(inputClass, "mt-2 cursor-pointer")}
              >
                <option value="">Any city</option>
                {CITIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label
                htmlFor="pref-beds"
                className="text-small font-medium text-foreground"
              >
                Minimum bedrooms
              </label>
              <select
                id="pref-beds"
                value={profile.minBeds ?? ""}
                onChange={(e) =>
                  update({ minBeds: e.target.value ? Number(e.target.value) : null })
                }
                className={cn(inputClass, "mt-2 cursor-pointer")}
              >
                <option value="">Any</option>
                {[1, 2, 3, 4].map((b) => (
                  <option key={b} value={b}>
                    {b}+ BHK
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label
                htmlFor="pref-budget"
                className="text-small font-medium text-foreground"
              >
                Budget up to
              </label>
              <select
                id="pref-budget"
                value={profile.maxBudget ?? ""}
                onChange={(e) =>
                  update({
                    maxBudget: e.target.value ? Number(e.target.value) : null,
                  })
                }
                className={cn(inputClass, "mt-2 cursor-pointer")}
              >
                <option value="">Any budget</option>
                {BUDGET_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <Button className="mt-6" onClick={browseMatching}>
            <Search className="size-4" />
            Browse matching homes
          </Button>
        </section>
      </div>

      {/* Privacy + auto-save */}
      <aside className="flex flex-col gap-6">
        <div className="rounded-2xl border bg-card p-6 shadow-card">
          <h2 className="font-display text-h3 font-semibold text-foreground">
            Notifications
          </h2>
          <label className="mt-4 flex cursor-pointer items-start gap-3">
            <input
              type="checkbox"
              checked={profile.notifyMatches}
              onChange={(e) => update({ notifyMatches: e.target.checked })}
              className="mt-1 size-4 shrink-0 cursor-pointer accent-[var(--primary)]"
            />
            <span className="text-small text-muted-foreground">
              <span className="font-medium text-foreground">
                Highlight new matches
              </span>{" "}
              when I return. Saved on this device — we never send spam.
            </span>
          </label>
        </div>

        <div className="rounded-2xl border border-success/25 bg-success-subtle/50 p-6">
          <p className="inline-flex items-center gap-2 font-medium text-foreground">
            <Lock className="size-4 text-success" aria-hidden />
            Your data stays yours
          </p>
          <p className="mt-2 text-small text-muted-foreground">
            Everything here is stored privately on your device. No account, no
            number captured, nothing sold to brokers.
          </p>
        </div>

        <p className="inline-flex items-center gap-1.5 text-caption text-muted-foreground">
          <Check className="size-3.5 text-success" aria-hidden />
          Preferences save automatically.
        </p>
      </aside>
    </div>
  );
}
