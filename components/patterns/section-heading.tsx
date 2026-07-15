import { cn } from "@/lib/utils";

/**
 * Consistent section rhythm: an optional gold eyebrow, a Fraunces title, and
 * a supporting line. Keeps every section visually of one family.
 */
export function SectionHeading({
  eyebrow,
  title,
  titleId,
  description,
  align = "left",
  className,
  as: Title = "h2",
}: {
  eyebrow?: string;
  title: string;
  /** Wire to the section's aria-labelledby so the landmark is named. */
  titleId?: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
  as?: "h1" | "h2";
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-3",
        align === "center" && "items-center text-center",
        className,
      )}
    >
      {eyebrow ? (
        <span className="inline-flex items-center gap-2 text-caption font-semibold uppercase tracking-[0.14em] text-muted-foreground">
          <span className="h-px w-6 bg-accent" aria-hidden />
          {eyebrow}
        </span>
      ) : null}
      <Title
        id={titleId}
        className="font-display text-h2 font-semibold text-foreground"
      >
        {title}
      </Title>
      {description ? (
        <p
          className={cn(
            "text-lead text-muted-foreground",
            align === "center" ? "max-w-2xl" : "max-w-xl",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
