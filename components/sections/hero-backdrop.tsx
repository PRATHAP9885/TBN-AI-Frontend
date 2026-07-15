"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

/**
 * The cinematic layer behind the hero. A single hero-grade property photograph,
 * darkened and color-graded toward the brand navy so white type stays legible
 * and the accent gold reads as light, not decoration. A slow scroll-linked
 * parallax gives the section depth without ever competing with the content.
 *
 * Kept separate from <Hero> so the marketing copy can stay a server component
 * while only this visual layer opts into client-side motion.
 */
export function HeroBackdrop() {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  // Image drifts down slower than the page — the classic depth cue. Disabled
  // entirely under prefers-reduced-motion.
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduceMotion ? "0%" : "18%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, reduceMotion ? 1 : 1.08]);

  return (
    <div ref={ref} aria-hidden className="absolute inset-0 -z-10 overflow-hidden">
      <motion.div style={{ y, scale }} className="absolute inset-0 h-[118%] w-full">
        <Image
          src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=2400&q=80"
          alt=""
          fill
          priority
          quality={90}
          sizes="100vw"
          className="object-cover object-center"
        />
      </motion.div>

      {/* Color grade toward navy + bottom-anchored gradient for text legibility */}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,16,32,0.72)_0%,rgba(7,17,30,0.58)_38%,rgba(6,14,26,0.90)_100%)]" />
      <div className="absolute inset-0 mix-blend-multiply bg-[radial-gradient(120%_90%_at_50%_0%,rgba(11,31,58,0.35),rgba(6,14,26,0.85))]" />

      {/* Warm gold key light, upper area — premium, whispered not shouted */}
      <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_78%_8%,rgba(200,164,93,0.22),transparent_60%)]" />

      {/* Cinematic vignette */}
      <div className="absolute inset-0 shadow-[inset_0_-120px_140px_-60px_rgba(4,10,20,0.9),inset_0_0_180px_40px_rgba(4,10,20,0.45)]" />

      {/* Faint film grain — texture that reads as expensive at 1x, invisible otherwise */}
      <div
        className="absolute inset-0 opacity-[0.05] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />
    </div>
  );
}
