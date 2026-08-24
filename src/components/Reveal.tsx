"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import { gsap, initGsap, prefersReducedMotion } from "@/lib/gsap";

export const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * GSAP fade-up reveal on scroll. With `prefers-reduced-motion` the content
 * simply stays visible — nothing is hidden or animated.
 */
export default function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    initGsap();
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { autoAlpha: 0, y: 28 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.9,
          delay,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        }
      );
    }, el);
    return () => ctx.revert();
  }, [delay]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
