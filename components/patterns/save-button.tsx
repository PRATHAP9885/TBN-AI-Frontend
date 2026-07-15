"use client";

import { Heart } from "lucide-react";
import { useSaved } from "@/lib/saved-store";
import { cn } from "@/lib/utils";

/**
 * Low-commitment "save" — lets a user hold onto a home to show family later
 * (Bible §30) without logging in or being captured. Persists across reloads
 * and tabs via the SavedProvider. Optimistic, reversible.
 */
export function SaveButton({
  propertyId,
  label,
}: {
  propertyId: string;
  label: string;
}) {
  const { isSaved, toggle } = useSaved();
  const saved = isSaved(propertyId);

  return (
    <button
      type="button"
      onClick={() => toggle(propertyId)}
      aria-pressed={saved}
      aria-label={saved ? `Remove ${label} from saved` : `Save ${label}`}
      className={cn(
        "grid size-9 cursor-pointer place-items-center rounded-full border bg-card/90 backdrop-blur transition-all duration-200",
        "hover:border-accent hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        saved ? "border-accent text-accent" : "border-border text-foreground",
      )}
    >
      <Heart
        className={cn(
          "size-4 transition-transform",
          saved && "scale-110 fill-accent",
        )}
        aria-hidden
      />
    </button>
  );
}
