import { BadgeCheck, FileCheck, Home, ShieldCheck } from "lucide-react";
import type { VerificationLevel } from "@/lib/types";
import { VERIFICATION_META } from "@/lib/format";
import { cn } from "@/lib/utils";

const ICONS: Record<VerificationLevel, typeof ShieldCheck> = {
  "physically-verified": ShieldCheck,
  "documents-checked": FileCheck,
  "rera-matched": BadgeCheck,
  "owner-listed": Home,
};

/**
 * The load-bearing trust atom. Always announces WHAT was verified — the label
 * is visible, the full meaning is exposed to assistive tech and on hover.
 * Green here always and only means "verified/safe".
 */
export function VerificationBadge({
  level,
  className,
  size = "default",
}: {
  level: VerificationLevel;
  className?: string;
  size?: "default" | "sm";
}) {
  const meta = VERIFICATION_META[level];
  const Icon = ICONS[level];

  return (
    <span
      title={meta.meaning}
      aria-label={`${meta.label}. ${meta.meaning}`}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full bg-success-subtle font-medium text-success-strong",
        size === "sm" ? "px-2 py-0.5 text-caption" : "px-2.5 py-1 text-small",
        className,
      )}
    >
      <Icon
        aria-hidden
        className={cn("text-success", size === "sm" ? "size-3" : "size-3.5")}
      />
      {meta.label}
    </span>
  );
}
