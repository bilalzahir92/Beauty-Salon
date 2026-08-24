"use client";

import { useCallback, useLayoutEffect, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Plus, X } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import {
  GALLERY_FILTERS,
  GALLERY_ITEMS,
  type GalleryCategory,
} from "@/lib/data";
import { gsap, ScrollTrigger, initGsap, prefersReducedMotion } from "@/lib/gsap";

const RATIOS = [
  "aspect-[3/4]",
  "aspect-square",
  "aspect-[4/5]",
  "aspect-[3/4]",
  "aspect-square",
];

export default function Gallery() {
  const [filter, setFilter] = useState<GalleryCategory>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const gridRef = useRef<HTMLDivElement>(null);
  const skipInitialFilterRun = useRef(true);
  const touchStartX = useRef<number | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const items = useMemoItems(filter);

  /* ---- scroll reveal for the initially rendered grid ---- */
  useLayoutEffect(() => {
    initGsap();
    if (prefersReducedMotion()) {
      // CSS keeps .g-item visible in this mode; nothing to animate.
      return;
    }

    const ctx = gsap.context(() => {
      const figures = gsap.utils.toArray<HTMLElement>(".g-item");
      gsap.set(figures, { autoAlpha: 0, y: 30 });
      ScrollTrigger.batch(figures, {
        start: "top 90%",
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, {
            autoAlpha: 1,
            y: 0,
            duration: 0.75,
            ease: "power3.out",
            stagger: 0.07,
            overwrite: true,
          }),
      });
    }, gridRef);

    return () => ctx.revert();
  }, []);

  /* ---- smooth re-entrance whenever the filter changes ---- */
  useLayoutEffect(() => {
    if (skipInitialFilterRun.current) {
      skipInitialFilterRun.current = false;
      return;
    }
    if (prefersReducedMotion()) return;

    const figures = gridRef.current?.querySelectorAll<HTMLElement>(".g-item");
    if (!figures?.length) return;
    gsap.fromTo(
      figures,
      { autoAlpha: 0, y: 24 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.55,
        ease: "power2.out",
        stagger: 0.045,
        overwrite: true,
      }
    );
  }, [filter]);

  const close = useCallback(() => setLightboxIndex(null), []);
  const next = useCallback(
    () => setLightboxIndex((i) => (i === null ? i : (i + 1) % items.length)),
    [items.length]
  );
  const prev = useCallback(
    () =>
      setLightboxIndex((i) =>
        i === null ? i : (i - 1 + items.length) % items.length
      ),
    [items.length]
  );

  useEffect(() => {
    if (lightboxIndex === null) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") next();
      else if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [lightboxIndex, close, next, prev]);

  useEffect(() => {
    if (lightboxIndex !== null) closeBtnRef.current?.focus();
  }, [lightboxIndex]);

  const activeItem =
    lightboxIndex !== null && items[lightboxIndex] ? items[lightboxIndex] : null;

  return (
    <section id="gallery" className="scroll-mt-24 bg-cream py-24 md:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="Our Work"
          align="center"
          title={
            <>
              A Glimpse of <em className="font-light text-mocha italic">Beauty</em>
            </>
          }
          description="Moments from the salon — styles, treatments and quiet details we are proud of."
        />

        <Reveal delay={0.15}>
          <div
            role="group"
            aria-label="Filter gallery by category"
            className="mt-10 flex flex-wrap justify-center gap-2.5"
          >
            {GALLERY_FILTERS.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => selectFilter(cat)}
                aria-pressed={filter === cat}
                className={`rounded-full border px-5 py-2 text-[11px] font-semibold tracking-[0.22em] uppercase transition-all duration-300 ${
                  filter === cat
                    ? "border-charcoal bg-charcoal text-ivory"
                    : "border-charcoal/20 text-charcoal/70 hover:border-charcoal/50 hover:text-charcoal"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </Reveal>

        <div
          ref={gridRef}
          aria-live="polite"
          className="mt-12 columns-2 gap-4 sm:gap-5 lg:columns-2 xl:columns-4"
        >
          {items.map((item, index) => (
            <figure
              key={item.src}
              className="g-item mb-4 break-inside-avoid sm:mb-5"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(index)}
                aria-label={`View larger: ${item.alt}`}
                className="zoom-img group relative block w-full overflow-hidden rounded-sm focus-visible:outline-2"
              >
                <span className={`relative block w-full ${RATIOS[index % RATIOS.length]}`}>
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 50vw"
                    className="object-cover"
                  />
                  <span className="absolute inset-0 grid place-items-center bg-charcoal/0 transition-colors duration-500 group-hover:bg-charcoal/35">
                    <span className="grid h-12 w-12 scale-75 place-items-center rounded-full border border-ivory/80 text-ivory opacity-0 transition-all duration-500 group-hover:scale-100 group-hover:opacity-100">
                      <Plus size={18} strokeWidth={1.5} />
                    </span>
                  </span>
                </span>
              </button>
              <figcaption className="mt-2.5 flex items-baseline justify-between gap-3 px-0.5">
                <span className="truncate text-xs tracking-wide text-charcoal/60">
                  {item.alt}
                </span>
                <span className="shrink-0 text-[9px] font-semibold tracking-[0.28em] text-taupe uppercase">
                  {item.category}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            role="dialog"
            aria-modal="true"
            aria-label={`Gallery image ${lightboxIndex! + 1} of ${items.length}: ${activeItem.alt}`}
            className="fixed inset-0 z-[90] flex flex-col bg-charcoal/95 backdrop-blur-sm"
            onClick={(e) => {
              if (e.target === e.currentTarget) close();
            }}
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0].clientX;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return;
              const delta = e.changedTouches[0].clientX - touchStartX.current;
              if (Math.abs(delta) > 48) {
                if (delta < 0) next();
                else prev();
              }
              touchStartX.current = null;
            }}
          >
            <div className="flex items-center justify-between px-5 py-4 sm:px-8">
              <p className="text-[11px] font-semibold tracking-[0.3em] text-cream/60 uppercase">
                {lightboxIndex! + 1} / {items.length}
              </p>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={close}
                aria-label="Close gallery view"
                className="grid h-11 w-11 place-items-center rounded-full border border-ivory/35 text-ivory transition-colors hover:bg-ivory hover:text-charcoal"
              >
                <X size={19} strokeWidth={1.5} />
              </button>
            </div>

            <div
              className="relative flex flex-1 items-center justify-center overflow-hidden px-4 pb-2 sm:px-16"
              onClick={(e) => {
                if (e.target === e.currentTarget) close();
              }}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeItem.src}
                  initial={{ opacity: 0, scale: 1.015 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  className="relative h-[72vh] w-full max-w-4xl"
                >
                  <Image
                    src={activeItem.src}
                    alt={activeItem.alt}
                    fill
                    sizes="(min-width: 1024px) 60vw, 92vw"
                    className="object-contain"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            <p className="px-6 pb-2 text-center text-sm font-light tracking-wide text-cream/85">
              {activeItem.alt}
            </p>

            <div className="flex items-center justify-center gap-4 py-5">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous image"
                className="grid h-12 w-12 place-items-center rounded-full border border-ivory/35 text-ivory transition-colors hover:bg-ivory hover:text-charcoal"
              >
                <ChevronLeft size={20} strokeWidth={1.5} />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next image"
                className="grid h-12 w-12 place-items-center rounded-full border border-ivory/35 text-ivory transition-colors hover:bg-ivory hover:text-charcoal"
              >
                <ChevronRight size={20} strokeWidth={1.5} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );

  /** Switching filters closes the lightbox so the index stays valid. */
  function selectFilter(cat: GalleryCategory) {
    setFilter(cat);
    setLightboxIndex(null);
  }
}

function useMemoItems(filter: GalleryCategory) {
  return filter === "All"
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.category === filter);
}
