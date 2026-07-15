import { PhoneOff } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Names and neutralizes the single biggest fear in Indian real estate:
 * "my number will be sold to fifty brokers." Reused in the hero and footer.
 * This line converts better than any form (Bible §31).
 */
export function NoSpamPromise({
  className,
  onDark = false,
}: {
  className?: string;
  onDark?: boolean;
}) {
  return (
    <p
      className={cn(
        "inline-flex items-center gap-2 text-small",
        onDark ? "text-primary-foreground/75" : "text-muted-foreground",
        className,
      )}
    >
      <PhoneOff
        aria-hidden
        className={cn("size-4 shrink-0", onDark ? "text-accent" : "text-success")}
      />
      <span>
        We never sell your number to brokers.{" "}
        <span className={onDark ? "text-primary-foreground" : "text-foreground"}>
          You decide who to contact.
        </span>
      </span>
    </p>
  );
}
