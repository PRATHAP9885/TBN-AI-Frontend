"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

interface HoverLiftProps {
  children: ReactNode;
  className?: string;
  /** How far the surface rises on hover, in px. */
  lift?: number;
}

/**
 * The shared tactile-surface primitive. On pointer hover (and keyboard focus
 * within), a card springs up a few pixels — the small physical cue that a
 * surface is interactive and cared-for. Springs feel premium where linear
 * tweens feel mechanical. Fully inert under prefers-reduced-motion.
 */
export function HoverLift({ children, className, lift = 6 }: HoverLiftProps) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={false}
      whileHover={{ y: -lift }}
      whileFocus={{ y: -lift }}
      transition={{ type: "spring", stiffness: 320, damping: 22, mass: 0.6 }}
    >
      {children}
    </motion.div>
  );
}
