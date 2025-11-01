"use client";

import React from "react";
import clsx from "clsx";

/**
 * hbabalduLabs GlowEffect Component
 * ---------------------------------
 * A reusable animated glow element that can be positioned
 * behind text, logos, or containers to create dynamic energy.
 */

interface GlowEffectProps {
  size?: number; // Diameter in px
  color?: string; // Custom glow color (optional)
  intensity?: "soft" | "medium" | "strong";
  className?: string;
  style?: React.CSSProperties;
}

export const GlowEffect: React.FC<GlowEffectProps> = ({
  size = 240,
  color,
  intensity = "medium",
  className,
  style,
}) => {
  const glowColor = color || "var(--accent-primary)";

  const blurLevel =
    intensity === "soft"
      ? "blur(40px)"
      : intensity === "strong"
      ? "blur(120px)"
      : "blur(80px)";

  return (
    <div
      className={clsx(
        "absolute rounded-full pointer-events-none select-none opacity-70 animate-pulse",
        className
      )}
      style={{
        width: size,
        height: size,
        background: `radial-gradient(circle at center, ${glowColor} 0%, transparent 70%)`,
        filter: blurLevel,
        mixBlendMode: "screen",
        ...style,
      }}
    />
  );
};

export default GlowEffect;
