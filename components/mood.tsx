"use client";

import { Croissant, Leaf, RefreshCw, Soup, Zap } from "lucide-react";
import { useRef, useState, type CSSProperties } from "react";
import { moodItems, moods, peso, type MenuItem, type Mood } from "@/lib/menu";
import { Sparkle, Whisk } from "./art";
import { Photo } from "./photo";
import { Headline, Intro, pillSolid } from "./ui";

const icons = { energy: Zap, sweet: Croissant, hungry: Soup, chill: Leaf };

type Result = { mood: Mood; item: MenuItem; round: number; seen: string[] };

function draw(mood: Mood, last: Result | null): Result {
  const all = moodItems(mood);
  let seen = last?.mood.id === mood.id ? last.seen : [];
  // Go through every item once before any repeats.
  let pool = all.filter((i) => !seen.includes(i.name));
  if (!pool.length) {
    seen = last ? [last.item.name] : [];
    pool = all.filter((i) => !seen.includes(i.name));
  }
  const item = pool[Math.floor(Math.random() * pool.length)];
  return { mood, item, round: (last?.round ?? 0) + 1, seen: [...seen, item.name] };
}

export function MoodPicker() {
  const [result, setResult] = useState<Result | null>(null);
  const deck = useRef<HTMLDivElement>(null);
  const pick = (mood: Mood) => {
    setResult((last) => draw(mood, last));
    // On phones the card sits under the choices, so bring it into view.
    deck.current?.scrollIntoView({ block: "nearest" });
  };

  return (
    <section aria-labelledby="mood-title" className="overflow-hidden bg-foam py-20 md:py-28">
      <div className="wrap grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-20">
        <div>
          <Headline id="mood-title" lines={["What’s your", "mood?"]} />
          <Intro className="mt-5">Pick one and we&rsquo;ll deal you something from the menu.</Intro>
          <div data-reveal="" className="mt-8 grid grid-cols-2 gap-3 md:gap-4">
            {moods.map((mood) => {
              const Icon = icons[mood.id];
              const on = result?.mood.id === mood.id;
              return (
                <button
                  key={mood.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => pick(mood)}
                  className={`group flex min-h-28 flex-col items-start justify-between gap-4 rounded-card p-4 text-left transition duration-200 ease-soft active:scale-[.97] motion-safe:hover:-translate-y-1 md:min-h-40 md:p-6 ${
                    on ? "bg-matcha" : "bg-sage hover:shadow-soft"
                  }`}
                >
                  <Icon
                    size={28}
                    strokeWidth={1.5}
                    aria-hidden="true"
                    className="transition-transform duration-300 motion-safe:group-hover:-rotate-12 motion-safe:group-hover:scale-110"
                  />
                  <span>
                    <span className="block text-[17px] font-semibold leading-tight md:text-xl">{mood.label}</span>
                    <span className="mt-1 hidden text-[15px] md:block">{mood.hint}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div ref={deck} className="mx-auto w-full max-w-[250px] scroll-mb-20 md:max-w-[340px]">
          <div className="relative aspect-[3/4]" key={result?.round ?? 0}>
            {[-7, 5, -1].map((tilt, i) => (
              <div
                key={tilt}
                className={result ? "deck-back absolute inset-0" : "absolute inset-0"}
                style={{ "--i": i, "--dir": i % 2 ? 1 : -1 } as CSSProperties}
                aria-hidden="true"
              >
                <div
                  className="dotted grid h-full place-items-center rounded-card border border-ink/10 bg-cream shadow-soft"
                  style={{ rotate: `${tilt}deg` }}
                >
                  <span className="grid size-36 place-items-center rounded-full bg-cream">
                    <Whisk className="h-24 text-leaf" />
                  </span>
                  <Sparkle className="absolute left-5 top-5 size-5 text-matcha" />
                  <Sparkle className="absolute bottom-5 right-5 size-5 text-matcha" />
                </div>
              </div>
            ))}
            {result && (
              <div className="deck-front absolute inset-0 flex flex-col rounded-card bg-cream p-3 shadow-lift">
                <Photo
                  src={`/${result.item.image}`}
                  alt={`${result.item.name}, from our ${result.item.category} menu`}
                  sizes="340px"
                  className="min-h-0 flex-1 rounded-[16px]"
                />
                <div className="flex items-start justify-between gap-4 px-2 pb-2 pt-4">
                  <div>
                    <p className="text-lg font-semibold leading-snug">{result.item.name.replace(" oz)", "\u00a0oz)")}</p>
                    <p className="text-sm">{result.item.description || result.item.category}</p>
                  </div>
                  <p className="text-lg font-semibold">{peso(result.item.price)}</p>
                </div>
              </div>
            )}
          </div>
          <p className="sr-only" aria-live="polite">
            {result && `${result.item.name}, ${peso(result.item.price)}`}
          </p>
          <div className="mt-8 flex min-h-12 justify-center">
            {result ? (
              <button type="button" onClick={() => pick(result.mood)} className={pillSolid}>
                <RefreshCw size={17} aria-hidden="true" /> Try another
              </button>
            ) : (
              <p className="self-center text-[15px]">Your card will show up here.</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
