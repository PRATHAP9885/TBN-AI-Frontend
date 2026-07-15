import { GraduationCap, Droplets, MapPin, TrainFront, TrendingUp } from "lucide-react";
import type { LocalityGuideData } from "@/content/dev/localities";
import { DevDataBadge } from "./dev-data-badge";

/**
 * Locality guide for a property's city. Renders from LocalityGuideData — seeded
 * today, live later, same UI. Seeded data is clearly flagged.
 */
export function LocalityGuide({
  data,
  locality,
}: {
  data: LocalityGuideData;
  locality: string;
}) {
  const aspects = [
    { icon: TrainFront, label: "Connectivity", value: data.connectivity },
    { icon: GraduationCap, label: "Schools", value: data.schools },
    { icon: Droplets, label: "Water", value: data.water },
    { icon: TrendingUp, label: "Growth outlook", value: data.growth },
  ];

  return (
    <section
      aria-labelledby="locality-heading"
      className="mt-10 rounded-2xl border bg-card p-6 shadow-card"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2
          id="locality-heading"
          className="inline-flex items-center gap-2 font-display text-h3 font-semibold text-foreground"
        >
          <MapPin className="size-5 text-accent" aria-hidden />
          Locality guide · {data.city}
        </h2>
        {data.source === "dev-seed" && <DevDataBadge />}
      </div>
      <p className="mt-3 max-w-2xl text-muted-foreground">{data.summary}</p>
      <p className="mt-1 text-caption text-muted-foreground">
        Area context for {locality}, {data.city}. Ask our team anything specific
        before you commit.
      </p>

      <dl className="mt-6 grid gap-4 sm:grid-cols-2">
        {aspects.map((a) => {
          const Icon = a.icon;
          return (
            <div key={a.label} className="rounded-xl border bg-secondary/40 p-4">
              <dt className="inline-flex items-center gap-1.5 text-small font-semibold text-foreground">
                <Icon className="size-4 text-accent" aria-hidden />
                {a.label}
              </dt>
              <dd className="mt-1.5 text-small text-muted-foreground">
                {a.value}
              </dd>
            </div>
          );
        })}
      </dl>
    </section>
  );
}
