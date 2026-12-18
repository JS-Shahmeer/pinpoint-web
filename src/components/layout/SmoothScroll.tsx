"use client";

import Lenis from "lenis";
import { useEffect } from "react";

/** Lenis smooth scrolling, skipped for users who prefer reduced motion. */
export function SmoothScroll() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.1, autoRaf: true });
    return () => lenis.destroy();
  }, []);
  return null;
}
