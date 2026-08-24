"use client";

import Image from "next/image";
import { motion, type Variants } from "framer-motion";
import { MapPin, Phone } from "lucide-react";
import { AREA_SHORT, PHONE_DISPLAY, PHONE_TEL } from "@/lib/data";
import { EASE } from "./Reveal";

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.14, delayChildren: 0.25 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
};

function MaskedLine({ children }: { children: React.ReactNode }) {
  return (
    <span className="block overflow-hidden pb-1">
      <motion.span
        className="block"
        variants={{
          hidden: { y: "110%" },
          visible: { y: 0, transition: { duration: 1, ease: EASE } },
        }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden bg-charcoal">
      <div className="absolute inset-0">
        <Image
          src="/images/hero.jpg"
          alt="Close-up beauty portrait with soft professional makeup"
          fill
          preload={true}
          sizes="100vw"
          className="object-cover object-[68%_center] md:object-[center_32%]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/85 via-charcoal/45 to-charcoal/15" />
        <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-b from-transparent to-ivory" />
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="visible"
        className="container-x relative z-10 pt-36 pb-20 md:pb-24"
      >
        <motion.p
          variants={item}
          className="eyebrow text-nude"
        >
          Anumz Beauty Salon
        </motion.p>

        <h1 className="mt-6 font-serif text-[clamp(2.9rem,8vw,6rem)] leading-[1.02] font-medium text-ivory">
          <MaskedLine>Your Beauty,</MaskedLine>
          <MaskedLine>
            <em className="font-light italic text-nude">Our Artistry</em>
          </MaskedLine>
        </h1>

        <motion.p
          variants={item}
          className="mt-7 max-w-md text-base leading-relaxed font-light tracking-wide text-cream/90 md:text-lg"
        >
          Where beauty, confidence and self-care come together.
        </motion.p>

        <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-4">
          <a href="#contact" className="btn btn-light">
            Book an Appointment
          </a>
          <a href="#services" className="btn btn-outline-light">
            Explore Services
          </a>
        </motion.div>

        <motion.div
          variants={item}
          className="mt-16 flex flex-wrap items-center gap-x-10 gap-y-3 border-t border-ivory/20 pt-6 text-[13px] tracking-wide text-cream/85 md:text-sm"
        >
          <span className="inline-flex items-center gap-2">
            <MapPin size={15} strokeWidth={1.5} className="text-nude" />
            {AREA_SHORT}
          </span>
          <a href={PHONE_TEL} className="inline-flex items-center gap-2 transition-colors hover:text-ivory">
            <Phone size={15} strokeWidth={1.5} className="text-nude" />
            {PHONE_DISPLAY}
          </a>
          <span className="hidden sm:inline">Open Daily · See Hours Below</span>
        </motion.div>
      </motion.div>

      <motion.span
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        className="absolute right-8 bottom-24 hidden h-16 w-px bg-gradient-to-b from-transparent via-ivory/70 to-transparent lg:block"
      />
    </section>
  );
}
