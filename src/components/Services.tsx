"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { SERVICE_CATEGORIES } from "@/lib/data";
import { requestService } from "@/lib/utils";
import { gsap, ScrollTrigger, initGsap, prefersReducedMotion } from "@/lib/gsap";

const SPANS = [
  "md:col-span-7 md:row-span-2 min-h-[420px] md:min-h-[560px]",
  "md:col-span-5 min-h-[260px]",
  "md:col-span-5 min-h-[260px]",
  "md:col-span-4 min-h-[280px]",
  "sm:col-span-2 md:col-span-8 min-h-[280px]",
];

export default function Services() {
  const gridRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    initGsap();
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-service-card]");
      gsap.set(cards, { autoAlpha: 0, y: 44 });
      ScrollTrigger.batch(cards, {
        start: "top 88%",
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, {
            autoAlpha: 1,
            y: 0,
            duration: 0.9,
            ease: "power3.out",
            stagger: 0.12,
            overwrite: true,
          }),
      });
    }, gridRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="services" className="scroll-mt-24 bg-cream py-24 md:py-32">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeading
            eyebrow="Our Services"
            title={
              <>
                Beauty Services,
                <br />
                <em className="font-light text-mocha italic">Thoughtfully Curated</em>
              </>
            }
          />
          <Reveal delay={0.2} className="max-w-sm pb-1">
            <p className="text-sm leading-relaxed text-charcoal/65">
              Every service begins with a conversation. Call us or request an
              appointment and we will help you choose what suits you best.
            </p>
          </Reveal>
        </div>

        <div
          ref={gridRef}
          className="mt-14 grid auto-rows-min grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-12"
        >
          {SERVICE_CATEGORIES.map((category, i) => (
            <div key={category.id} className={`col-span-1 ${SPANS[i] ?? ""}`}>
              <a
                href="#contact"
                data-service-card
                onClick={() =>
                  requestService(category.name === "Beauty Care" ? "Threading" : category.items[0])
                }
                aria-label={`${category.name} services — request an appointment`}
                className="group relative block h-full w-full overflow-hidden rounded-sm bg-charcoal focus-visible:outline-2"
              >
                <Image
                  src={category.image}
                  alt={category.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 50vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/25 to-charcoal/10 transition-opacity duration-500 group-hover:opacity-95" />

                <span className="absolute top-5 right-5 grid h-11 w-11 place-items-center rounded-full border border-ivory/45 text-ivory transition-all duration-500 group-hover:border-ivory group-hover:bg-ivory group-hover:text-charcoal">
                  <ArrowUpRight size={17} strokeWidth={1.5} />
                </span>

                <span className="absolute inset-x-0 bottom-0 block p-6 md:p-8">
                  <span className="block text-[10px] font-semibold tracking-[0.34em] text-nude uppercase">
                    {String(i + 1).padStart(2, "0")} — {category.name}
                  </span>
                  <span className="mt-3 block font-serif text-2xl font-medium text-ivory md:text-[1.75rem]">
                    {category.name === "Hair"
                      ? "Hair Artistry"
                      : category.name === "Skin"
                        ? "Skin & Glow"
                        : category.name}
                  </span>
                  <span className="mt-2 hidden max-w-sm text-sm leading-relaxed text-cream/85 sm:block">
                    {category.blurb}
                  </span>
                  <span className="mt-3 block text-xs tracking-wide text-cream/70">
                    {category.items.join(" · ")}
                  </span>
                </span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
