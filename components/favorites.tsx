"use client";

import { useState } from "react";
import { favorites, peso, type Pick } from "@/lib/menu";
import { ItemSheet } from "./item-sheet";
import { Photo } from "./photo";
import { Headline } from "./ui";

export function Favorites() {
  const [open, setOpen] = useState<Pick | null>(null);
  return (
    <section aria-labelledby="favorites-title" className="bg-cream py-20 md:py-28">
      <div className="wrap">
        <Headline id="favorites-title" lines={["A few to start with"]} />
      </div>
      <ul
        data-reveal=""
        className="swipe mt-10 gap-4 px-5 pb-6 md:mx-auto md:grid md:max-w-[1320px] md:grid-cols-3 md:gap-x-6 md:gap-y-10 md:px-9 xl:grid-cols-6 xl:gap-x-5"
      >
        {favorites.map((pick, i) => {
          const variant = pick.product.sizes[pick.size];
          return (
            <li
              key={pick.product.id}
              className={`w-[62vw] max-w-[260px] shrink-0 snap-start md:w-auto md:max-w-none ${i % 2 ? "xl:mt-14" : ""}`}
            >
              <button
                type="button"
                onClick={() => setOpen(pick)}
                className="group block w-full rounded-t-[999px] rounded-b-[24px] text-left transition duration-200 active:scale-[.98]"
              >
                <Photo
                  src={variant.image ?? ""}
                  alt={`${pick.product.name}, from our ${pick.product.category} menu`}
                  sizes="(min-width: 1280px) 195px, (min-width: 768px) 30vw, 62vw"
                  className="arch aspect-[3/4]"
                  imageClassName="transition-transform duration-500 ease-soft motion-safe:group-hover:scale-105"
                />
                <span className="mt-4 block text-[17px] font-semibold leading-snug">{pick.product.name}</span>
                <span className="mt-1 block text-[15px]">
                  {peso(variant.price)}
                  {variant.label && <span className="text-ink/85"> for {variant.label}</span>}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      {open && <ItemSheet pick={open} onClose={() => setOpen(null)} />}
    </section>
  );
}
