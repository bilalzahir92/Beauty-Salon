import Image from "next/image";
import Reveal from "./Reveal";
import { BUSINESS_NAME } from "@/lib/data";

export default function About() {
  return (
    <section id="about" className="bg-ivory py-24 md:py-36">
      <div className="container-x grid items-center gap-14 lg:grid-cols-12 lg:gap-10 xl:gap-16">
        <div className="relative lg:col-span-5">
          <Reveal>
            <div className="zoom-img relative aspect-[4/5] overflow-hidden rounded-sm">
              <Image
                src="/images/about-main.jpg"
                alt="Client enjoying a relaxing hair wash at Anumz Beauty Salon"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={0.2} className="absolute -right-3 -bottom-8 w-[58%] sm:-right-6 md:w-[52%]">
            <div className="zoom-img relative aspect-square overflow-hidden rounded-sm border-[6px] border-ivory shadow-[0_24px_60px_-24px_rgba(38,33,29,0.4)]">
              <Image
                src="/images/about-accent.jpg"
                alt="Natural beauty portrait with soft, glowing skin"
                fill
                sizes="(min-width: 1024px) 22vw, 55vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <p className="mt-12 hidden text-[11px] font-medium tracking-[0.32em] text-taupe uppercase sm:block">
            {BUSINESS_NAME} — Karachi
          </p>
        </div>

        <div className="lg:col-span-6 lg:col-start-7 lg:pl-4 xl:pl-8">
          <Reveal>
            <p className="eyebrow text-taupe">About Anumz</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-5 font-serif text-[clamp(2.1rem,4.5vw,3.5rem)] leading-[1.1] font-medium text-charcoal">
              Beauty is more than a look.
              <br />
              <em className="font-light text-mocha italic">It&rsquo;s how you feel.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-7 max-w-xl text-[15px] leading-relaxed text-charcoal/75 md:text-base">
              At {BUSINESS_NAME}, every visit is a pause from the noise of everyday
              life — a quiet hour that belongs entirely to you. Our stylists and
              artists take time to understand your hair, your skin and your style,
              then care for them with skill and genuine attention.
            </p>
          </Reveal>
          <Reveal delay={0.22}>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-charcoal/75 md:text-base">
              From an effortless haircut to bridal artistry, we believe great beauty
              work is personal. It should leave you feeling confident, comfortable
              and completely yourself.
            </p>
          </Reveal>
          <Reveal delay={0.28}>
            <p className="mt-8 font-serif text-xl italic text-taupe">— Team Anumz</p>
          </Reveal>
          <Reveal delay={0.34}>
            <a href="#why" className="btn btn-dark mt-10">
              Discover Anumz
            </a>
          </Reveal>
        </div>
      </div>

      <div className="mt-24 overflow-hidden border-y border-sand py-5 md:mt-32" aria-hidden="true">
        <div className="animate-marquee flex w-max whitespace-nowrap">
          {[0, 1].map((copy) => (
            <span
              key={copy}
              className="flex items-center text-[11px] font-semibold tracking-[0.5em] text-taupe/70 uppercase"
            >
              {Array.from({ length: 6 }).map((_, i) => (
                <span key={i} className="flex items-center">
                  <span className="px-8">Beauty</span>
                  <span className="text-rose">•</span>
                  <span className="px-8">Care</span>
                  <span className="text-rose">•</span>
                  <span className="px-8">Confidence</span>
                  <span className="text-rose">•</span>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
