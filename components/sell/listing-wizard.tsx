"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ImagePlus,
  Loader2,
  Lock,
  Save,
  Star,
  X,
} from "lucide-react";
import type { Listing, ListingStatus } from "@/lib/types";
import {
  createListing,
  getListing,
  updateListing,
} from "@/lib/listings-store";
import { downscaleImage } from "@/lib/image";
import { formatInrShort } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const PROPERTY_TYPES = [
  "Apartment",
  "Villa",
  "Independent House",
  "Builder Floor",
  "Penthouse",
  "Plot",
];

const MAX_PHOTOS = 8;

const STEPS = ["Basics", "Location", "Details", "Photos", "Review"] as const;

const fieldClass =
  "w-full rounded-lg border bg-card px-3 py-2 text-base text-foreground shadow-xs outline-none transition-colors hover:border-accent/40 focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/40";
const labelClass = "text-small font-medium text-foreground";

function blankListing(): Listing {
  const now = Date.now();
  return {
    id: "",
    status: "draft",
    intent: "buy",
    propertyType: "Apartment",
    title: "",
    city: "",
    locality: "",
    priceInr: null,
    bedrooms: null,
    bathrooms: null,
    areaSqft: null,
    description: "",
    photos: [],
    createdAt: now,
    updatedAt: now,
  };
}

