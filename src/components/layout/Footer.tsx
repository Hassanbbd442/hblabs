"use client";

import React from "react";
import clsx from "clsx";

/**
 * hbabalduLabs Footer Component
 * -----------------------------
 * Minimal, elegant, and adaptable to theme.
 * Serves as both brand signature and visual balance anchor.
 */

interface FooterProps {
  showGlow?: boolean;
  className?: string;
}

export const Footer: React.FC<FooterProps> = ({ showGlow = true, className }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className={clsx(
        "relative w-full text-center py-6 text-sm text-[var(--text-secondary)] tracking-wide select-none",
        className
      )}
    >
      {showGlow && (
        <div
          className="absolute inset-x-0 bottom-0 h-[1px] bg-gradient-to-r from-transparent via-[var(--accent-primary)] to-transparent opacity-50"
          aria-hidden="true"
        />
      )}

      <div className="relative z-10 fade-up delay-1s">
        <p>
          &copy; {currentYear} <span className="font-semibold text-[var(--accent-primary)]">HbabalduLabs</span>.
          All rights reserved.
        </p>
        <p className="mt-1 text-xs text-[var(--text-tertiary)] italic">
          “Innovating beyond boundaries.”
        </p>
      </div>
    </footer>
  );
};

export default Footer;
