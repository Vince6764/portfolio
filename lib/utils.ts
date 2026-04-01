import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merge Tailwind classes safely, resolving conflicts.
 * Usage: cn("px-4 py-2", condition && "bg-black")
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Stagger delay helper for Framer Motion children.
 * Returns a delay value in seconds for the nth item.
 */
export function staggerDelay(index: number, base = 0.1) {
  return index * base;
}
