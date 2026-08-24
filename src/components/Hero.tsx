"use client";

import Image from "next/image";
import { useLayoutEffect, useRef } from "react";
import { MapPin, Phone } from "lucide-react";
import { AREA_SHORT, PHONE_DISPLAY, PHONE_TEL } from "@/lib/data";
import { gsap, initGsap, prefersReducedMotion } from "@/lib/gsap";
import { SPLASH_EXIT_EVENT } from "@/components/SplashScreen";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    initGsap();
    if (prefersReducedMotion()) return;

    let began = false;
    let fallbackTimer: number | undefined;
    const begin = () => {
      if (began) return;
      began = true;
      window.clearTimeout(fallbackTimer);
      window.removeEventListener(SPLASH_EXIT_EVENT, begin);
      tl.play();
      imgSettle.play();
    };

    let tl: gsap.core.Timeline;
    let imgSettle: gsap.core.Tween;

    const ctx = gsap.context(() => {
      // Entrance choreography — built paused, released when the splash hands over.
      tl = gsap.timeline({ defaults: { ease: "power3.out" }, paused: true });
      tl.fromTo(
        ".hero-eyebrow",
        { autoAlpha: 0, y: 22 },
        { autoAlpha: 1, y: 0, duration: 0.8 }
      )
        .fromTo(
          ".hero-line-inner",
          { yPercent: 112 },
          { yPercent: 0, duration: 1.15, ease: "power4.out", stagger: 0.14 },
          "-=0.45"
        )
        .fromTo(
          ".hero-sub",
          { autoAlpha: 0, y: 22 },
          { autoAlpha: 1, y: 0, duration: 0.85 },
          "-=0.6"
        )
        .fromTo(
          ".hero-cta > *",
          { autoAlpha: 0, y: 18 },
          { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.09 },
          "-=0.5"
        )
        .fromTo(".hero-meta", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.9 }, "-=0.35")
        .fromTo(".hero-cue", { autoAlpha: 0 }, { autoAlpha: 1, duration: 1 }, "-=0.4");

      // Cinematic image settle on reveal …
      imgSettle = gsap.fromTo(
        imgRef.current,
        { scale: 1.16 },
        { scale: 1.07, duration: 2.4, ease: "power2.out", paused: true }
      );

      // … plus a slow scrubbed parallax while scrolling away (independent of splash).
      gsap.fromTo(
        imgRef.current,
        { yPercent: -5 },
        {
          yPercent: 5,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    }, sectionRef);

    const splashEl =
      typeof document !== "undefined" ? document.getElementById("splash") : null;
    const splashStillUp =
      !!splashEl && getComputedStyle(splashEl).display !== "none";

    if (splashStillUp) {
      window.addEventListener(SPLASH_EXIT_EVENT, begin);
      // Safety net: never leave the hero hidden if the event never arrives.
      fallbackTimer = window.setTimeout(begin, 2400);
    } else {
      begin();
    }

    return () => {
      window.clearTimeout(fallbackTimer);
      window.removeEventListener(SPLASH_EXIT_EVENT, begin);
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden bg-charcoal"
    >
      <div className="absolute inset-0">
        <div ref={imgRef} className="absolute inset-0 will-change-transform">
          <Image
            src="/images/hero.jpg"
            alt="Close-up beauty portrait with soft professional makeup"
            fill
            preload={true}
            sizes="100vw"
            className="object-cover object-[68%_center] md:object-[center_32%]"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/85 via-charcoal/45 to-charcoal/15" />
        <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-b from-transparent to-ivory" />
      </div>

      <div className="container-x relative z-10 pt-36 pb-20 md:pb-24">
        <p className="hero-eyebrow eyebrow text-nude">Anumz Beauty Salon</p>

        <h1 className="mt-6 font-serif text-[clamp(2.9rem,8vw,6rem)] leading-[1.02] font-medium text-ivory">
          <span className="block overflow-hidden pb-1">
            <span className="hero-line-inner block">Your Beauty,</span>
          </span>
          <span className="block overflow-hidden pb-1">
            <span className="hero-line-inner block">
              <em className="font-light italic text-nude">Our Artistry</em>
            </span>
          </span>
        </h1>

        <p className="hero-sub mt-7 max-w-md text-base leading-relaxed font-light tracking-wide text-cream/90 md:text-lg">
          Where beauty, confidence and self-care come together.
        </p>

        <div className="hero-cta mt-10 flex flex-wrap items-center gap-4">
          <a href="#contact" className="btn btn-light">
            Book an Appointment
          </a>
          <a href="#services" className="btn btn-outline-light">
            Explore Services
          </a>
        </div>

        <div className="hero-meta mt-16 flex flex-wrap items-center gap-x-10 gap-y-3 border-t border-ivory/20 pt-6 text-[13px] tracking-wide text-cream/85 md:text-sm">
          <a
            href="#location-map"
            aria-label={`View our location on the map — ${AREA_SHORT}`}
            className="inline-flex items-center gap-2 transition-colors duration-300 hover:text-ivory"
          >
            <MapPin size={15} strokeWidth={1.5} className="text-nude" />
            {AREA_SHORT}
          </a>
          <a
            href={PHONE_TEL}
            className="inline-flex items-center gap-2 transition-colors hover:text-ivory"
          >
            <Phone size={15} strokeWidth={1.5} className="text-nude" />
            {PHONE_DISPLAY}
          </a>
          <span className="hidden sm:inline">Open Daily · See Hours Below</span>
        </div>
      </div>

      <span
        aria-hidden="true"
        className="hero-cue absolute right-8 bottom-24 hidden h-16 w-px bg-gradient-to-b from-transparent via-ivory/70 to-transparent opacity-0 lg:block"
      />
    </section>
  );
}