export function ListingWizard({ editingId }: { editingId?: string }) {
  const router = useRouter();
  const [form, setForm] = useState<Listing>(
    () => (editingId ? getListing(editingId) : undefined) ?? blankListing(),
  );
  const [savedId, setSavedId] = useState<string | null>(editingId ?? null);
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<string[]>([]);
  const [uploading, setUploading] = useState(false);

  function set<K extends keyof Listing>(key: K, value: Listing[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function persist(status: ListingStatus): string {
    let id = savedId;
    if (!id) {
      id = createListing().id;
      setSavedId(id);
    }
    // Explicit patch — never let the form's own id/createdAt overwrite the
    // stored listing's identity.
    updateListing(id, {
      status,
      intent: form.intent,
      propertyType: form.propertyType,
      title: form.title,
      city: form.city,
      locality: form.locality,
      priceInr: form.priceInr,
      bedrooms: form.bedrooms,
      bathrooms: form.bathrooms,
      areaSqft: form.areaSqft,
      description: form.description,
      photos: form.photos,
    });
    return id;
  }

  function validate(target: number): string[] {
    const e: string[] = [];
    if (target >= 1 && !form.title.trim()) e.push("Add a listing title.");
    if (target >= 2) {
      if (!form.city.trim()) e.push("Add the city.");
      if (!form.locality.trim()) e.push("Add the locality.");
    }
    if (target >= 3) {
      if (!form.priceInr || form.priceInr <= 0) e.push("Add a valid price.");
      if (!form.bedrooms) e.push("Add the number of bedrooms.");
      if (!form.bathrooms) e.push("Add the number of bathrooms.");
      if (!form.areaSqft) e.push("Add the carpet area.");
    }
    return e;
  }

  function next() {
    const e = validate(step + 1);
    if (e.length) {
      setErrors(e);
      return;
    }
    setErrors([]);
    persist("draft");
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
  }

  function back() {
    setErrors([]);
    setStep((s) => Math.max(s - 1, 0));
  }

  function saveDraft() {
    persist("draft");
    router.push("/sell");
  }

  function publish() {
    const e = validate(3);
    if (form.photos.length === 0) e.push("Add at least one photo to publish.");
    if (e.length) {
      setErrors(e);
      return;
    }
    persist("published");
    router.push("/sell");
  }

  async function onFiles(files: FileList | null) {
    if (!files || files.length === 0) return;
    setUploading(true);
    const room = MAX_PHOTOS - form.photos.length;
    const picked = Array.from(files).slice(0, Math.max(0, room));
    const added: string[] = [];
    for (const file of picked) {
      try {
        added.push(await downscaleImage(file));
      } catch {
        // skip unreadable files
      }
    }
    if (added.length) setForm((f) => ({ ...f, photos: [...f.photos, ...added] }));
    setUploading(false);
  }

  return (
    <div className="mt-8 grid gap-8 lg:grid-cols-[15rem_1fr]">
      {/* Stepper */}
      <ol className="flex gap-3 overflow-x-auto lg:flex-col lg:gap-1">
        {STEPS.map((label, i) => {
          const state =
            i < step ? "done" : i === step ? "current" : "upcoming";
          return (
            <li key={label}>
              <button
                type="button"
                onClick={() => i < step && setStep(i)}
                disabled={i > step}
                className={cn(
                  "flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-small transition-colors",
                  state === "current" && "bg-secondary font-medium text-foreground",
                  state === "done" &&
                    "cursor-pointer text-foreground hover:bg-secondary/60",
                  state === "upcoming" && "text-muted-foreground",
                )}
              >
                <span
                  className={cn(
                    "grid size-6 shrink-0 place-items-center rounded-full text-caption font-semibold",
                    state === "done" && "bg-success text-success-foreground",
                    state === "current" &&
                      "bg-primary text-primary-foreground",
                    state === "upcoming" && "border text-muted-foreground",
                  )}
                >
                  {state === "done" ? (
                    <Check className="size-3.5" aria-hidden />
                  ) : (
                    i + 1
                  )}
                </span>
                {label}
              </button>
            </li>
          );
        })}
      </ol>

      {/* Step panel */}
      <div className="rounded-2xl border bg-card p-6 shadow-card sm:p-8">
        {step === 0 && (
          <div className="flex flex-col gap-6">
            <StepHeading title="The basics" hint="What are you listing?" />
            <div>
              <span className={labelClass}>Listing type</span>
              <div className="mt-2 inline-flex rounded-xl bg-secondary p-1">
                {(["buy", "rent"] as const).map((it) => (
                  <button
                    key={it}
                    type="button"
                    onClick={() => set("intent", it)}
                    className={cn(
                      "cursor-pointer rounded-lg px-5 py-1.5 text-small font-medium capitalize transition-colors",
                      form.intent === it
                        ? "bg-card text-primary shadow-card"
                        : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {it === "buy" ? "For sale" : "For rent"}
                  </button>
                ))}
              </div>
            </div>
            <Field label="Property type">
              <select
                className={cn(fieldClass, "cursor-pointer")}
                value={form.propertyType}
                onChange={(e) => set("propertyType", e.target.value)}
              >
                {PROPERTY_TYPES.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </Field>
            <Field label="Listing title">
              <input
                className={fieldClass}
                value={form.title}
                onChange={(e) => set("title", e.target.value)}
                placeholder="e.g. 3 BHK with balcony in a gated community"
                maxLength={90}
              />
            </Field>
          </div>
        )}

        {step === 1 && (
          <div className="flex flex-col gap-6">
            <StepHeading title="Location" hint="Where is the home?" />
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="City">
                <input
                  className={fieldClass}
                  value={form.city}
                  onChange={(e) => set("city", e.target.value)}
                  placeholder="e.g. Pune"
                />
              </Field>
              <Field label="Locality / area">
                <input
                  className={fieldClass}
                  value={form.locality}
                  onChange={(e) => set("locality", e.target.value)}
                  placeholder="e.g. Baner"
                />
              </Field>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="flex flex-col gap-6">
            <StepHeading title="Details" hint="The facts buyers filter by." />
            <Field
              label={`Price ${form.intent === "rent" ? "(per month)" : ""} in ₹`}
            >
              <input
                type="number"
                inputMode="numeric"
                className={fieldClass}
                value={form.priceInr ?? ""}
                onChange={(e) =>
                  set("priceInr", e.target.value ? Number(e.target.value) : null)
                }
                placeholder={form.intent === "rent" ? "35000" : "13500000"}
              />
              {form.priceInr ? (
                <p className="mt-1 text-caption text-muted-foreground">
                  {formatInrShort(form.priceInr)}
                  {form.intent === "rent" ? " /mo" : ""} — show the real, all-in
                  price. No bait figures.
                </p>
              ) : null}
            </Field>
            <div className="grid gap-4 sm:grid-cols-3">
              <Field label="Bedrooms">
                <input
                  type="number"
                  inputMode="numeric"
                  className={fieldClass}
                  value={form.bedrooms ?? ""}
                  onChange={(e) =>
                    set("bedrooms", e.target.value ? Number(e.target.value) : null)
                  }
                />
              </Field>
              <Field label="Bathrooms">
                <input
                  type="number"
                  inputMode="numeric"
                  className={fieldClass}
                  value={form.bathrooms ?? ""}
                  onChange={(e) =>
                    set(
                      "bathrooms",
                      e.target.value ? Number(e.target.value) : null,
                    )
                  }
                />
              </Field>
              <Field label="Carpet area (sq.ft)">
                <input
                  type="number"
                  inputMode="numeric"
                  className={fieldClass}
                  value={form.areaSqft ?? ""}
                  onChange={(e) =>
                    set("areaSqft", e.target.value ? Number(e.target.value) : null)
                  }
                />
              </Field>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="flex flex-col gap-5">
            <StepHeading
              title="Photos"
              hint="Real photos build trust. The first is the cover."
            />
            <label
              className={cn(
                "flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border border-dashed bg-secondary/40 px-6 py-10 text-center transition-colors hover:border-accent/40",
                form.photos.length >= MAX_PHOTOS && "pointer-events-none opacity-50",
              )}
            >
              <input
                type="file"
                accept="image/*"
                multiple
                className="sr-only"
                onChange={(e) => onFiles(e.target.files)}
              />
              {uploading ? (
                <Loader2 className="size-7 animate-spin text-accent" aria-hidden />
              ) : (
                <ImagePlus className="size-7 text-accent" aria-hidden />
              )}
              <span className="text-small font-medium text-foreground">
                {uploading ? "Processing…" : "Add photos"}
              </span>
              <span className="text-caption text-muted-foreground">
                Up to {MAX_PHOTOS}. Resized on your device — nothing is uploaded
                to a server.
              </span>
            </label>

            {form.photos.length > 0 && (
              <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {form.photos.map((src, i) => (
                  <li
                    key={src.slice(-24) + i}
                    className="relative aspect-[4/3] overflow-hidden rounded-lg border"
                  >
                    <Image
                      src={src}
                      alt={`Uploaded photo ${i + 1}`}
                      fill
                      sizes="200px"
                      className="object-cover"
                      unoptimized
                    />
                    {i === 0 && (
                      <span className="absolute left-1.5 top-1.5 inline-flex items-center gap-1 rounded-full bg-card/90 px-2 py-0.5 text-caption font-medium text-foreground backdrop-blur">
                        <Star className="size-3 fill-accent text-accent" aria-hidden />
                        Cover
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() =>
                        set(
                          "photos",
                          form.photos.filter((_, j) => j !== i),
                        )
                      }
                      aria-label={`Remove photo ${i + 1}`}
                      className="absolute right-1.5 top-1.5 grid size-7 place-items-center rounded-full bg-card/90 text-foreground backdrop-blur transition-colors hover:text-destructive"
                    >
                      <X className="size-4" aria-hidden />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        {step === 4 && (
          <div className="flex flex-col gap-6">
            <StepHeading
              title="Description & review"
              hint="Honest details win trust."
            />
            <Field label="Description (optional)">
              <textarea
                className={cn(fieldClass, "min-h-28 resize-y")}
                value={form.description}
                onChange={(e) => set("description", e.target.value)}
                placeholder="Describe the home honestly — layout, light, what's nearby. No exaggeration."
                maxLength={800}
              />
            </Field>

            <div className="rounded-xl border bg-secondary/40 p-5">
              <p className="text-caption font-semibold uppercase tracking-wider text-muted-foreground">
                Summary
              </p>
              <p className="mt-2 font-display text-h3 font-semibold text-foreground">
                {form.title || "Untitled listing"}
              </p>
              <p className="mt-1 text-small text-muted-foreground">
                {form.intent === "buy" ? "For sale" : "For rent"} ·{" "}
                {form.propertyType}
                {form.locality ? ` · ${form.locality}, ${form.city}` : ""}
              </p>
              <p className="mt-3 font-medium text-foreground">
                {form.priceInr ? formatInrShort(form.priceInr) : "Price —"}
                {form.intent === "rent" && form.priceInr ? " /mo" : ""}
                <span className="ml-3 font-normal text-muted-foreground">
                  {form.bedrooms ?? "—"} bed · {form.bathrooms ?? "—"} bath ·{" "}
                  {form.areaSqft ?? "—"} sq.ft · {form.photos.length} photo
                  {form.photos.length === 1 ? "" : "s"}
                </span>
              </p>
            </div>

            <div className="flex items-start gap-2 rounded-xl border border-success/25 bg-success-subtle/50 p-4 text-small text-muted-foreground">
              <Lock className="mt-0.5 size-4 shrink-0 text-success" aria-hidden />
              <span>
                Published listings enter TBN&rsquo;s verification queue before
                going live to buyers — that&rsquo;s what makes the badge mean
                something.
              </span>
            </div>
          </div>
        )}

        {errors.length > 0 && (
          <ul className="mt-6 rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-small text-destructive">
            {errors.map((e) => (
              <li key={e}>• {e}</li>
            ))}
          </ul>
        )}

        {/* Nav */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t pt-6">
          <div>
            {step > 0 && (
              <Button variant="ghost" onClick={back}>
                <ArrowLeft className="size-4" />
                Back
              </Button>
            )}
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" onClick={saveDraft}>
              <Save className="size-4" />
              Save draft
            </Button>
            {step < STEPS.length - 1 ? (
              <Button onClick={next}>
                Continue
                <ArrowRight className="size-4" />
              </Button>
            ) : (
              <Button onClick={publish}>
                <Check className="size-4" />
                Publish listing
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function StepHeading({ title, hint }: { title: string; hint: string }) {
  return (
    <div>
      <h2 className="font-display text-h3 font-semibold text-foreground">
        {title}
      </h2>
      <p className="mt-1 text-small text-muted-foreground">{hint}</p>
    </div>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className={labelClass}>{label}</span>
      <div className="mt-2">{children}</div>
    </label>
  );
}
