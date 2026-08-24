"use client";

import { useLayoutEffect, useRef } from "react";
import { Star } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { TESTIMONIALS } from "@/lib/data";
import { gsap, ScrollTrigger, initGsap, prefersReducedMotion } from "@/lib/gsap";

/** Small multicolour Google "G" used to indicate the review source. */
function GoogleG({ size = 14 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 18 18"
      aria-hidden="true"
      focusable="false"
      className="shrink-0"
    >
      <path
        fill="#4285F4"
        d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84a4.14 4.14 0 0 1-1.8 2.72v2.26h2.92a8.78 8.78 0 0 0 2.68-6.62z"
      />
      <path
        fill="#34A853"
        d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.92-2.26c-.8.54-1.84.86-3.04.86a5.4 5.4 0 0 1-5.05-3.71H.96v2.32A9 9 0 0 0 9 18z"
      />
      <path
        fill="#FBBC05"
        d="M3.95 10.71a5.41 5.41 0 0 1 0-3.42V4.97H.96a9 9 0 0 0 0 8.06l2.99-2.32z"
      />
      <path
        fill="#EA4335"
        d="M9 3.58c1.32 0 2.5.45 3.44 1.35l2.58-2.59A9 9 0 0 0 .96 4.97l2.99 2.32A5.4 5.4 0 0 1 9 3.58z"
      />
    </svg>
  );
}

export default function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);
  const inViewRef = useRef(false);

  const resume = () => {
    if (inViewRef.current) tweenRef.current?.play();
  };

  useLayoutEffect(() => {
    initGsap();
    const reduced = prefersReducedMotion();

    const ctx = gsap.context(() => {
      // Reduced motion: one static, manually swipeable row of the four
      // genuine reviews — the duplicated loop copy is removed entirely.
      if (reduced || !trackRef.current || !viewportRef.current) {
        const vp = viewportRef.current;
        if (vp) {
          vp.style.overflowX = "auto"; // restore native swipe for accessibility
          vp.querySelectorAll("[data-marquee-clone]").forEach((c) => {
            (c as HTMLElement).style.display = "none";
          });
        }
        return;
      }

      const viewport = viewportRef.current;
      const track = trackRef.current;

      // Marquee owns overflow; native scrolling is disabled in this mode.
      viewport.style.overflow = "hidden";

      // Gentle right → left drift. The track holds two identical halves and
      // every card carries its trailing margin, so -50% wraps seamlessly
      // with no jump or reset.
      const halfWidth = track.scrollWidth / 2;
      const duration = Math.max(22, halfWidth / 42);
      tweenRef.current = gsap.to(track, {
        xPercent: -50,
        ease: "none",
        duration,
        repeat: -1,
      });

      // Only move while the section is actually on screen.
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top bottom",
        end: "bottom top",
        onToggle: (self) => {
          inViewRef.current = self.isActive;
          if (self.isActive) tweenRef.current?.play();
          else tweenRef.current?.pause();
        },
      });

      // Entrance choreography (unchanged): cards rise in, stars pop.
      const cards = gsap.utils.toArray<HTMLElement>(".t-card");
      gsap.set(cards, { autoAlpha: 0, y: 36 });
      ScrollTrigger.batch(cards, {
        start: "top 88%",
        once: true,
        onEnter: (batch) => {
          gsap.to(batch, {
            autoAlpha: 1,
            y: 0,
            duration: 0.85,
            ease: "power3.out",
            stagger: 0.1,
            overwrite: true,
            // Hand transform control back to CSS so hover lift works.
            clearProps: "transform",
          });
          batch.forEach((card) =>
            gsap.fromTo(
              card.querySelectorAll(".t-star"),
              { scale: 0, autoAlpha: 0 },
              {
                scale: 1,
                autoAlpha: 1,
                duration: 0.45,
                ease: "back.out(2.2)",
                stagger: 0.055,
                delay: 0.3,
              }
            )
          );
        },
      });
    }, sectionRef);

    return () => {
      tweenRef.current = null;
      ctx.revert();
    };
  }, []);

  const renderCards = TESTIMONIALS.map((t) => (
    <article
      key={t.name}
      data-card
      className="t-card mr-6 flex w-[85vw] max-w-[420px] shrink-0 snap-start flex-col justify-between rounded-sm border border-sand bg-white/60 p-7 transition-[transform,box-shadow] duration-500 ease-out hover:-translate-y-1.5 hover:shadow-[0_28px_50px_-28px_rgba(38,33,29,0.35)] sm:w-[42vw] sm:max-w-none sm:p-9 lg:w-[30vw] lg:max-w-[440px]"
    >
      <div>
        <div className="flex gap-1" aria-label={`Rated ${t.rating} out of 5`}>
          {Array.from({ length: t.rating }).map((_, i) => (
            <Star
              key={i}
              size={13}
              className="fill-taupe text-taupe"
              aria-hidden="true"
            />
          ))}
        </div>
        <blockquote className="mt-6 font-serif text-[1.35rem] leading-[1.45] font-light text-espresso italic">
          &ldquo;{t.quote}&rdquo;
        </blockquote>
      </div>
      <footer className="mt-8 flex items-center gap-4 border-t border-sand pt-6">
        <span
          aria-hidden="true"
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-sand font-serif text-base font-medium text-mocha"
        >
          {t.name.charAt(0)}
        </span>
        <span>
          <span className="block text-sm font-semibold tracking-wide text-charcoal">
            {t.name}
          </span>
          <span className="mt-1.5 flex items-center gap-1.5 text-[10px] font-medium tracking-[0.22em] text-taupe uppercase">
            <GoogleG size={13} />
            {t.source}
          </span>
        </span>
      </footer>
    </article>
  ));

  return (
    <section id="reviews" ref={sectionRef} className="scroll-mt-24 bg-ivory py-24 md:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="Kind Words"
          title={
            <>
              What Our <em className="font-light text-mocha italic">Clients Say</em>
            </>
          }
        />

        <Reveal delay={0.15}>
          <p className="mt-4 text-xs tracking-wide text-taupe italic md:text-sm">
            Genuine reviews from our Google listing.
          </p>
        </Reveal>

        <Reveal delay={0.2}>
          <div
            ref={viewportRef}
            onMouseEnter={() => tweenRef.current?.pause()}
            onMouseLeave={resume}
            onFocusCapture={() => tweenRef.current?.pause()}
            onBlurCapture={resume}
            className="scrollbar-hide relative mt-10 overflow-x-hidden pb-4"
            aria-label="Client testimonials carousel"
          >
            <div ref={trackRef} className="flex w-max">
              <div className="flex">{renderCards}</div>
              <div className="flex" data-marquee-clone aria-hidden="true">
                {renderCards}
              </div>
            </div>

            {/* Soft ivory edge fades — cards dissolve instead of hard-clipping. */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-ivory to-transparent sm:w-16"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-ivory to-transparent sm:w-16"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
