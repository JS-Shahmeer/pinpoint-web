import type { ReactNode } from "react";

/**
 * Infinite horizontal marquee driven by CSS (no JS on the main thread).
 * Content is rendered twice so the loop is seamless.
 */
export function Marquee({
  children,
  reverse = false,
  duration = 40,
  className = "",
  gap = "gap-6",
}: {
  children: ReactNode;
  reverse?: boolean;
  duration?: number;
  className?: string;
  gap?: string;
}) {
  return (
    <div className={`marquee group flex overflow-hidden ${className}`}>
      {[0, 1].map((i) => (
        <div
          key={i}
          aria-hidden={i === 1 || undefined}
          className={`marquee-track flex shrink-0 items-center ${gap} pr-6 ${reverse ? "marquee-reverse" : ""}`}
          style={{ animationDuration: `${duration}s` }}
        >
          {children}
        </div>
      ))}
    </div>
  );
}
