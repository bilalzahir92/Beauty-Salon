"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import { gsap, initGsap, prefersReducedMotion } from "@/lib/gsap";

/**
 * Subtle scrubbed vertical parallax. The wrapper should sit inside a
 * `relative overflow-hidden` container and bleed slightly past its edges
 * (e.g. className="absolute -inset-y-[9%]") so no gaps appear while moving.
 */
export default function Parallax({
  children,
  amount = 6,
  className,
}: {
  children: ReactNode;
  amount?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    initGsap();
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      // Slight over-scale guarantees edge coverage during movement.
      gsap.set(el, { scale: 1 + (amount * 2) / 100 });
      gsap.fromTo(
        el,
        { yPercent: -amount },
        {
          yPercent: amount,
          ease: "none",
          scrollTrigger: {
            trigger: el.parentElement ?? el,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    });
    return () => ctx.revert();
  }, [amount]);

  return (
    <div ref={ref} className={className} style={{ willChange: "transform" }}>
      {children}
    </div>
  );
}
