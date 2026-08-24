"use client";

import { useLayoutEffect, useRef, useSyncExternalStore } from "react";
import { Clock } from "lucide-react";
import Reveal from "./Reveal";
import { PHONE_DISPLAY, PHONE_TEL, WEEK_SCHEDULE } from "@/lib/data";
import { gsap, initGsap, prefersReducedMotion } from "@/lib/gsap";

const noopSubscribe = () => () => {};

export default function OpeningHours() {
  const listRef = useRef<HTMLUListElement>(null);

  // Client-only value; -1 during SSR so no day is pre-highlighted.
  const todayIndex = useSyncExternalStore(
    noopSubscribe,
    () => (new Date().getDay() + 6) % 7,
    () => -1
  );

  useLayoutEffect(() => {
    initGsap();
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hours-row",
        { autoAlpha: 0, y: 22 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.7,
          ease: "power3.out",
          stagger: 0.06,
          scrollTrigger: { trigger: listRef.current, start: "top 85%", once: true },
        }
      );
    }, listRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="hours" className="scroll-mt-24 bg-charcoal py-24 text-ivory md:py-32">
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <Reveal>
            <span className="grid h-14 w-14 place-items-center rounded-full border border-nude/40 text-nude">
              <Clock size={22} strokeWidth={1.25} />
            </span>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-7 font-serif text-[clamp(2.1rem,4.2vw,3.4rem)] leading-[1.1] font-medium">
              Opening <em className="font-light text-nude italic">Hours</em>
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 max-w-md text-[15px] leading-relaxed font-light text-cream/75 md:text-base">
              Plan a visit at a time that suits you. Timings can vary on occasion,
              so we recommend calling ahead to confirm before you come.
            </p>
          </Reveal>
          <Reveal delay={0.24}>
            <a href={PHONE_TEL} className="btn btn-outline-light mt-9">
              Call {PHONE_DISPLAY}
            </a>
          </Reveal>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <ul
            ref={listRef}
            className="divide-y divide-ivory/10 border-y border-ivory/10"
          >
            {WEEK_SCHEDULE.map((entry, i) => {
              const isToday = i === todayIndex;
              return (
                <li
                  key={entry.day}
                  aria-current={isToday ? "date" : undefined}
                  className={`hours-row flex items-start justify-between gap-x-8 gap-y-2 px-3 py-4 transition-colors sm:flex-row sm:items-center sm:px-4 ${
                    isToday
                      ? "border-l-2 border-l-rose bg-ivory/[0.06]"
                      : "border-l-2 border-l-transparent"
                  }`}
                >
                  <span className="flex items-center gap-3 pt-0.5 sm:pt-0">
                    <span
                      className={`text-sm font-semibold tracking-[0.12em] sm:text-[15px] ${
                        isToday ? "text-ivory" : "text-cream/80"
                      }`}
                    >
                      {entry.day}
                    </span>
                    {isToday && (
                      <span className="rounded-full bg-rose px-2.5 py-1 text-[9px] font-bold tracking-[0.22em] text-charcoal uppercase">
                        Today
                      </span>
                    )}
                  </span>
                  <span className="text-right">
                    {entry.slots.map((slot) => (
                      <span
                        key={slot}
                        className={`block text-[13px] leading-relaxed tracking-wide ${
                          isToday ? "text-cream" : "text-cream/70"
                        }`}
                      >
                        {slot}
                      </span>
                    ))}
                    {entry.note && (
                      <span className="mt-1 block text-[11px] italic text-cream/50">
                        {entry.note}
                      </span>
                    )}
                  </span>
                </li>
              );
            })}
          </ul>
          <Reveal delay={0.1}>
            <p className="mt-5 text-xs leading-relaxed text-cream/55 italic">
              Timings shown exactly as listed by the salon. If our split schedule
              changes, this page will be updated accordingly.
            </p>
          </Reveal>
        </div>
      </div>

      <p className="sr-only">
        Opening hours for Anumz Beauty Salon: Monday through Sunday,
        {" "}12:00 AM to 9:00 AM and 12:00 PM to 12:00 AM.
        Tuesday and Wednesday hours might differ.
      </p>
    </section>
  );
}
