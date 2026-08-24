import { Phone } from "lucide-react";
import Reveal from "./Reveal";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/data";

export default function AppointmentCTA() {
  return (
    <section className="bg-rose py-20 text-charcoal md:py-28">
      <div className="container-x mx-auto max-w-2xl text-center">
        <Reveal>
          <p className="eyebrow justify-center text-espresso/80">Anumz Beauty Salon</p>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="mt-5 font-serif text-[clamp(2.1rem,4.6vw,3.5rem)] leading-[1.1] font-medium">
            Ready for Your <em className="font-light italic">Beauty Moment?</em>
          </h2>
        </Reveal>
        <Reveal delay={0.16}>
          <p className="mx-auto mt-5 max-w-md text-[15px] leading-relaxed text-espresso/85 md:text-base">
            Book your appointment and let us take care of the rest.
          </p>
        </Reveal>
        <Reveal delay={0.24}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a href={PHONE_TEL} className="btn btn-dark">
              <Phone size={15} strokeWidth={1.75} />
              Call {PHONE_DISPLAY}
            </a>
            <a href="#contact" className="btn btn-outline-dark border-charcoal/60 hover:border-charcoal">
              Book an Appointment
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
