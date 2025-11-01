// ==================================================
// hbabalduLabs — Global Utility Functions
// ==================================================

import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

/**
 * Merge multiple class names intelligently (Tailwind + conditionals).
 * Usage: className={cn("base-class", isActive && "active")}
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Capitalize the first letter of a string.
 */
export function capitalize(text: string): string {
  if (!text) return ""
  return text.charAt(0).toUpperCase() + text.slice(1)
}

/**
 * Sleep/delay utility — ideal for timed animations or async loaders.
 * @param ms number of milliseconds to delay
 */
export const sleep = (ms: number) =>
  new Promise<void>((resolve) => setTimeout(resolve, ms))

/**
 * Check if code is executing in the browser (vs SSR).
 */
export const isBrowser = typeof window !== "undefined"

/**
 * Generate a random gradient from predefined lab colors.
 */
export function randomGradient(): string {
  const gradients = [
    "linear-gradient(135deg, #00BFFF 0%, #A020F0 100%)",
    "linear-gradient(135deg, #0FF 0%, #00BFFF 100%)",
    "linear-gradient(135deg, #A020F0 0%, #0FF 100%)",
    "linear-gradient(135deg, #00BFFF 0%, #F8F8F8 100%)",
  ]
  return gradients[Math.floor(Math.random() * gradients.length)]
}

/**
 * Clamp a number between a minimum and maximum range.
 */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max)
}

/**
 * Format a timestamp as a human-readable date.
 */
export function formatDate(date: Date | string): string {
  const d = typeof date === "string" ? new Date(date) : date
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  })
}
