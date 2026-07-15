import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merge conditional class names and resolve Tailwind conflicts.
 * The single class-composition helper used across every TBN component.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
