"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import Reveal from "./Reveal";
import Parallax from "./Parallax";
import { requestService } from "@/lib/utils";
import { gsap, initGsap, prefersReducedMotion } from "@/lib/gsap";

const INCLUDES = [
  "Bridal makeup that photographs beautifully",
  "Hair styling for the big day and every event",
  "Pre-bridal skin and beauty preparation",
  "A personalized plan built around your dates",
];

export default function Bridal() {
  const frameRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    initGsap();
    const frame = frameRef.current;
    if (!frame || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      // Cinematic curtain-style reveal …
      gsap.fromTo(
        frame,
        { clipPath: "inset(14% 9% 14% 9%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.5,
          ease: "power3.inOut",
          scrollTrigger: { trigger: frame, start: "top 82%", once: true },
        }
      );
      // … with a slow settle on the photograph itself.
      gsap.fromTo(
        frame.querySelector("[data-bridal-photo]"),
        { scale: 1.22 },
        {
          scale: 1.08,
          duration: 2,
          ease: "power2.out",
          scrollTrigger: { trigger: frame, start: "top 82%", once: true },
        }
      );
    }, frame);
    return () => ctx.revert();
  }, []);

  return (
    <section className="bg-sand py-24 md:py-32">
      <div className="container-x grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="relative order-2 lg:order-1 lg:col-span-6">
          <div
            aria-hidden="true"
            className="absolute -top-5 -left-5 hidden h-full w-full border border-taupe/40 md:block"
          />
          <div
            ref={frameRef}
            className="zoom-img relative aspect-[4/5] overflow-hidden rounded-sm will-change-[clip-path] sm:aspect-[5/4] lg:aspect-[4/5]"
          >
            <Parallax
              amount={4}
              className="absolute -inset-y-[6%] inset-x-0"
            >
              <span data-bridal-photo className="absolute inset-0 block">
                <Image
                  src="/images/bridal.jpg"
                  alt="Radiant bride with elegant bridal makeup and veil"
                  fill
                  sizes="(min-width: 1024px) 48vw, 100vw"
                  className="object-cover object-top"
                />
              </span>
            </Parallax>
          </div>
          <Reveal delay={0.25} className="absolute -bottom-7 left-6 bg-ivory px-7 py-5 shadow-lg sm:left-10">
            <p className="font-serif text-lg italic text-espresso sm:text-xl">
              &ldquo;Your once-in-a-lifetime look deserves undivided attention.&rdquo;
            </p>
          </Reveal>
        </div>

        <div className="order-1 lg:order-2 lg:col-span-5 lg:col-start-8">
          <Reveal>
            <p className="eyebrow text-taupe">Bridal at Anumz</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-5 font-serif text-[clamp(2.1rem,4.5vw,3.5rem)] leading-[1.1] font-medium text-charcoal">
              Bridal Beauty,
              <br />
              <em className="font-light text-mocha italic">Perfected</em>
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-7 max-w-lg text-[15px] leading-relaxed text-charcoal/75 md:text-base">
              Your wedding day deserves calm, care and artistry. From pre-bridal
              skin preparation to the final touch of makeup, we work around your
              dates, your outfit and your personal style — so you walk in relaxed
              and walk out glowing.
            </p>
          </Reveal>

          <ul className="mt-9 space-y-4">
            {INCLUDES.map((line, i) => (
              <Reveal key={line} delay={0.18 + i * 0.07}>
                <li className="flex items-start gap-4 text-sm tracking-wide text-charcoal/85 md:text-[15px]">
                  <span aria-hidden="true" className="mt-[9px] h-1 w-4 shrink-0 bg-taupe" />
                  {line}
                </li>
              </Reveal>
            ))}
          </ul>

          <Reveal delay={0.45}>
            <a
              href="#contact"
              onClick={() => requestService("Bridal Makeup")}
              className="btn btn-dark mt-11"
            >
              Discover Bridal Services
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
