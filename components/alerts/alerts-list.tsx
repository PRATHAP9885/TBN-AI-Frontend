"use client";

import Link from "next/link";
import { ArrowRight, BellRing, Search, Trash2 } from "lucide-react";
import { ALL_PROPERTIES } from "@/content/properties";
import { removeAlert, useAlerts } from "@/lib/alerts-store";
import { filterProperties, queryToFilters } from "@/lib/search";
import { Button } from "@/components/ui/button";

export function AlertsList() {
  const { alerts, hydrated } = useAlerts();

  if (!hydrated) {
    return (
      <div className="mt-8 flex flex-col gap-3">
        {Array.from({ length: 2 }).map((_, i) => (
          <div key={i} className="h-24 animate-pulse rounded-2xl bg-muted" />
        ))}
      </div>
    );
  }

  if (alerts.length === 0) {
    return (
      <div className="mx-auto mt-6 flex max-w-md flex-col items-center rounded-2xl border border-dashed bg-card/60 px-6 py-14 text-center">
        <span
          className="grid size-14 place-items-center rounded-2xl bg-secondary text-primary"
          aria-hidden
        >
          <BellRing className="size-7" />
        </span>
        <h2 className="mt-5 font-display text-h3 font-semibold text-foreground">
          No alerts yet
        </h2>
        <p className="mt-2 text-muted-foreground">
          Run a search you like, then tap{" "}
          <span className="font-medium text-foreground">
            &ldquo;Alert me for this search&rdquo;
          </span>{" "}
          — new verified matches will be waiting here when you return.
        </p>
        <Button asChild className="mt-6">
          <Link href="/search">
            <Search className="size-4" />
            Start a search
          </Link>
        </Button>
      </div>
    );
  }

  return (
    <>
      <p className="mt-6 text-small text-muted-foreground">
        Saved on this device. We don&rsquo;t send spam — check back to see new
        verified matches.
      </p>
      <ul className="mt-4 flex flex-col gap-3">
        {alerts.map((alert) => {
          const matches = filterProperties(
            ALL_PROPERTIES,
            queryToFilters(alert.query),
          ).length;
          return (
            <li
              key={alert.id}
              className="flex flex-col gap-4 rounded-2xl border bg-card p-5 shadow-card sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-start gap-3">
                <span
                  className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent"
                  aria-hidden
                >
                  <BellRing className="size-5" />
                </span>
                <div>
                  <p className="font-medium text-foreground">{alert.label}</p>
                  <p className="mt-0.5 text-small text-muted-foreground">
                    <span className="font-semibold text-success-strong">
                      {matches}
                    </span>{" "}
                    verified {matches === 1 ? "home matches" : "homes match"}{" "}
                    right now
                  </p>
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <Button asChild variant="outline" size="sm">
                  <Link href={`/search?${alert.query}`}>
                    View matches
                    <ArrowRight className="size-4" />
                  </Link>
                </Button>
                <button
                  type="button"
                  onClick={() => removeAlert(alert.id)}
                  aria-label={`Delete alert: ${alert.label}`}
                  className="grid size-9 cursor-pointer place-items-center rounded-lg border text-muted-foreground transition-colors hover:border-destructive/40 hover:text-destructive focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  <Trash2 className="size-4" aria-hidden />
                </button>
              </div>
            </li>
          );
        })}
      </ul>
    </>
  );
}
