"use client";

import { Fragment, useLayoutEffect, useRef } from "react";
import { gsap, initGsap, prefersReducedMotion } from "@/lib/gsap";

/**
 * Fired the moment the splash begins handing the stage back to the site,
 * so entrance animations (e.g. the hero) start underneath the lift.
 */
export const SPLASH_EXIT_EVENT = "anumz:splash-exit";

/*
 * Module-scope flag: lives only for the lifetime of the document, so it
 * resets naturally on every real reload (F5 / Ctrl+R) — the splash always
 * replays after refresh. No localStorage/sessionStorage flags are used.
 * (A second invocation in React StrictMode simply skips straight to done.)
 */
let hasPlayedThisLoad = false;
let scrollLocked = false;
let savedBodyPadding = "";

function lockScroll() {
  if (scrollLocked) return;
  scrollLocked = true;
  const gap = window.innerWidth - document.documentElement.clientWidth;
  document.documentElement.style.overflow = "hidden";
  savedBodyPadding = document.body.style.paddingRight;
  if (gap > 0) document.body.style.paddingRight = `${gap}px`;
}

/** Idempotent: safe to call from every exit path (and twice). */
function unlockScroll() {
  if (!scrollLocked) return;
  scrollLocked = false;
  // Nothing else in the app writes to <html> overflow, so clearing is safe
  // and immune to stale saved values across StrictMode remounts.
  document.documentElement.style.overflow = "";
  document.body.style.paddingRight = savedBodyPadding;
  savedBodyPadding = "";
}

function Word({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  return (
    <span className={className}>
      {text.split("").map((ch, i) => (
        <Fragment key={i}>
          <span
            aria-hidden="true"
            className="splash-letter inline-block will-change-transform"
          >
            {ch}
          </span>
        </Fragment>
      ))}
    </span>
  );
}

export default function SplashScreen() {
  const rootRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    initGsap();

    // Every full reload starts from the very top, before any GSAP
    // measurement or animation takes place.
    if (window.scrollY > 0) window.scrollTo(0, 0);

    const root = rootRef.current;
    if (!root) return;

    const revealSite = () =>
      window.dispatchEvent(new Event(SPLASH_EXIT_EVENT));

    /** Single finishing routine used by every exit path. */
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      window.clearTimeout(stallGuard);
      root.style.display = "none";
      unlockScroll();
      revealSite();
    };

    // Safety net: if the rAF-driven timeline ever stalls (e.g. a background
    // tab throttling requestAnimationFrame), never leave scroll locked.
    const stallGuard = window.setTimeout(finish, 6000);

    // StrictMode double-effect (or any repeat mount within this page load):
    // never replay — just make sure the overlay is gone and the site is live.
    if (hasPlayedThisLoad) {
      gsap.set(root, { autoAlpha: 0, display: "none" });
      finish();
      return;
    }

    // Declared BEFORE use — no TDZ hazards.
    const ctx = gsap.context(() => {
      if (prefersReducedMotion()) {
        hasPlayedThisLoad = true;
        lockScroll();
        // Reduced motion: complete logo visible immediately,
        // readable briefly, then one short simple fade.
        gsap.to(root, {
          autoAlpha: 0,
          delay: 0.9,
          duration: 0.45,
          ease: "power1.out",
          onComplete: finish,
        });
        return;
      }

      hasPlayedThisLoad = true;
      lockScroll();

      /*
       * Exact sequence (~3.0s total):
       *   0.00–0.25  static ivory background, nothing moves
       *   0.25–1.20  A→N→U→M→Z appear one-by-one and STAY visible
       *   1.05–2.00  hairline draws; B-E-A-U-T-Y  S-A-L-O-N letter-by-letter
       *   2.00–2.50  HOLD — complete "ANUMZ BEAUTY SALON" clearly readable
       *   2.50–3.10  logo rises 18px + fades, curtain fades, hero beneath
       */
      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        onComplete: finish,
      });

      // STEP 1 — ANUMZ, letter by letter (letters never disappear).
      tl.fromTo(
        ".splash-name .splash-letter",
        { autoAlpha: 0, y: 15, scale: 0.97 },
        { autoAlpha: 1, y: 0, scale: 1, duration: 0.5, stagger: 0.11 },
        0.25
      )
        // STEP 2 — BEAUTY SALON, faster letter cascade.
        .fromTo(
          ".splash-rule",
          { scaleX: 0 },
          { scaleX: 1, duration: 0.45, ease: "power2.out" },
          1.0
        )
        .fromTo(
          ".splash-sub .splash-letter",
          { autoAlpha: 0, y: 15 },
          { autoAlpha: 1, y: 0, duration: 0.36, stagger: 0.06 },
          1.05
          // STEP 3 — implicit hold: nothing moves until 2.5.
        )
        // STEP 4 — cinematic exit: rise + fade together.
        .add(revealSite, 2.5)
        .to(
          ".splash-inner",
          { y: -18, autoAlpha: 0, duration: 0.6, ease: "power2.inOut" },
          2.5
        )
        .to(root, { autoAlpha: 0, duration: 0.6, ease: "power2.inOut" }, 2.5);
    }, root);

    return () => {
      ctx.revert();
      // If we ever unmount mid-sequence (HMR, route change), guarantee the
      // page is scrollable again.
      finish();
    };
  }, []);

  return (
    <div
      ref={rootRef}
      id="splash"
      aria-label="Anumz Beauty Salon"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-ivory"
    >
      <div className="splash-inner flex w-full max-w-[85vw] flex-col items-center px-6 text-center sm:max-w-md">
        <p
          aria-label="ANUMZ"
          className="splash-name font-serif text-[clamp(2.75rem,9vw,5rem)] leading-none font-light tracking-[0.08em] text-charcoal"
        >
          <Word text="ANUMZ" />
        </p>
        <span
          aria-hidden="true"
          className="splash-rule mt-6 block h-px w-24 origin-center bg-taupe/50 sm:w-28"
        />
        <p
          aria-label="Beauty Salon"
          className="splash-sub mt-6 font-sans text-[10px] font-semibold tracking-[0.42em] text-mocha uppercase sm:text-[11px] sm:tracking-[0.5em]"
        >
          <Word text="BEAUTY" />{" "}
          <Word text="SALON" />
        </p>
      </div>
      {/* Without JavaScript the site must remain reachable. */}
      <noscript>
        <style>{`#splash{display:none !important}`}</style>
      </noscript>
    </div>
  );
}
