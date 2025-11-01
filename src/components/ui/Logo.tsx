"use client";

import React from "react";
import Image from "next/image";
import clsx from "clsx";
import { useTheme } from "next-themes";

/**
 * hbabalduLabs Logo Component
 * ----------------------------
 * Handles light/dark variants automatically and supports
 * animation + scaling effects.
 */

interface LogoProps {
  size?: number; // width in px
  animated?: boolean;
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({
  size = 120,
  animated = true,
  className,
}) => {
  const { theme } = useTheme();

  const logoSrc =
    theme === "dark"
      ? "/logo-light.png"
      : "/logo-dark.png";

  return (
    <div
      className={clsx(
        "relative flex items-center justify-center transition-transform duration-500",
        animated && "logo-float",
        className
      )}
      style={{
        width: size,
        height: "auto",
      }}
    >
      <Image
        src={logoSrc}
        alt="hbabalduLabs Logo"
        width={size}
        height={size}
        priority
        className="object-contain select-none"
      />
    </div>
  );
};

export default Logo;
