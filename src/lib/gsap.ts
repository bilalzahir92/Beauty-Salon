import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let initialised = false;

/**
 * Register GSAP plugins exactly once, client-side only.
 * Safe to call from any component effect; a no-op during SSR.
 */
export function initGsap() {
  if (typeof window === "undefined" || initialised) return;
  gsap.registerPlugin(ScrollTrigger);
  initialised = true;
}

/** True when the user prefers reduced motion. */
export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export { gsap, ScrollTrigger };
