import { Clock, MapPin, Navigation, Phone } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import AppointmentForm from "./AppointmentForm";
import MapSection from "./MapSection";
import {
  ADDRESS_LINES,
  AREA_SHORT,
  MAPS_URL,
  PHONE_DISPLAY,
  PHONE_TEL,
} from "@/lib/data";

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 bg-ivory py-24 md:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="Get in Touch"
          align="center"
          title={
            <>
              Visit <em className="font-light text-mocha italic">Anumz</em>
            </>
          }
        />

        <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="space-y-6 lg:col-span-5">
            <Reveal>
              <div className="rounded-sm border border-sand bg-white/70 p-8">
                <span className="grid h-12 w-12 place-items-center rounded-full border border-sand text-taupe">
                  <Phone size={18} strokeWidth={1.25} />
                </span>
                <h3 className="mt-5 text-[11px] font-semibold tracking-[0.26em] text-taupe uppercase">
                  Phone
                </h3>
                <a
                  href={PHONE_TEL}
                  className="mt-2 block font-serif text-2xl font-medium text-charcoal transition-colors hover:text-mocha"
                >
                  {PHONE_DISPLAY}
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="rounded-sm border border-sand bg-white/70 p-8">
                <span className="grid h-12 w-12 place-items-center rounded-full border border-sand text-taupe">
                  <MapPin size={18} strokeWidth={1.25} />
                </span>
                <h3 className="mt-5 text-[11px] font-semibold tracking-[0.26em] text-taupe uppercase">
                  Location
                </h3>
                <address className="mt-2 text-sm leading-relaxed not-italic tracking-wide text-charcoal/80">
                  <strong className="block font-semibold text-charcoal">Anumz Beauty Salon</strong>
                  {ADDRESS_LINES.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline-dark mt-7 px-6! py-3! text-[10px]!"
                >
                  <Navigation size={13} strokeWidth={1.75} />
                  Get Directions
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.16}>
              <div className="rounded-sm border border-sand bg-white/70 p-8">
                <span className="grid h-12 w-12 place-items-center rounded-full border border-sand text-taupe">
                  <Clock size={18} strokeWidth={1.25} />
                </span>
                <h3 className="mt-5 text-[11px] font-semibold tracking-[0.26em] text-taupe uppercase">
                  Hours
                </h3>
                <p className="mt-2 text-sm leading-relaxed tracking-wide text-charcoal/80">
                  Open daily · two sittings
                  <br />
                  <a href="#hours" className="font-semibold text-espresso underline underline-offset-4 hover:text-mocha">
                    See full opening hours
                  </a>
                </p>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="lg:col-span-7">
            <AppointmentForm />
          </Reveal>
        </div>

        <MapSection />

        <p className="sr-only">
          Anumz Beauty Salon, {AREA_SHORT}. Call {PHONE_DISPLAY}.
        </p>
      </div>
    </section>
  );
}
