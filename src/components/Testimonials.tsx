"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { TESTIMONIALS } from "@/lib/data";

export default function Testimonials() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const updateArrows = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 8);
    setCanNext(el.scrollLeft < el.scrollWidth - el.clientWidth - 8);
  }, []);

  useEffect(() => {
    updateArrows();
    window.addEventListener("resize", updateArrows);
    return () => window.removeEventListener("resize", updateArrows);
  }, [updateArrows]);

  const scrollByCard = (dir: 1 | -1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-card]");
    const amount = card ? card.offsetWidth + 24 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * amount, behavior: "smooth" });
  };

  return (
    <section id="reviews" className="scroll-mt-24 bg-ivory py-24 md:py-32">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeading
            eyebrow="Kind Words"
            title={
              <>
                What Our <em className="font-light text-mocha italic">Clients Say</em>
              </>
            }
          />
          <Reveal delay={0.15}>
            <div className="flex gap-3 pb-1">
              <button
                type="button"
                onClick={() => scrollByCard(-1)}
                disabled={!canPrev}
                aria-label="Previous reviews"
                className="grid h-12 w-12 place-items-center rounded-full border border-charcoal/25 text-charcoal transition-all hover:bg-charcoal hover:text-ivory disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-charcoal"
              >
                <ChevronLeft size={20} strokeWidth={1.5} />
              </button>
              <button
                type="button"
                onClick={() => scrollByCard(1)}
                disabled={!canNext}
                aria-label="Next reviews"
                className="grid h-12 w-12 place-items-center rounded-full border border-charcoal/25 text-charcoal transition-all hover:bg-charcoal hover:text-ivory disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-charcoal"
              >
                <ChevronRight size={20} strokeWidth={1.5} />
              </button>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.2}>
          <p className="mt-4 text-xs tracking-wide text-taupe italic md:text-sm">
            Sample reviews shown for preview — genuine client reviews will be featured here soon.
          </p>
        </Reveal>

        <Reveal delay={0.25}>
          <div
            ref={scrollerRef}
            onScroll={updateArrows}
            className="scrollbar-hide -mx-5 mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-4 sm:-mx-8 sm:px-8 lg:-mx-12 lg:px-12"
            tabIndex={0}
            aria-label="Client testimonials carousel"
          >
            {TESTIMONIALS.map((t) => (
              <article
                key={t.name}
                data-card
                className="flex w-[85vw] max-w-[420px] shrink-0 snap-start flex-col justify-between rounded-sm border border-sand bg-white/60 p-7 sm:w-[calc((100%-1.5rem)/2)] sm:max-w-none sm:p-9 lg:w-[calc((100%-3rem)/3)]"
              >
                <div>
                  <div className="flex gap-1" aria-label={`Rated ${t.rating} out of 5`}>
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} size={13} className="fill-taupe text-taupe" aria-hidden="true" />
                    ))}
                  </div>
                  <blockquote className="mt-6 font-serif text-[1.35rem] leading-[1.45] font-light text-espresso italic">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                </div>
                <footer className="mt-8 flex items-center gap-4 border-t border-sand pt-6">
                  <span
                    aria-hidden="true"
                    className="grid h-11 w-11 place-items-center rounded-full bg-sand font-serif text-base font-medium text-mocha"
                  >
                    {t.name.charAt(0)}
                  </span>
                  <span>
                    <span className="block text-sm font-semibold tracking-wide text-charcoal">
                      {t.name}
                    </span>
                    <span className="block text-[10px] font-medium tracking-[0.26em] text-taupe uppercase">
                      Sample review
                    </span>
                  </span>
                </footer>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
