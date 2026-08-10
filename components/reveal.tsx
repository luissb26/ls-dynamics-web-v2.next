"use client";

import { useEffect, useRef, useState, type PropsWithChildren } from "react";
import { cn } from "@/lib/utils";

interface RevealProps {
  /** Delay in ms before the fade-up animation starts, for staggered lists. */
  delayMs?: number;
  className?: string;
}

/**
 * Fades and slides its children into view the first time they scroll
 * into the viewport. Respects prefers-reduced-motion via the global
 * CSS override in globals.css (durations collapse to ~0 there).
 */
export function Reveal({
  children,
  delayMs = 0,
  className,
}: PropsWithChildren<RevealProps>) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2, rootMargin: "0px 0px -40px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={cn(
        "transition-all duration-700 ease-out",
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
        className
      )}
      style={{ transitionDelay: visible ? `${delayMs}ms` : "0ms" }}
    >
      {children}
    </div>
  );
}
