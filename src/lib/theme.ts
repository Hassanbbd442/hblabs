// ==================================================
// hbabalduLabs — Design Tokens & Theme Configuration
// ==================================================

import type { ThemeConfig } from "@/types"

/**
 * Centralized theme configuration
 * — defines color palette, fonts, and reusable visual effects
 */
export const theme: ThemeConfig = {
  colors: {
    bg: "#0B0C10",         // Deep jet black — cosmic lab foundation
    accentBlue: "#00BFFF", // Electric blue — symbol of digital flow
    accentCyan: "#0FF",    // Neon cyan — energy & computation
    accentPurple: "#A020F0", // Deep purple — creative intellect
    text: "#F8F8F8",       // Neutral white — legibility on dark surfaces
  },
  font: "Orbitron, sans-serif",
}

// ==================================================
// Brand Identity
// ==================================================

export const labInfo = {
  name: "hbabalduLabs",
  tagline: "Innovating Beyond Boundaries",
  description:
    "hbabalduLabs is a frontier of computational innovation — where imagination, science, and engineering converge to build future-ready systems.",
  version: "v1.0.0",
  themeColor: theme.colors.accentBlue,
  logoDark: "/logo-dark.png",
  logoLight: "/logo-light.png",
}

// ==================================================
// Reusable Design Helpers
// ==================================================

/**
 * Gradient Presets — used for backgrounds or animated overlays
 */
export const gradients = {
  electric: `linear-gradient(135deg, ${theme.colors.accentBlue}, ${theme.colors.accentPurple})`,
  plasma: `linear-gradient(135deg, ${theme.colors.accentCyan}, ${theme.colors.accentBlue})`,
  aurora: `linear-gradient(135deg, ${theme.colors.accentPurple}, ${theme.colors.accentCyan})`,
  luminous: `linear-gradient(135deg, ${theme.colors.accentBlue}, ${theme.colors.text})`,
}

/**
 * Glow Shadow Presets — used for buttons, icons, and logos
 */
export const glows = {
  subtle: `0 0 8px ${theme.colors.accentCyan}`,
  medium: `0 0 16px ${theme.colors.accentBlue}`,
  intense: `0 0 32px ${theme.colors.accentPurple}`,
}

/**
 * Apply global background gradient (for <body> or major sections)
 */
export const globalBackground = {
  background: `radial-gradient(circle at 20% 20%, rgba(0, 191, 255, 0.15), transparent 60%),
                radial-gradient(circle at 80% 80%, rgba(160, 32, 240, 0.15), transparent 70%),
                ${theme.colors.bg}`,
}
