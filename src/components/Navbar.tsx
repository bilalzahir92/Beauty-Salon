"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import { NAV_LINKS, PHONE_DISPLAY, PHONE_TEL } from "@/lib/data";
import { EASE } from "./Reveal";

const SECTION_IDS = NAV_LINKS.map((l) => l.href.slice(1));

function Wordmark({ tone }: { tone: "light" | "dark" }) {
  return (
    <a
      href="#home"
      aria-label="Anumz Beauty Salon — home"
      className={`flex flex-col leading-none transition-colors duration-500 ${
        tone === "light" ? "text-ivory" : "text-charcoal"
      }`}
    >
      <span className="font-serif text-[1.35rem] font-semibold tracking-[0.22em] md:text-[1.5rem]">
        ANUMZ
      </span>
      <span className="mt-1 text-[8px] font-semibold uppercase tracking-[0.42em] opacity-70">
        Beauty Salon
      </span>
    </a>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const burgerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    const burger = burgerRef;
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
      burger.current?.focus();
    };
  }, [open]);

  const closeMenu = useCallback(() => setOpen(false), []);

  const tone: "light" | "dark" = scrolled || open ? "dark" : "light";

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled && !open
            ? "border-b border-sand/80 bg-ivory/90 py-2 shadow-[0_10px_40px_-18px_rgba(38,33,29,0.25)] backdrop-blur-md"
            : "bg-transparent py-4"
        }`}
      >
        <div className="container-x flex items-center justify-between gap-4">
          <Wordmark tone={tone} />

          <nav
            aria-label="Primary"
            className="hidden items-center gap-8 lg:flex"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                data-active={active === link.href.slice(1)}
                className={`nav-link text-[12.5px] font-medium tracking-[0.14em] uppercase transition-colors duration-500 ${
                  tone === "light"
                    ? "text-ivory/85 hover:text-ivory"
                    : "text-charcoal/70 hover:text-charcoal"
                } ${active === link.href.slice(1) && tone !== "light" ? "text-charcoal" : ""}`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            {/* Wrapper owns visibility: the unlayered .btn display rule would
                otherwise override the layered `hidden` utility. */}
            <span className="hidden lg:block">
              <a href="#contact" className="btn btn-dark px-6! py-3!">
                Book Appointment
              </a>
            </span>
            <button
              ref={burgerRef}
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label="Open menu"
              className={`grid h-11 w-11 place-items-center rounded-full border transition-colors duration-500 lg:hidden ${
                tone === "light"
                  ? "border-ivory/40 text-ivory"
                  : "border-charcoal/20 text-charcoal"
              }`}
            >
              <Menu size={19} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              onClick={closeMenu}
              aria-hidden="true"
              className="fixed inset-0 z-[60] bg-charcoal/45 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              key="panel"
              id="mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Site menu"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.5, ease: EASE }}
              className="fixed inset-y-0 right-0 z-[70] flex w-[min(88vw,380px)] flex-col bg-ivory lg:hidden"
            >
              <div className="flex items-center justify-between border-b border-sand px-7 py-5">
                <span className="font-serif text-lg font-semibold tracking-[0.22em] text-charcoal">
                  ANUMZ
                </span>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={closeMenu}
                  aria-label="Close menu"
                  className="grid h-11 w-11 place-items-center rounded-full border border-charcoal/15 text-charcoal transition-colors hover:bg-cream"
                >
                  <X size={19} strokeWidth={1.5} />
                </button>
              </div>

              <nav aria-label="Mobile" className="flex flex-1 flex-col justify-center gap-1 px-7">
                {NAV_LINKS.map((link, i) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={closeMenu}
                    initial={{ opacity: 0, x: 28 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.15 + i * 0.06, duration: 0.55, ease: EASE }}
                    className={`border-b border-sand/70 py-4 font-serif text-[1.75rem] font-medium text-charcoal transition-colors hover:text-taupe ${
                      active === link.href.slice(1) ? "italic text-mocha" : ""
                    }`}
                  >
                    {link.label}
                  </motion.a>
                ))}
              </nav>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.5, ease: EASE }}
                className="space-y-4 px-7 pb-10"
              >
                <a href="#contact" onClick={closeMenu} className="btn btn-dark w-full">
                  Book Appointment
                </a>
                <a
                  href={PHONE_TEL}
                  className="flex items-center justify-center gap-2 text-sm font-medium tracking-wide text-espresso"
                >
                  <Phone size={15} strokeWidth={1.5} />
                  {PHONE_DISPLAY}
                </a>
              </motion.div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
