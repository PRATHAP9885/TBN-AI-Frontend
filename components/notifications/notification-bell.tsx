"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { Bell, BellRing, GitCompareArrows, Search } from "lucide-react";
import { useSaved } from "@/lib/saved-store";
import { useAlerts } from "@/lib/alerts-store";
import { deriveNotifications, type NotificationIcon } from "@/lib/notifications";
import { useReadNotifications } from "@/lib/notifications-store";
import { cn } from "@/lib/utils";

const ICONS: Record<NotificationIcon, typeof Bell> = {
  alert: BellRing,
  compare: GitCompareArrows,
  search: Search,
};

export function NotificationBell({ solid }: { solid: boolean }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const panelId = useId();
  const { saved } = useSaved();
  const { alerts } = useAlerts();
  const { readIds, hydrated, markAllRead } = useReadNotifications();

  const notifications = deriveNotifications(alerts, saved.length);
  const unread = hydrated
    ? notifications.filter((n) => !readIds.includes(n.id)).length
    : 0;

  useEffect(() => {
    if (!open) return;
    function onPointerDown(event: PointerEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  function toggle() {
    const next = !open;
    setOpen(next);
    if (next && unread > 0) markAllRead(notifications.map((n) => n.id));
  }

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={toggle}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={
          unread > 0 ? `Notifications, ${unread} unread` : "Notifications"
        }
        className={cn(
          "relative grid size-9 place-items-center rounded-lg transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
          solid
            ? "text-foreground hover:bg-secondary"
            : "text-primary-foreground hover:bg-white/10",
        )}
      >
        <Bell className="size-5" aria-hidden />
        {unread > 0 && (
          <span className="absolute -right-0.5 -top-0.5 grid min-w-[1rem] place-items-center rounded-full bg-accent px-1 text-[0.625rem] font-semibold leading-4 text-accent-foreground">
            {unread}
          </span>
        )}
      </button>

      {open && (
        <div
          id={panelId}
          role="menu"
          className="absolute right-0 z-50 mt-2 w-80 max-w-[calc(100vw-2rem)] overflow-hidden rounded-xl border bg-popover text-popover-foreground shadow-pop"
        >
          <div className="flex items-center justify-between border-b px-4 py-3">
            <p className="text-small font-semibold text-foreground">
              Notifications
            </p>
            <span className="text-caption text-muted-foreground">
              Private to you
            </span>
          </div>
          {notifications.length === 0 ? (
            <div className="px-4 py-8 text-center">
              <p className="text-small font-medium text-foreground">
                You&rsquo;re all caught up
              </p>
              <p className="mt-1 text-caption text-muted-foreground">
                Save homes and set up alerts to see updates here.
              </p>
            </div>
          ) : (
            <ul className="max-h-[22rem] overflow-y-auto py-1">
              {notifications.map((n) => {
                const Icon = ICONS[n.icon];
                return (
                  <li key={n.id} role="none">
                    <Link
                      role="menuitem"
                      href={n.href}
                      onClick={() => setOpen(false)}
                      className="flex gap-3 px-4 py-3 transition-colors hover:bg-secondary/60 focus-visible:bg-secondary/60 focus-visible:outline-none"
                    >
                      <span
                        className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-lg bg-accent/10 text-accent"
                        aria-hidden
                      >
                        <Icon className="size-4" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-small font-medium text-foreground">
                          {n.title}
                        </span>
                        <span className="mt-0.5 block truncate text-caption text-muted-foreground">
                          {n.body}
                        </span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
