"use client";

import { useLayoutEffect, useRef } from "react";
import { Navigation } from "lucide-react";
import Reveal from "./Reveal";
import { MAPS_EMBED_SRC, MAPS_URL } from "@/lib/data";
import { gsap, initGsap, prefersReducedMotion } from "@/lib/gsap";

export default function MapSection() {
  const frameRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    initGsap();
    const el = frameRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { autoAlpha: 0, y: 44, scale: 0.985 },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
        }
      );
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <div id="location-map" className="mt-16 scroll-mt-28 lg:mt-20">
      <Reveal>
        <p className="eyebrow justify-center text-taupe">Find Us</p>
      </Reveal>

      <div
        ref={frameRef}
        className="mt-8 overflow-hidden rounded-sm border border-sand bg-cream shadow-[0_30px_70px_-40px_rgba(38,33,29,0.4)]"
      >
        <iframe
          title="Anumz Beauty Salon on Google Maps"
          src={MAPS_EMBED_SRC}
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
          className="block h-[340px] w-full border-0 sm:h-[420px] lg:h-[480px]"
        />
      </div>

      <Reveal delay={0.15}>
        <div className="mt-7 flex flex-col items-center gap-4 text-center">
          <p className="max-w-md text-sm leading-relaxed tracking-wide text-charcoal/65">
            Anumz Beauty Salon — Gulshan-e-Kaneez Fatima, Gulzar-e-Hijri Scheme
            33, Karachi.
          </p>
          <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="btn btn-outline-dark">
            <Navigation size={14} strokeWidth={1.75} />
            Get Directions
          </a>
        </div>
      </Reveal>
    </div>
  );
}
