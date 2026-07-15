"use client";

import type { ReactNode } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
} from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * Flagship surface. Inspiration: 21st.dev's "Card Spotlight" + "Animated
 * Gradient Border" family (Aceternity / Magic UI). Adapted to TBN's navy+gold
 * system, not copied:
 *   - a gold radial spotlight tracks the pointer across the card
 *   - a conic gold→navy ring animates around the border on hover
 *   - a quiet top sheen gives the surface real depth
 * Everything degrades to a calm static card under prefers-reduced-motion.
 */
export function SpotlightCard({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();
  const mouseX = useMotionValue(-200);
  const mouseY = useMotionValue(-200);

  function handleMouseMove(event: React.MouseEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    mouseX.set(event.clientX - rect.left);
    mouseY.set(event.clientY - rect.top);
  }

  const spotlight = useMotionTemplate`radial-gradient(260px circle at ${mouseX}px ${mouseY}px, rgba(200,164,93,0.16), transparent 72%)`;

  return (
    <div
      onMouseMove={reduceMotion ? undefined : handleMouseMove}
      className={cn(
        "group relative overflow-hidden rounded-2xl p-px",
        className,
      )}
    >
      {/* Animated conic border — revealed only on hover */}
      {!reduceMotion && (
        <motion.div
          aria-hidden
          className="absolute inset-[-60%] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background:
              "conic-gradient(from 0deg, transparent 0%, rgba(200,164,93,0.85) 12%, transparent 32%, transparent 66%, rgba(62,109,176,0.75) 82%, transparent 100%)",
          }}
          animate={{ rotate: 360 }}
          transition={{ duration: 6, ease: "linear", repeat: Infinity }}
        />
      )}

      {/* Inner surface */}
      <div className="relative h-full rounded-[calc(1rem-1px)] border border-border bg-card">
        {/* Top sheen for glass depth */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-24 rounded-t-[calc(1rem-1px)] bg-[linear-gradient(180deg,rgba(255,255,255,0.7),transparent)]"
        />
        {/* Pointer-following spotlight */}
        {!reduceMotion && (
          <motion.div
            aria-hidden
            className="pointer-events-none absolute inset-0 rounded-[calc(1rem-1px)] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{ background: spotlight }}
          />
        )}
        <div className="relative h-full">{children}</div>
      </div>
    </div>
  );
}
