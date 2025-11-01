"use client";

import React, { useEffect, useState } from "react";
import clsx from "clsx";

interface AnimatedTextProps {
  text: string;
  animation?: "fade" | "slide" | "typewriter";
  delay?: number; // delay before start (ms)
  speed?: number; // typing speed for typewriter (ms per char)
  loop?: boolean;
  glow?: boolean;
  className?: string;
}

/**
 * hbabalduLabs AnimatedText Component
 * -----------------------------------
 * Displays text with subtle animation modes: fade, slide, or typewriter.
 * Perfect for hero sections, maintenance notices, and taglines.
 */

export const AnimatedText: React.FC<AnimatedTextProps> = ({
  text,
  animation = "fade",
  delay = 200,
  speed = 60,
  loop = false,
  glow = false,
  className,
}) => {
  const [displayedText, setDisplayedText] = useState(
    animation === "typewriter" ? "" : text
  );

  useEffect(() => {
    let timeoutId: NodeJS.Timeout;

    if (animation === "typewriter") {
      let index = 0;

      const typeNext = () => {
        if (index <= text.length) {
          setDisplayedText(text.slice(0, index));
          index++;
          timeoutId = setTimeout(typeNext, speed);
        } else if (loop) {
          setTimeout(() => {
            setDisplayedText("");
            index = 0;
            typeNext();
          }, 1200);
        }
      };

      const startTyping = setTimeout(typeNext, delay);
      return () => {
        clearTimeout(startTyping);
        clearTimeout(timeoutId);
      };
    }

    if (animation === "fade" || animation === "slide") {
      const start = setTimeout(() => setDisplayedText(text), delay);
      return () => clearTimeout(start);
    }
  }, [text, animation, delay, speed, loop]);

  const baseAnimation =
    animation === "fade"
      ? "fade-in"
      : animation === "slide"
      ? "fade-up"
      : "";

  return (
    <span
      className={clsx(
        "inline-block",
        baseAnimation,
        glow && "glow-pulse",
        className
      )}
    >
      {displayedText}
      {animation === "typewriter" && (
        <span className="border-r-2 border-[var(--accent-primary)] ml-1 animate-pulse" />
      )}
    </span>
  );
};

export default AnimatedText;
