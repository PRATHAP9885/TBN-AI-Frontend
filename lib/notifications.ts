import { ALL_PROPERTIES } from "@/content/properties";
import type { PropertyAlert } from "@/lib/alerts-store";
import { filterProperties, queryToFilters } from "@/lib/search";

export type NotificationIcon = "alert" | "compare" | "search";

export interface AppNotification {
  id: string;
  icon: NotificationIcon;
  title: string;
  body: string;
  href: string;
}

/**
 * Notifications are *derived* from the user's own on-device state — never fake
 * external pushes. Each one is an honest, actionable prompt: a live match count
 * for a saved alert, a nudge to compare a shortlist, or to set up an alert.
 */
export function deriveNotifications(
  alerts: PropertyAlert[],
  savedCount: number,
): AppNotification[] {
  const out: AppNotification[] = [];

  for (const alert of alerts) {
    const matches = filterProperties(
      ALL_PROPERTIES,
      queryToFilters(alert.query),
    ).length;
    if (matches > 0) {
      out.push({
        id: `alert-${alert.id}`,
        icon: "alert",
        title: `${matches} verified ${matches === 1 ? "home matches" : "homes match"} your alert`,
        body: alert.label,
        href: `/search?${alert.query}`,
      });
    }
  }

  if (savedCount >= 2) {
    out.push({
      id: "compare-shortlist",
      icon: "compare",
      title: "Compare your shortlist",
      body: `You've saved ${savedCount} homes — see them side by side.`,
      href: "/compare",
    });
  }

  if (savedCount >= 1 && alerts.length === 0) {
    out.push({
      id: "setup-alert",
      icon: "search",
      title: "Never miss a match",
      body: "Turn a search you like into an alert to track new verified homes.",
      href: "/search",
    });
  }

  return out;
}
