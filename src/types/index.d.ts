// ============================================
// hbabalduLabs — Global Type Definitions
// ============================================

// --------------------------
// Brand Metadata
// --------------------------
export interface LabInfo {
  name: string;             // e.g. "hbabalduLabs"
  tagline: string;          // e.g. "Innovating Beyond Boundaries"
  description: string;      // Short summary for SEO and OG metadata
  version: string;          // e.g. "v1.0.0"
  themeColor?: string;      // Hex code of active brand color
  logoDark?: string;        // Path to dark mode logo (public/)
  logoLight?: string;       // Path to light mode logo (public/)
}

// --------------------------
// UI & Animation Types
// --------------------------
export interface AnimationConfig {
  delay?: number;           // in seconds
  duration?: number;        // in seconds
  easing?: string;          // e.g. "ease-in-out"
  repeat?: number | "infinite";
}

export interface GlowEffectProps {
  intensity?: number;       // e.g. 0.5 for subtle glow
  color?: string;           // accent color
  blur?: number;            // px value for shadow blur
}

// --------------------------
// Theme System Types
// --------------------------
export interface ThemeColors {
  bg: string;
  accentBlue: string;
  accentCyan: string;
  accentPurple: string;
  text: string;
}

export interface ThemeConfig {
  colors: ThemeColors;
  font: string;
}

// --------------------------
// Utility Types
// --------------------------
export type Nullable<T> = T | null;
export type Optional<T> = T | undefined;
export type WithChildren<T = unknown> = T & { children?: React.ReactNode };

// --------------------------
// Global Declarations
// --------------------------
declare global {
  // Allows importing image files as modules in TypeScript
  declare module "*.png";
  declare module "*.jpg";
  declare module "*.jpeg";
  declare module "*.svg";

  // Global brand constant (optional, to be imported anywhere)
  const LAB_INFO: LabInfo;
}

// Ensure the file is treated as a module
export {};
