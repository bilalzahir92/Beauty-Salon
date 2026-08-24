import { BadgeCheck, Gem, HeartHandshake, Sparkles } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

const FEATURES = [
  {
    number: "01",
    icon: BadgeCheck,
    title: "Professional Care",
    text: "Skilled hands, trusted products and hygienic practice in every service.",
  },
  {
    number: "02",
    icon: HeartHandshake,
    title: "Personalized Beauty",
    text: "Looks shaped around your features, your style and your comfort.",
  },
  {
    number: "03",
    icon: Sparkles,
    title: "Relaxing Experience",
    text: "A calm, unhurried space where your appointment truly feels yours.",
  },
  {
    number: "04",
    icon: Gem,
    title: "Attention to Detail",
    text: "The small finishing touches that make all the difference.",
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why" className="scroll-mt-24 bg-ivory py-24 md:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="Why Choose Anumz"
          align="center"
          title={
            <>
              Why <em className="font-light text-mocha italic">Anumz</em>
            </>
          }
        />

        <div className="mt-16 grid grid-cols-1 gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature, i) => (
            <Reveal key={feature.number} delay={i * 0.09}>
              <div className="group border-t border-sand pt-7 transition-transform duration-500 hover:-translate-y-1.5">
                <div className="flex items-start justify-between">
                  <span className="font-serif text-[2rem] leading-none font-light italic text-taupe transition-colors duration-500 group-hover:text-mocha">
                    {feature.number}
                  </span>
                  <span className="grid h-12 w-12 place-items-center rounded-full border border-sand text-taupe transition-colors duration-500 group-hover:border-nude group-hover:text-mocha">
                    <feature.icon size={18} strokeWidth={1.25} />
                  </span>
                </div>
                <h3 className="mt-8 font-serif text-xl font-medium text-charcoal">
                  {feature.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-charcoal/65">
                  {feature.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
