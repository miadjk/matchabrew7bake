"use client";

import { useScroll, useTransform } from "motion/react";
import * as m from "motion/react-m";
import { useRef, type CSSProperties } from "react";
import { photos } from "@/lib/gallery";
import { useReduced } from "@/lib/hooks";
import { Sparkle, Sprig, Whisk } from "./art";
import { OpenStatus } from "./open-status";
import { Photo } from "./photo";
import { PillLink } from "./ui";

const groups = [
  ["Sip", "slow."],
  ["Stay a", "while."],
];

function RoundBadge({ className = "" }: { className?: string }) {
  return (
    <div className={`grid place-items-center rounded-full bg-cream shadow-soft ${className}`}>
      <svg viewBox="0 0 120 120" className="spin-slow col-start-1 row-start-1 size-full" role="img" aria-label="Matcha, Brew, Bake, Mati City">
        <path id="badge-ring" d="M60 60m-44 0a44 44 0 1 1 88 0a44 44 0 1 1-88 0" fill="none" />
        <text fill="#2f4e3f" fontSize="12.5" fontWeight="600" textLength="270" aria-hidden="true">
          <textPath href="#badge-ring">MATCHA • BREW • BAKE • MATI CITY •</textPath>
        </text>
      </svg>
      <Whisk className="col-start-1 row-start-1 h-[42%] text-ink" />
    </div>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReduced();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [0, 46]);
  let line = 0;

  return (
    <section ref={ref} id="home" className="relative overflow-hidden bg-sage pt-[100px]">
      <div className="wrap relative grid lg:min-h-[min(calc(100svh-100px),800px)] lg:grid-cols-[1fr_minmax(0,410px)_1fr] lg:grid-rows-[auto_1fr] lg:gap-x-10">
        <div className="hero-fade mb-5 lg:col-start-1 lg:row-start-2 lg:mb-14 lg:self-end">
          <OpenStatus />
          <p className="mt-4 hidden text-[15px] leading-relaxed text-ink/90 lg:block">
            Dahican, National Highway
            <br />
            Mati City, Davao Oriental
          </p>
        </div>

        <h1 className="headline text-[16.2vw] lg:col-span-3 lg:col-start-1 lg:row-start-1 lg:grid lg:grid-cols-subgrid lg:pt-6 lg:text-[min(10.2vw,150px)]">
          {groups.map((words, g) => (
            <span
              key={g}
              className={`flex gap-[0.2em] whitespace-nowrap lg:block ${g ? "lg:col-start-3 lg:pt-[0.72em]" : "lg:col-start-1"}`}
            >
              {words.map((word) => (
                <span key={word} className="line hero-line">
                  <span style={{ "--i": line++ } as CSSProperties}>{word} </span>
                </span>
              ))}
            </span>
          ))}
        </h1>

        <div className="hero-fade mt-5 lg:col-start-3 lg:row-start-2 lg:mt-7">
          <p className="max-w-[21rem] text-lg leading-relaxed">
            Matcha, coffee and good food, right on the highway in Dahican.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <PillLink href="#menu">See the menu</PillLink>
            <PillLink href="#visit" variant="line">
              Find us
            </PillLink>
          </div>
        </div>

        <div className="relative mx-auto mt-10 w-[82%] max-w-[410px] self-end lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-0 lg:w-full">
          <div className="overflow-hidden rounded-t-full">
            <m.div style={{ y }} initial={false}>
              <Photo
                src={photos.hero.src}
                alt={photos.hero.alt}
                sizes="(min-width: 1024px) 410px, (min-width: 520px) 410px, 80vw"
                preload
                className="-mt-3 aspect-[3/4.1]"
              />
            </m.div>
          </div>
          <RoundBadge className="absolute -right-6 bottom-8 size-28 lg:-left-16 lg:right-auto lg:size-36" />
          <Sparkle className="absolute -left-4 top-16 size-7 text-leaf lg:-left-2 lg:top-10" />
          <Sparkle className="absolute -left-9 top-28 size-4 text-leaf lg:-left-8 lg:top-24" />
        </div>
      </div>
      <Sprig className="pointer-events-none absolute -bottom-6 right-4 hidden h-52 rotate-12 text-leaf/45 xl:block" />
    </section>
  );
}

const STRIP = ["Matcha", "Coffee", "Frappes", "Banana Pudding", "Waffles", "Pasta", "Rice Bowls"];

export function Strip() {
  const row = (hidden: boolean) => (
    <ul
      aria-hidden={hidden || undefined}
      className={`flex shrink-0 items-center motion-reduce:flex-wrap motion-reduce:justify-center ${hidden ? "motion-reduce:hidden" : ""}`}
    >
      {STRIP.map((word) => (
        <li key={word} className="headline flex items-center whitespace-nowrap text-2xl md:text-3xl">
          <span className="px-6 md:px-9">{word}</span>
          <Sparkle className="size-4 text-matcha" />
        </li>
      ))}
    </ul>
  );
  return (
    <div className="marquee-wrap overflow-hidden border-b border-ink/10 bg-cream py-6">
      <div className="marquee flex w-max motion-reduce:w-auto motion-reduce:justify-center">
        {row(false)}
        {row(true)}
        <div className="flex motion-reduce:hidden" aria-hidden="true">
          {row(true)}
          {row(true)}
        </div>
      </div>
    </div>
  );
}
