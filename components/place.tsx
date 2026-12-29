"use client";

import { Moon, Sun } from "lucide-react";
import { useMotionValue, useScroll, useTransform } from "motion/react";
import * as m from "motion/react-m";
import { useEffect, useRef, useState } from "react";
import { photos, placePhotos } from "@/lib/gallery";
import { Photo } from "./photo";
import { Headline, Intro } from "./ui";

/** Heights differ a little so the row feels hung by hand. */
const frames = [
  "lg:h-[66vh] arch",
  "lg:h-[54vh] rounded-[28px] lg:self-end",
  "lg:h-[66vh] arch",
  "lg:h-[54vh] rounded-[28px] lg:self-start",
];

/**
 * Desktop: the page scrolls normally while this row slides sideways with it.
 * Phones, tablets and reduced motion: a plain swipe row.
 */
function Glide() {
  const section = useRef<HTMLDivElement>(null);
  const view = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const travel = useMotionValue(0);
  const [gliding, setGliding] = useState(false);
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const x = useTransform(() => -scrollYProgress.get() * travel.get());

  useEffect(() => {
    const mq = matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)");
    const measure = () => {
      const extra = track.current && view.current ? track.current.offsetWidth - view.current.clientWidth : 0;
      travel.set(mq.matches ? Math.max(0, extra) : 0);
      setGliding(mq.matches);
      if (mq.matches) view.current?.scrollTo(0, 0);
    };
    measure();
    const observer = new ResizeObserver(measure);
    if (track.current) observer.observe(track.current);
    if (view.current) observer.observe(view.current);
    mq.addEventListener("change", measure);
    return () => {
      observer.disconnect();
      mq.removeEventListener("change", measure);
    };
  }, [travel]);

  return (
    <div ref={section} className="lg:motion-safe:h-[230vh]">
      <div className="lg:motion-safe:sticky lg:motion-safe:top-0 lg:motion-safe:flex lg:motion-safe:h-screen lg:motion-safe:items-center lg:motion-safe:pt-[60px]">
        <div
          ref={view}
          className={`swipe w-full lg:motion-safe:snap-none ${gliding ? "lg:overflow-x-clip" : ""}`}
        >
          <m.div
            ref={track}
            style={{ x }}
            initial={false}
            className="flex w-max items-center gap-4 px-5 md:px-9 lg:h-[72vh] lg:gap-10 xl:pl-[max(36px,calc((100vw-1248px)/2))]"
          >
            <div className="hidden w-[36vw] max-w-[540px] shrink-0 pr-6 lg:block">
              <PlaceIntro />
            </div>
            {placePhotos.map((p, i) => (
              <figure key={p.src} className="shrink-0 snap-center lg:flex lg:h-full lg:flex-col lg:justify-center">
                <Photo
                  src={p.src}
                  alt={p.alt}
                  sizes="(min-width: 1024px) 50vh, 76vw"
                  className={`aspect-[3/4] w-[76vw] max-w-[420px] lg:w-auto lg:max-w-none ${frames[i]}`}
                />
                <figcaption className="mt-3 px-1 text-[15px]">{p.caption}</figcaption>
              </figure>
            ))}
          </m.div>
        </div>
      </div>
    </div>
  );
}

function PlaceIntro() {
  return (
    <>
      <Headline lines={["Green walls.", "Good company."]} />
      <Intro className="mt-5">
        Leaves on the walls, wooden tables, plenty of seats. Bring a friend, a laptop or just yourself.
      </Intro>
    </>
  );
}

function DayNight() {
  const [night, setNight] = useState(false);
  return (
    <div className="wrap grid gap-10 py-20 md:grid-cols-2 md:items-center md:gap-16 md:py-28 lg:pt-10">
      <div data-reveal="" className="relative mx-auto w-full max-w-[440px] md:order-2">
        <Photo
          src={photos.storefrontDay.src}
          alt={night ? "" : photos.storefrontDay.alt}
          sizes="(min-width: 520px) 440px, 90vw"
          className="arch aspect-[3/4]"
        />
        <div
          className={`absolute inset-0 motion-safe:transition-opacity motion-safe:duration-700 ${night ? "" : "opacity-0"}`}
        >
          <Photo
            src={photos.storefrontNight.src}
            alt={night ? photos.storefrontNight.alt : ""}
            sizes="(min-width: 520px) 440px, 90vw"
            className="arch aspect-[3/4]"
          />
        </div>
      </div>
      <div>
        <Headline lines={["Here by day.", "Here by night."]} />
        <Intro className="mt-5">
          We open at 11 in the morning and stay up until midnight, every day.
        </Intro>
        <button
          type="button"
          role="switch"
          aria-checked={night}
          aria-label="Show the shop at night"
          onClick={() => setNight((n) => !n)}
          className="relative mt-8 grid h-14 w-60 grid-cols-2 items-center rounded-full bg-sage p-1.5 font-semibold"
        >
          <span
            aria-hidden="true"
            className={`absolute inset-y-1.5 left-1.5 w-[calc(50%-6px)] rounded-full bg-cream shadow-soft motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-soft ${
              night ? "translate-x-full" : ""
            }`}
          />
          <span className="relative flex items-center justify-center gap-2">
            <Sun size={18} aria-hidden="true" /> Day
          </span>
          <span className="relative flex items-center justify-center gap-2">
            <Moon size={18} aria-hidden="true" /> Night
          </span>
        </button>
      </div>
    </div>
  );
}

export function Place() {
  return (
    <section id="place" aria-label="The Place" className="bg-foam pt-20 md:pt-28 lg:pt-0">
      <div className="wrap mb-9 lg:hidden">
        <PlaceIntro />
      </div>
      <Glide />
      <DayNight />
    </section>
  );
}
