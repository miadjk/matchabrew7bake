"use client";

import { Search, X } from "lucide-react";
import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { hasPhoto, isSoldOut, peso, products, tabs, type Pick, type Product } from "@/lib/menu";
import { Whisk } from "./art";
import { ItemSheet, SizeToggle, SoldOutTag } from "./item-sheet";
import { Photo } from "./photo";
import { Headline, Intro, pillLine } from "./ui";

const PAGE = 12;

function Card({ product, onOpen }: { product: Product; onOpen: (pick: Pick) => void }) {
  const [size, setSize] = useState(0);
  const variant = product.sizes[size];
  return (
    <li className="flex flex-col">
      <button
        type="button"
        onClick={() => onOpen({ product, size })}
        className="group block w-full rounded-card text-left transition duration-200 active:scale-[.98]"
      >
        <span className="relative block">
          <Photo
            src={variant.image ?? product.sizes.find((s) => s.image)?.image ?? ""}
            alt={`${product.name}, from our ${product.category} menu`}
            sizes="(min-width: 1320px) 297px, (min-width: 1024px) 23vw, (min-width: 768px) 30vw, 45vw"
            className={`aspect-square rounded-card transition-shadow duration-300 group-hover:shadow-lift ${variant.soldOut ? "opacity-55" : ""}`}
            imageClassName="transition-transform duration-500 ease-soft motion-safe:group-hover:scale-105"
          />
          {variant.soldOut && <SoldOutTag className="absolute left-3 top-3" />}
        </span>
        <span className="mt-3.5 flex flex-col justify-between gap-x-3 gap-y-0.5 px-1 sm:flex-row">
          <span className="font-semibold leading-snug">{product.name}</span>
          <span className="font-medium">{peso(variant.price)}</span>
        </span>
        {product.note && <span className="mt-1 block px-1 text-sm leading-snug text-ink/85">{product.note}</span>}
      </button>
      {product.sizes.length > 1 && (
        <div className="mt-auto pt-3">
          <SizeToggle product={product} size={size} onChange={setSize} />
        </div>
      )}
    </li>
  );
}

