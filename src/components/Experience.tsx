import Image from "next/image";
import { BadgeCheck, Gem, Flower2, UserRoundCheck } from "lucide-react";
import Reveal from "./Reveal";
import Parallax from "./Parallax";

const BENEFITS = [
  {
    icon: BadgeCheck,
    title: "Professional Beauty Care",
  },
  {
    icon: UserRoundCheck,
    title: "Personalized Experience",
  },
  {
    icon: Flower2,
    title: "Relaxing Environment",
  },
  {
    icon: Gem,
    title: "Attention to Detail",
  },
];

export default function Experience() {
  return (
    <section className="bg-charcoal text-ivory">
      <div className="grid lg:min-h-[92vh] lg:grid-cols-2">
        <div className="flex items-center py-24 md:py-32 lg:py-0">
          <div className="container-x max-w-xl lg:px-16 xl:px-20">
            <Reveal>
              <p className="eyebrow text-nude">The Anumz Experience</p>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-6 font-serif text-[clamp(2.4rem,5vw,4rem)] leading-[1.06] font-medium">
                Your Time.
                <br />
                Your Beauty.
                <br />
                <em className="font-light text-nude italic">Your Moment.</em>
              </h2>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-7 max-w-md text-[15px] leading-relaxed font-light text-cream/80 md:text-base">
                Step away from the rush of the day. Soft light, calm hands and
                honest care — every appointment is shaped around you, unhurried
                and entirely your own.
              </p>
            </Reveal>

            <div className="mt-12 grid grid-cols-1 gap-x-10 sm:grid-cols-2">
              {BENEFITS.map((benefit, i) => (
                <Reveal key={benefit.title} delay={0.1 + i * 0.08}>
                  <div className="flex items-center gap-4 border-t border-ivory/15 py-5">
                    <benefit.icon size={19} strokeWidth={1.25} className="shrink-0 text-nude" />
                    <span className="text-sm font-medium tracking-wide">{benefit.title}</span>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.3}>
              <a href="#contact" className="btn btn-light mt-10">
                Book Your Visit
              </a>
            </Reveal>
          </div>
        </div>

        <div className="relative min-h-[380px] overflow-hidden sm:min-h-[480px] lg:min-h-full">
          <Parallax amount={5} className="absolute -inset-y-[7%] inset-x-0">
            <Image
              src="/images/experience.jpg"
              alt="Warm candlelit salon setting prepared for a relaxing treatment"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </Parallax>
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal/35 to-transparent max-lg:bg-gradient-to-t" />
        </div>
      </div>
    </section>
  );
}
