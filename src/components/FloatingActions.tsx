"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp, Phone } from "lucide-react";
import { PHONE_TEL } from "@/lib/data";
import { EASE } from "./Reveal";

export default function FloatingActions() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 640);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.45, ease: EASE }}
          className="fixed right-5 bottom-5 z-40 flex flex-col items-center gap-3"
        >
          <button
            type="button"
            onClick={scrollTop}
            aria-label="Back to top"
            className="grid h-11 w-11 place-items-center rounded-full border border-sand bg-ivory text-espresso shadow-lg transition-all duration-300 hover:bg-cream"
          >
            <ArrowUp size={17} strokeWidth={1.75} />
          </button>

          <a
            href={PHONE_TEL}
            aria-label={`Call Anumz Beauty Salon`}
            className="relative grid h-14 w-14 place-items-center rounded-full bg-charcoal text-ivory shadow-xl transition-colors duration-300 hover:bg-espresso"
          >
            <span
              aria-hidden="true"
              className="animate-soft-ping absolute inset-0 rounded-full bg-rose"
            />
            <Phone size={20} strokeWidth={1.5} className="relative" />
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