function TextList({ items, title }: { items: Product[]; title?: string }) {
  const groups = [...new Set(items.map((i) => i.category))];
  return (
    <div className="mt-14">
      {title && <h3 className="headline text-2xl md:text-3xl">{title}</h3>}
      <div className={title ? "mt-6" : ""}>
        {groups.map((group) => (
          <div key={group} className="mb-9">
            {groups.length > 1 && <h4 className="mb-1 text-sm font-semibold text-ink/85">{group}</h4>}
            <ul className="gap-x-14 md:columns-2">
              {items
                .filter((i) => i.category === group)
                .map((item) => (
                  <li key={item.id} className="break-inside-avoid py-2.5">
                    <div className={`flex items-baseline gap-2.5 ${isSoldOut(item) ? "opacity-70" : ""}`}>
                      <span className="font-medium">{item.name}</span>
                      <span className="min-w-6 flex-1 border-b-2 border-dotted border-ink/30" aria-hidden="true" />
                      <span className="font-medium">{item.sizes.map((s) => peso(s.price)).join(" / ")}</span>
                      {isSoldOut(item) && <SoldOutTag />}
                    </div>
                    {item.note && <p className="text-sm text-ink/85">{item.note}</p>}
                  </li>
                ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Main tabs with a highlight that slides to the active one. */
function Tabs({ active, onSelect }: { active: number | null; onSelect: (index: number) => void }) {
  const row = useRef<HTMLDivElement>(null);
  const glow = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = row.current;
    if (!el) return;
    const place = () => {
      const button = active === null ? null : el.querySelectorAll<HTMLElement>("button")[active];
      const span = glow.current;
      if (!span) return;
      span.style.opacity = button ? "1" : "0";
      if (!button) return;
      span.style.width = `${button.offsetWidth}px`;
      span.style.transform = `translateX(${button.offsetLeft}px)`;
    };
    place();
    const button = active === null ? null : el.querySelectorAll<HTMLElement>("button")[active];
    if (button) el.scrollTo({ left: button.offsetLeft - (el.clientWidth - button.offsetWidth) / 2 });
    const observer = new ResizeObserver(place);
    observer.observe(el);
    if (button) observer.observe(button);
    return () => observer.disconnect();
  }, [active]);

  return (
    <div
      ref={row}
      role="group"
      aria-label="Menu sections"
      className="swipe relative snap-none! py-2 motion-safe:scroll-smooth max-md:px-2 md:px-5 xl:mx-auto xl:max-w-[1320px]"
    >
      <span
        ref={glow}
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-[3px] rounded-full bg-ink opacity-0 motion-safe:transition-[width,transform,opacity] motion-safe:duration-300 motion-safe:ease-soft"
      />
      {tabs.map((tab, i) => (
        <button
          key={tab.label}
          type="button"
          aria-pressed={i === active}
          onClick={() => onSelect(i)}
          className="relative min-h-11 shrink-0 px-4 font-medium text-ink/85 transition-colors aria-pressed:font-semibold aria-pressed:text-ink hover:text-ink outline-offset-[-3px]!"
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}

export function FullMenu() {
  const [tab, setTab] = useState(0);
  const [chip, setChip] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [shown, setShown] = useState(PAGE);
  const [open, setOpen] = useState<Pick | null>(null);
  const top = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);

  const term = useDeferredValue(query.trim().toLowerCase());
  const searching = term.length > 0;
  const { categories } = tabs[tab];

  const results = useMemo(() => {
    if (term) {
      const words = term.split(/\s+/);
      return products.filter((p) => {
        const text = `${p.name} ${p.category} ${p.sizes.map((s) => s.label ?? "").join(" ")}`.toLowerCase();
        return words.every((w) => text.includes(w));
      });
    }
    const wanted = chip ? [chip] : categories;
    return wanted.flatMap((c) => products.filter((p) => p.category === c));
  }, [term, chip, categories]);

  const cards = results.filter(hasPhoto);
  const list = results.filter((p) => !hasPhoto(p));
  const hiddenCount = cards.length - shown;

  const selectTab = (index: number) => {
    setTab(index);
    setChip(null);
    setQuery("");
    setShown(PAGE);
    // If the reader is deep in the list, bring them to the start of the new one.
    const el = top.current;
    if (el && el.getBoundingClientRect().top < 0) el.scrollIntoView();
  };

  return (
    <section id="menu" aria-labelledby="menu-title" className="bg-cream pb-20 pt-20 md:pb-28 md:pt-28">
      <div className="wrap flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div className="md:shrink-0">
          <Headline id="menu-title" lines={["The full menu"]} />
          <Intro className="mt-4">Tap a photo for a closer look.</Intro>
        </div>
        <div className="relative w-full md:max-w-sm">
          <Search size={19} className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2" aria-hidden="true" />
          <input
            ref={input}
            type="text"
            inputMode="search"
            enterKeyHint="search"
            autoComplete="off"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setShown(PAGE);
            }}
            aria-label="Search the whole menu"
            placeholder="Search the whole menu"
            className="h-13 w-full rounded-full border border-ink/25 bg-white/70 pl-13 pr-13 text-base placeholder:text-ink/75"
          />
          {query && (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => {
                setQuery("");
                input.current?.focus();
              }}
              className="absolute right-1 top-1 grid size-11 place-items-center rounded-full hover:bg-ink/5"
            >
              <X size={18} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      <div ref={top} className="mt-8 scroll-mt-[60px]" />
      <div className="sticky top-[60px] z-30 border-b border-ink/10 bg-cream">
        <Tabs active={searching ? null : tab} onSelect={selectTab} />
      </div>

      <div className="wrap min-h-[60vh] pt-5">
        <p className="sr-only" aria-live="polite">
          {searching ? `${results.length} found for ${term}` : ""}
        </p>

        {!searching && categories.length > 1 && (
          <div role="group" aria-label={`Filter ${tabs[tab].label}`} className="mb-7 flex flex-wrap gap-2">
            {[null, ...categories].map((c) => (
              <button
                key={c ?? "all"}
                type="button"
                aria-pressed={chip === c}
                onClick={() => {
                  setChip(c);
                  setShown(PAGE);
                }}
                className={`min-h-11 rounded-full border px-4 text-[15px] font-medium transition-colors duration-200 ${
                  chip === c ? "border-ink" : "border-ink/20 hover:border-ink/60"
                }`}
              >
                {c ?? "All"}
              </button>
            ))}
          </div>
        )}

        {searching && results.length > 0 && (
          <p className="mb-7 mt-2 text-[15px]" aria-hidden="true">
            {results.length} {results.length === 1 ? "item" : "items"} for &ldquo;{term}&rdquo;
          </p>
        )}

        {results.length === 0 ? (
          <div className="fade-in flex flex-col items-center py-16 text-center">
            <Whisk className="h-24 -rotate-12 text-leaf" />
            <p className="mt-6 text-xl font-semibold">We looked, but no luck with &ldquo;{term}&rdquo;.</p>
            <p className="mt-2">Try a simpler word, like latte, mango or pasta.</p>
            <button type="button" onClick={() => setQuery("")} className={`${pillLine} mt-6`}>
              Back to the menu
            </button>
          </div>
        ) : (
          <div key={searching ? "search" : `${tab}-${chip}`} className="fade-in">
            {cards.length > 0 && (
              <ul className="grid grid-cols-2 gap-x-3.5 gap-y-9 md:grid-cols-3 md:gap-x-6 md:gap-y-12 lg:grid-cols-4">
                {cards.slice(0, shown).map((p) => (
                  <Card key={p.id} product={p} onOpen={setOpen} />
                ))}
              </ul>
            )}
            {hiddenCount > 0 && (
              <div className="mt-10 flex justify-center">
                <button type="button" onClick={() => setShown((n) => n + PAGE)} className={pillLine}>
                  Show {Math.min(PAGE, hiddenCount)} more
                </button>
              </div>
            )}
            {list.length > 0 && <TextList items={list} title={cards.length ? "Also on the menu" : undefined} />}
          </div>
        )}
      </div>
      {open && <ItemSheet pick={open} onClose={() => setOpen(null)} />}
    </section>
  );
}
