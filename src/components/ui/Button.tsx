"use client";

import React from "react";
import clsx from "clsx";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
}

/**
 * hbabalduLabs Universal Button Component
 * ---------------------------------------
 * Supports theme variants, adaptive scaling, and loading states.
 */

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = "primary",
  size = "md",
  isLoading = false,
  className,
  disabled,
  ...props
}) => {
  return (
    <button
      className={clsx(
        "relative inline-flex items-center justify-center rounded-md font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2",
        // Variants
        {
          "bg-[var(--accent-primary)] text-[var(--background)] hover:brightness-110":
            variant === "primary",
          "bg-transparent border border-[var(--accent-primary)] text-[var(--accent-primary)] hover:bg-[var(--accent-primary)] hover:text-[var(--background)]":
            variant === "outline",
          "bg-[var(--accent-secondary)] text-[var(--background)] hover:brightness-110":
            variant === "secondary",
          "bg-transparent text-[var(--text-primary)] hover:text-[var(--accent-primary)]":
            variant === "ghost",
        },
        // Sizes
        {
          "px-3 py-1 text-sm": size === "sm",
          "px-4 py-2 text-base": size === "md",
          "px-6 py-3 text-lg": size === "lg",
        },
        // Disabled
        {
          "opacity-50 cursor-not-allowed": disabled || isLoading,
        },
        // Custom Class
        className
      )}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <div className="flex items-center space-x-2">
          <span className="loading-dots text-sm text-[var(--accent-primary)]">
            <span>.</span>
            <span>.</span>
            <span>.</span>
          </span>
        </div>
      ) : (
        children
      )}
    </button>
  );
};

export default Button;
