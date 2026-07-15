import { FlaskConical } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Marks any surface rendering seeded development data. Non-negotiable: mock
 * verification records must never be presentable as real.
 */
export function DevDataBadge({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-[#f0c674] bg-[#fef3c7] px-2.5 py-1 text-caption font-semibold text-[#8a5a06]",
        className,
      )}
    >
      <FlaskConical className="size-3.5" aria-hidden />
      Sample verification data (development)
    </span>
  );
}
