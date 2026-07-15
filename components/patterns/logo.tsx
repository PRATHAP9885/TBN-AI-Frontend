import { cn } from "@/lib/utils";

/**
 * TBN wordmark. A gold "house-key" glyph (trust + ownership) beside the name.
 * Pure SVG + type — no external asset, scales crisply everywhere.
 */
export function Logo({
  className,
  onDark = false,
}: {
  className?: string;
  onDark?: boolean;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span
        aria-hidden
        className={cn(
          "grid size-9 place-items-center rounded-lg",
          onDark ? "bg-primary-foreground/10" : "bg-primary",
        )}
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          className="text-accent"
        >
          <path
            d="M3 11.5 12 4l9 7.5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M5.5 10v9.5h13V10"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-lg font-semibold tracking-tight",
            onDark ? "text-primary-foreground" : "text-primary",
          )}
        >
          The Bharat Nivas
        </span>
        <span
          className={cn(
            "mt-0.5 text-[0.65rem] font-medium uppercase tracking-[0.16em]",
            onDark ? "text-primary-foreground/60" : "text-muted-foreground",
          )}
        >
          Trust, verified
        </span>
      </span>
    </span>
  );
}
