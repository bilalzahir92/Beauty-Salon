import { Clock, MapPin, Phone } from "lucide-react";
import Reveal from "./Reveal";
import {
  AREA_SHORT,
  BUSINESS_NAME,
  NAV_LINKS,
  PHONE_DISPLAY,
  PHONE_TEL,
} from "@/lib/data";

export default function Footer() {
  return (
    <footer className="bg-charcoal pt-20 pb-10 text-cream">
      <Reveal>
        <div className="container-x">
        <div className="grid gap-12 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <a href="#home" className="inline-flex flex-col leading-none text-ivory">
              <span className="font-serif text-2xl font-semibold tracking-[0.22em]">
                ANUMZ
              </span>
              <span className="mt-1.5 text-[9px] font-semibold tracking-[0.42em] uppercase opacity-70">
                Beauty Salon
              </span>
            </a>
            <p className="mt-6 max-w-xs text-sm leading-relaxed font-light text-cream/65">
              A refined beauty experience designed around confidence, care and you.
            </p>
          </div>

          <nav aria-label="Footer" className="md:col-span-3">
            <h2 className="text-[11px] font-semibold tracking-[0.3em] text-nude uppercase">
              Explore
            </h2>
            <ul className="mt-6 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm tracking-wide text-cream/70 transition-colors hover:text-ivory"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <h2 className="text-[11px] font-semibold tracking-[0.3em] text-nude uppercase">
              Contact
            </h2>
            <ul className="mt-6 space-y-4 text-sm tracking-wide text-cream/70">
              <li>
                <a
                  href={PHONE_TEL}
                  className="inline-flex items-center gap-3 transition-colors hover:text-ivory"
                >
                  <Phone size={15} strokeWidth={1.5} className="text-nude" />
                  {PHONE_DISPLAY}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={15} strokeWidth={1.5} className="mt-1 shrink-0 text-nude" />
                {AREA_SHORT}
              </li>
              <li>
                <a
                  href="#hours"
                  className="inline-flex items-center gap-3 transition-colors hover:text-ivory"
                >
                  <Clock size={15} strokeWidth={1.5} className="text-nude" />
                  Opening Hours
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-ivory/10 pt-8 text-xs tracking-wide text-cream/45 sm:flex-row">
          <p>© 2026 {BUSINESS_NAME}. All rights reserved.</p>
          <p className="font-serif italic">Crafted with care</p>
        </div>

        <p className="mt-6 text-center text-[11px] leading-relaxed tracking-wide text-cream/40">
          Demo Website Concept — Business details shown for demonstration
          purposes.
        </p>
        </div>
      </Reveal>
    </footer>
  );
}
